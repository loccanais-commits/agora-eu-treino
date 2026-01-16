-- ============================================
-- MIGRATION 007: Avatar e Treinos Manuais
-- ============================================

-- Adiciona campo de avatar ao perfil
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS avatar_url text;

-- ============================================
-- TREINOS MANUAIS (registrados pelo usuário antes do app)
-- ============================================

-- Tabela para treinos manuais (não contam para conquistas)
CREATE TABLE IF NOT EXISTS manual_workouts (
  id uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id uuid REFERENCES profiles(id) ON DELETE CASCADE NOT NULL,
  workout_date date NOT NULL,
  notes text,
  duration_minutes int DEFAULT 30,
  created_at timestamptz DEFAULT now(),
  -- Garante que não pode ter duas entradas no mesmo dia
  UNIQUE(user_id, workout_date)
);

-- Índice para busca rápida
CREATE INDEX IF NOT EXISTS idx_manual_workouts_user_date ON manual_workouts(user_id, workout_date);

-- RLS para treinos manuais
ALTER TABLE manual_workouts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view own manual workouts"
  ON manual_workouts FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own manual workouts"
  ON manual_workouts FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own manual workouts"
  ON manual_workouts FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own manual workouts"
  ON manual_workouts FOR DELETE
  USING (auth.uid() = user_id);

-- ============================================
-- STORAGE BUCKET PARA AVATARES
-- ============================================

-- Nota: Execute isso no Supabase Dashboard > Storage
-- 1. Criar bucket "avatars" (público)
-- 2. Adicionar policy para upload/download

-- Se estiver usando SQL:
-- INSERT INTO storage.buckets (id, name, public) VALUES ('avatars', 'avatars', true);

-- Policy para upload (qualquer usuário autenticado pode fazer upload do próprio avatar)
-- CREATE POLICY "Users can upload own avatar" 
--   ON storage.objects FOR INSERT 
--   TO authenticated 
--   WITH CHECK (bucket_id = 'avatars' AND (storage.foldername(name))[1] = auth.uid()::text);

-- Policy para visualização (público)
-- CREATE POLICY "Avatar images are publicly accessible" 
--   ON storage.objects FOR SELECT 
--   TO public 
--   USING (bucket_id = 'avatars');

-- Policy para atualização/deleção
-- CREATE POLICY "Users can update/delete own avatar" 
--   ON storage.objects FOR UPDATE 
--   TO authenticated 
--   USING (bucket_id = 'avatars' AND (storage.foldername(name))[1] = auth.uid()::text);

-- ============================================
-- COMENTÁRIOS
-- ============================================

COMMENT ON COLUMN profiles.avatar_url IS 'URL da foto de perfil do usuário';
COMMENT ON TABLE manual_workouts IS 'Treinos registrados manualmente (não contam para conquistas)';
COMMENT ON COLUMN manual_workouts.workout_date IS 'Data do treino manual';
