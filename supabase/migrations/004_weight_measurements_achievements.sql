-- ============================================
-- AGORA EU TREINO - PESO, MEDIDAS E TEMA
-- ============================================
-- Migration 004: Adiciona tracking de peso/medidas e preferências

-- ============================================
-- 1. ADICIONAR COLUNAS AO PERFIL
-- ============================================

-- Peso atual
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS current_weight numeric(5,2);

-- Tema (light/dark/system)
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS theme text DEFAULT 'system' CHECK (theme IN ('light', 'dark', 'system'));

-- Data do último lembrete de medidas
ALTER TABLE profiles 
ADD COLUMN IF NOT EXISTS last_measurement_reminder timestamptz;

-- ============================================
-- 2. ATUALIZAR TABELA user_measurements
-- ============================================

-- Adicionar foto de progresso (URL)
ALTER TABLE user_measurements 
ADD COLUMN IF NOT EXISTS progress_photo_url text;

-- Adicionar tipo de medição (manual, reminder)
ALTER TABLE user_measurements 
ADD COLUMN IF NOT EXISTS measurement_type text DEFAULT 'manual' 
CHECK (measurement_type IN ('manual', 'reminder', 'monthly'));

-- ============================================
-- 3. CRIAR TABELA DE CONQUISTAS/BADGES
-- ============================================

CREATE TABLE IF NOT EXISTS user_achievements (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  achievement_key text NOT NULL, -- 'first_workout', 'streak_7', 'streak_30', etc
  unlocked_at timestamptz DEFAULT now(),
  viewed boolean DEFAULT false,
  UNIQUE(user_id, achievement_key)
);

-- ============================================
-- 4. CRIAR TABELA DE RECORDES PESSOAIS
-- ============================================

CREATE TABLE IF NOT EXISTS personal_records (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  exercise_id uuid REFERENCES exercises(id),
  record_type text NOT NULL CHECK (record_type IN ('max_weight', 'max_reps', 'max_volume')),
  value numeric(10,2) NOT NULL,
  achieved_at timestamptz DEFAULT now(),
  workout_id uuid REFERENCES completed_workouts(id) ON DELETE SET NULL,
  UNIQUE(user_id, exercise_id, record_type)
);

-- ============================================
-- 5. CRIAR TABELA DE LEMBRETES
-- ============================================

CREATE TABLE IF NOT EXISTS user_reminders (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  reminder_type text NOT NULL CHECK (reminder_type IN ('workout', 'measurement', 'progress_photo')),
  reminder_time time NOT NULL, -- 08:00, 18:00, etc
  enabled boolean DEFAULT true,
  days_of_week int[] DEFAULT '{1,2,3,4,5,6,0}', -- 0=domingo, 1=segunda, etc
  created_at timestamptz DEFAULT now()
);

-- ============================================
-- 6. ÍNDICES PARA PERFORMANCE
-- ============================================

CREATE INDEX IF NOT EXISTS idx_achievements_user ON user_achievements(user_id);
CREATE INDEX IF NOT EXISTS idx_personal_records_user ON personal_records(user_id);
CREATE INDEX IF NOT EXISTS idx_personal_records_exercise ON personal_records(exercise_id);
CREATE INDEX IF NOT EXISTS idx_reminders_user ON user_reminders(user_id);

-- ============================================
-- 7. ROW LEVEL SECURITY
-- ============================================

-- Achievements
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own achievements" 
  ON user_achievements FOR SELECT 
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "System can insert achievements" 
  ON user_achievements FOR INSERT 
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own achievements" 
  ON user_achievements FOR UPDATE 
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Personal Records
ALTER TABLE personal_records ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own records" 
  ON personal_records FOR SELECT 
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own records" 
  ON personal_records FOR INSERT 
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own records" 
  ON personal_records FOR UPDATE 
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Reminders
ALTER TABLE user_reminders ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can manage own reminders" 
  ON user_reminders FOR ALL 
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- ============================================
-- 8. FUNÇÃO: VERIFICAR E CRIAR CONQUISTAS
-- ============================================

CREATE OR REPLACE FUNCTION check_and_unlock_achievements()
RETURNS trigger AS $$
DECLARE
  workout_count int;
  current_streak int;
BEGIN
  -- Conta treinos completados
  SELECT COUNT(*) INTO workout_count
  FROM completed_workouts
  WHERE user_id = NEW.user_id;

  -- Primeira vez
  IF workout_count = 1 THEN
    INSERT INTO user_achievements (user_id, achievement_key)
    VALUES (NEW.user_id, 'first_workout')
    ON CONFLICT (user_id, achievement_key) DO NOTHING;
  END IF;

  -- 10 treinos
  IF workout_count = 10 THEN
    INSERT INTO user_achievements (user_id, achievement_key)
    VALUES (NEW.user_id, 'workouts_10')
    ON CONFLICT (user_id, achievement_key) DO NOTHING;
  END IF;

  -- 50 treinos
  IF workout_count = 50 THEN
    INSERT INTO user_achievements (user_id, achievement_key)
    VALUES (NEW.user_id, 'workouts_50')
    ON CONFLICT (user_id, achievement_key) DO NOTHING;
  END IF;

  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger para conquistas
DROP TRIGGER IF EXISTS trigger_check_achievements ON completed_workouts;
CREATE TRIGGER trigger_check_achievements
  AFTER INSERT ON completed_workouts
  FOR EACH ROW
  EXECUTE FUNCTION check_and_unlock_achievements();

-- ============================================
-- SUCESSO! ✅
-- ============================================
-- Agora você tem:
-- - Tracking de peso e medidas
-- - Sistema de conquistas/badges
-- - Recordes pessoais por exercício
-- - Sistema de lembretes
-- - Preferência de tema (light/dark)
