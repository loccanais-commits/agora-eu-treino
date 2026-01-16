-- ============================================
-- AGORA EU TREINO - SISTEMA DE AMIGOS
-- ============================================
-- Migration 005: Sistema de amigos, feed e grupos

-- ============================================
-- 1. ADICIONAR CÓDIGO DE CONVITE AO PERFIL
-- ============================================

ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS invite_code text UNIQUE;

-- Gera códigos únicos para usuários existentes
UPDATE profiles 
SET invite_code = SUBSTRING(MD5(RANDOM()::text) FROM 1 FOR 8)
WHERE invite_code IS NULL;

-- ============================================
-- 2. TABELA DE AMIZADES
-- ============================================

CREATE TABLE IF NOT EXISTS friendships (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  friend_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  status text NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'accepted', 'blocked')),
  created_at timestamptz DEFAULT now(),
  accepted_at timestamptz,
  UNIQUE(user_id, friend_id),
  CHECK (user_id != friend_id)
);

-- ============================================
-- 3. TABELA DE GRUPOS
-- ============================================

CREATE TABLE IF NOT EXISTS workout_groups (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  name text NOT NULL,
  description text,
  created_by uuid REFERENCES profiles(id) ON DELETE CASCADE,
  is_public boolean DEFAULT false,
  invite_code text UNIQUE,
  created_at timestamptz DEFAULT now()
);

-- ============================================
-- 4. MEMBROS DE GRUPOS
-- ============================================

CREATE TABLE IF NOT EXISTS group_members (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  group_id uuid REFERENCES workout_groups(id) ON DELETE CASCADE,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  role text DEFAULT 'member' CHECK (role IN ('admin', 'member')),
  joined_at timestamptz DEFAULT now(),
  UNIQUE(group_id, user_id)
);

-- ============================================
-- 5. FEED DE ATIVIDADES
-- ============================================

CREATE TABLE IF NOT EXISTS activity_feed (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  activity_type text NOT NULL CHECK (activity_type IN (
    'workout_completed', 
    'achievement_unlocked', 
    'personal_record',
    'streak_milestone',
    'friend_added'
  )),
  activity_data jsonb NOT NULL, -- { workout_name, duration, weight, etc }
  created_at timestamptz DEFAULT now()
);

-- ============================================
-- 6. REAÇÕES E COMENTÁRIOS
-- ============================================

CREATE TABLE IF NOT EXISTS activity_reactions (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  activity_id uuid REFERENCES activity_feed(id) ON DELETE CASCADE,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  reaction_type text NOT NULL CHECK (reaction_type IN ('like', 'fire', 'strong', 'clap')),
  created_at timestamptz DEFAULT now(),
  UNIQUE(activity_id, user_id, reaction_type)
);

CREATE TABLE IF NOT EXISTS activity_comments (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  activity_id uuid REFERENCES activity_feed(id) ON DELETE CASCADE,
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  comment_text text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- ============================================
-- 7. ÍNDICES
-- ============================================

CREATE INDEX IF NOT EXISTS idx_friendships_user ON friendships(user_id);
CREATE INDEX IF NOT EXISTS idx_friendships_friend ON friendships(friend_id);
CREATE INDEX IF NOT EXISTS idx_friendships_status ON friendships(status);
CREATE INDEX IF NOT EXISTS idx_group_members_group ON group_members(group_id);
CREATE INDEX IF NOT EXISTS idx_group_members_user ON group_members(user_id);
CREATE INDEX IF NOT EXISTS idx_activity_feed_user ON activity_feed(user_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_activity_reactions_activity ON activity_reactions(activity_id);
CREATE INDEX IF NOT EXISTS idx_activity_comments_activity ON activity_comments(activity_id);

-- ============================================
-- 8. ROW LEVEL SECURITY
-- ============================================

-- Friendships
ALTER TABLE friendships ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own friendships" 
  ON friendships FOR SELECT 
  TO authenticated
  USING (auth.uid() = user_id OR auth.uid() = friend_id);

CREATE POLICY "Users can create friendships" 
  ON friendships FOR INSERT 
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own friendships" 
  ON friendships FOR UPDATE 
  TO authenticated
  USING (auth.uid() = user_id OR auth.uid() = friend_id);

-- Groups
ALTER TABLE workout_groups ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view public groups" 
  ON workout_groups FOR SELECT 
  TO authenticated
  USING (is_public = true OR created_by = auth.uid());

CREATE POLICY "Users can create groups" 
  ON workout_groups FOR INSERT 
  TO authenticated
  WITH CHECK (auth.uid() = created_by);

-- Group Members
ALTER TABLE group_members ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Members can view group members" 
  ON group_members FOR SELECT 
  TO authenticated
  USING (
    group_id IN (
      SELECT group_id FROM group_members WHERE user_id = auth.uid()
    )
  );

CREATE POLICY "Users can join groups" 
  ON group_members FOR INSERT 
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Activity Feed
ALTER TABLE activity_feed ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view friends' activities" 
  ON activity_feed FOR SELECT 
  TO authenticated
  USING (
    user_id = auth.uid() 
    OR user_id IN (
      SELECT friend_id FROM friendships 
      WHERE user_id = auth.uid() AND status = 'accepted'
      UNION
      SELECT user_id FROM friendships 
      WHERE friend_id = auth.uid() AND status = 'accepted'
    )
  );

CREATE POLICY "Users can create own activities" 
  ON activity_feed FOR INSERT 
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Reactions
ALTER TABLE activity_reactions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view reactions" 
  ON activity_reactions FOR SELECT 
  TO authenticated
  USING (true);

CREATE POLICY "Users can create reactions" 
  ON activity_reactions FOR INSERT 
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Comments
ALTER TABLE activity_comments ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view comments" 
  ON activity_comments FOR SELECT 
  TO authenticated
  USING (true);

CREATE POLICY "Users can create comments" 
  ON activity_comments FOR INSERT 
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- ============================================
-- 9. FUNÇÃO: AUTO-GERAR CÓDIGO DE CONVITE
-- ============================================

CREATE OR REPLACE FUNCTION generate_invite_code()
RETURNS trigger AS $$
BEGIN
  IF NEW.invite_code IS NULL THEN
    NEW.invite_code := SUBSTRING(MD5(RANDOM()::text) FROM 1 FOR 8);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trigger_generate_invite_code ON profiles;
CREATE TRIGGER trigger_generate_invite_code
  BEFORE INSERT ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION generate_invite_code();

-- ============================================
-- 10. FUNÇÃO: CRIAR ATIVIDADE AO COMPLETAR TREINO
-- ============================================

CREATE OR REPLACE FUNCTION create_workout_activity()
RETURNS trigger AS $$
BEGIN
  INSERT INTO activity_feed (user_id, activity_type, activity_data)
  VALUES (
    NEW.user_id,
    'workout_completed',
    jsonb_build_object(
      'workout_id', NEW.workout_id,
      'duration', NEW.total_duration,
      'exercises_count', jsonb_array_length(NEW.exercises_completed::jsonb),
      'completed_at', NEW.completed_at
    )
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS trigger_create_workout_activity ON completed_workouts;
CREATE TRIGGER trigger_create_workout_activity
  AFTER INSERT ON completed_workouts
  FOR EACH ROW
  EXECUTE FUNCTION create_workout_activity();

-- ============================================
-- SUCESSO! ✅
-- ============================================
-- Sistema de amigos completo:
-- - Códigos de convite únicos
-- - Sistema de amizades (pending/accepted)
-- - Grupos de motivação
-- - Feed de atividades
-- - Reações e comentários
-- - Trigger automático para criar atividades
