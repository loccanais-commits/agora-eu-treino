-- ============================================
-- MIGRATION 006: WORKOUT FREQUENCY SUPPORT
-- Suporte para treinos 3x, 4x, 5x, 6x por semana
-- ============================================

-- Adiciona coluna de frequência aos treinos
ALTER TABLE workouts ADD COLUMN IF NOT EXISTS frequency int DEFAULT 3;
ALTER TABLE workouts ADD COLUMN IF NOT EXISTS order_index int DEFAULT 0;

-- Índice para busca por frequência
CREATE INDEX IF NOT EXISTS idx_workouts_frequency ON workouts(frequency, order_index);

-- ============================================
-- ESTRUTURA DE TREINOS POR FREQUÊNCIA
-- ============================================

-- 3x por semana: ABC (Full body dividido)
-- A: Peito/Tríceps/Ombros (Push)
-- B: Costas/Bíceps (Pull)
-- C: Pernas/Core (Legs)

-- 4x por semana: ABCD
-- A: Peito/Tríceps
-- B: Costas/Bíceps
-- C: Pernas
-- D: Ombros/Core

-- 5x por semana: ABCDE
-- A: Peito
-- B: Costas
-- C: Pernas
-- D: Ombros/Tríceps
-- E: Bíceps/Core

-- 6x por semana: Push/Pull/Legs x2
-- A: Push (Peito/Ombros/Tríceps)
-- B: Pull (Costas/Bíceps)
-- C: Legs (Quadríceps/Posterior/Panturrilha)
-- D: Push 2
-- E: Pull 2
-- F: Legs 2

-- ============================================
-- WORKOUT TEMPLATES (Placeholder - você popula depois)
-- ============================================

-- Limpa treinos existentes para recriar com frequência
-- CUIDADO: Isso vai apagar treinos existentes!
-- DELETE FROM workout_exercises;
-- DELETE FROM workouts;

-- Treinos para 3x por semana
INSERT INTO workouts (name, description, workout_type, frequency, order_index, estimated_duration, is_active)
VALUES 
  ('Treino A - Push', 'Peito, Ombros e Tríceps', 'push', 3, 1, 45, true),
  ('Treino B - Pull', 'Costas e Bíceps', 'pull', 3, 2, 45, true),
  ('Treino C - Legs', 'Pernas e Core', 'legs', 3, 3, 50, true)
ON CONFLICT DO NOTHING;

-- Treinos para 4x por semana
INSERT INTO workouts (name, description, workout_type, frequency, order_index, estimated_duration, is_active)
VALUES 
  ('Treino A - Peito/Tríceps', 'Foco em peito e tríceps', 'push', 4, 1, 45, true),
  ('Treino B - Costas/Bíceps', 'Foco em costas e bíceps', 'pull', 4, 2, 45, true),
  ('Treino C - Pernas', 'Treino completo de pernas', 'legs', 4, 3, 50, true),
  ('Treino D - Ombros/Core', 'Ombros, abdômen e core', 'push', 4, 4, 40, true)
ON CONFLICT DO NOTHING;

-- Treinos para 5x por semana
INSERT INTO workouts (name, description, workout_type, frequency, order_index, estimated_duration, is_active)
VALUES 
  ('Treino A - Peito', 'Foco exclusivo em peito', 'push', 5, 1, 40, true),
  ('Treino B - Costas', 'Foco exclusivo em costas', 'pull', 5, 2, 40, true),
  ('Treino C - Pernas', 'Treino completo de pernas', 'legs', 5, 3, 50, true),
  ('Treino D - Ombros/Tríceps', 'Ombros e tríceps', 'push', 5, 4, 40, true),
  ('Treino E - Bíceps/Core', 'Bíceps e abdômen', 'pull', 5, 5, 35, true)
ON CONFLICT DO NOTHING;

-- Treinos para 6x por semana (PPL x2)
INSERT INTO workouts (name, description, workout_type, frequency, order_index, estimated_duration, is_active)
VALUES 
  ('Treino A - Push 1', 'Peito, Ombros, Tríceps (força)', 'push', 6, 1, 50, true),
  ('Treino B - Pull 1', 'Costas, Bíceps (força)', 'pull', 6, 2, 50, true),
  ('Treino C - Legs 1', 'Pernas (força)', 'legs', 6, 3, 55, true),
  ('Treino D - Push 2', 'Peito, Ombros, Tríceps (hipertrofia)', 'push', 6, 4, 45, true),
  ('Treino E - Pull 2', 'Costas, Bíceps (hipertrofia)', 'pull', 6, 5, 45, true),
  ('Treino F - Legs 2', 'Pernas (hipertrofia)', 'legs', 6, 6, 50, true)
ON CONFLICT DO NOTHING;

-- ============================================
-- VIEW: Busca treinos do usuário por frequência
-- ============================================

CREATE OR REPLACE VIEW user_workout_schedule AS
SELECT 
  w.*,
  p.id as user_id,
  p.days_per_week as user_frequency
FROM workouts w
CROSS JOIN profiles p
WHERE w.frequency = p.days_per_week
  AND w.is_active = true
ORDER BY w.order_index;

-- ============================================
-- FUNCTION: Retorna próximo treino do usuário
-- ============================================

CREATE OR REPLACE FUNCTION get_next_workout(user_id_param uuid)
RETURNS TABLE (
  workout_id uuid,
  workout_name text,
  workout_description text,
  order_index int
) AS $$
DECLARE
  user_frequency int;
  last_workout_order int;
  total_workouts int;
  next_order int;
BEGIN
  -- Pega frequência do usuário
  SELECT days_per_week INTO user_frequency
  FROM profiles WHERE id = user_id_param;

  -- Conta total de treinos para essa frequência
  SELECT COUNT(*) INTO total_workouts
  FROM workouts WHERE frequency = user_frequency AND is_active = true;

  -- Pega último treino completado
  SELECT w.order_index INTO last_workout_order
  FROM completed_workouts cw
  JOIN workouts w ON w.id = cw.workout_id
  WHERE cw.user_id = user_id_param
  ORDER BY cw.completed_at DESC
  LIMIT 1;

  -- Calcula próximo treino (circular)
  IF last_workout_order IS NULL THEN
    next_order := 1;
  ELSE
    next_order := (last_workout_order % total_workouts) + 1;
  END IF;

  -- Retorna próximo treino
  RETURN QUERY
  SELECT w.id, w.name, w.description, w.order_index
  FROM workouts w
  WHERE w.frequency = user_frequency
    AND w.order_index = next_order
    AND w.is_active = true;
END;
$$ LANGUAGE plpgsql;

-- ============================================
-- COMENTÁRIOS
-- ============================================

COMMENT ON COLUMN workouts.frequency IS 'Frequência semanal: 3, 4, 5 ou 6 dias';
COMMENT ON COLUMN workouts.order_index IS 'Ordem do treino na semana (1 = primeiro, etc)';
COMMENT ON FUNCTION get_next_workout(uuid) IS 'Retorna o próximo treino do usuário baseado na frequência e histórico';
