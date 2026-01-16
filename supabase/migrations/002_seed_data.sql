-- ============================================
-- SEED DATA - AGORA EU TREINO
-- ============================================

-- ============================================
-- EXERCISES (30 exercícios básicos)
-- ============================================

-- PEITO (Chest)
insert into exercises (name, description, video_url, muscle_group, equipment, difficulty, tips) values
('Supino Reto com Barra', 'Exercício fundamental para desenvolvimento do peitoral', 'dQw4w9WgXcQ', 'chest', 'barbell', 'beginner', 'Mantenha os pés firmes no chão e desça a barra até tocar o peito'),
('Supino Inclinado com Halteres', 'Foca na parte superior do peitoral', 'dQw4w9WgXcQ', 'chest', 'dumbbell', 'beginner', 'Banco a 30-45 graus, controle o movimento'),
('Crucifixo na Polia', 'Isolamento do peitoral com tensão constante', 'dQw4w9WgXcQ', 'chest', 'cable', 'beginner', 'Mantenha cotovelos levemente flexionados'),
('Flexão de Braço', 'Exercício funcional para peito e core', 'dQw4w9WgXcQ', 'chest', 'bodyweight', 'beginner', 'Corpo reto da cabeça aos pés');

-- COSTAS (Back)
insert into exercises (name, description, video_url, muscle_group, equipment, difficulty, tips) values
('Puxada Frontal', 'Desenvolvimento da largura das costas', 'dQw4w9WgXcQ', 'back', 'cable', 'beginner', 'Pegada um pouco mais larga que os ombros'),
('Remada Curvada com Barra', 'Espessura e força das costas', 'dQw4w9WgXcQ', 'back', 'barbell', 'intermediate', 'Mantenha coluna neutra, puxe até o abdômen'),
('Remada na Polia Baixa', 'Trabalha costas e romboides', 'dQw4w9WgXcQ', 'back', 'cable', 'beginner', 'Puxe até o abdômen, cotovelos próximos ao corpo'),
('Barra Fixa', 'Exercício funcional completo para costas', 'dQw4w9WgXcQ', 'back', 'bodyweight', 'intermediate', 'Use elástico de assistência se necessário');

-- PERNAS (Legs)
insert into exercises (name, description, video_url, muscle_group, equipment, difficulty, tips) values
('Agachamento Livre', 'Rei dos exercícios de pernas', 'dQw4w9WgXcQ', 'legs', 'barbell', 'intermediate', 'Desça até quadril abaixo dos joelhos, joelhos alinhados com pés'),
('Leg Press 45°', 'Desenvolvimento de quadríceps e glúteos', 'dQw4w9WgXcQ', 'legs', 'machine', 'beginner', 'Pés na largura dos ombros, desça controlado'),
('Cadeira Extensora', 'Isolamento de quadríceps', 'dQw4w9WgXcQ', 'legs', 'machine', 'beginner', 'Movimento controlado, contração no topo'),
('Mesa Flexora', 'Isolamento de posteriores', 'dQw4w9WgXcQ', 'legs', 'machine', 'beginner', 'Evite levantar o quadril'),
('Cadeira Adutora', 'Adutores (parte interna)', 'dQw4w9WgXcQ', 'legs', 'machine', 'beginner', 'Movimento controlado, sem balanço'),
('Cadeira Abdutora', 'Abdutores (parte externa) e glúteos', 'dQw4w9WgXcQ', 'legs', 'machine', 'beginner', 'Mantenha postura ereta'),
('Panturrilha em Pé', 'Desenvolvimento de panturrilhas', 'dQw4w9WgXcQ', 'legs', 'machine', 'beginner', 'Amplitude completa, contração no topo');

-- OMBROS (Shoulders)
insert into exercises (name, description, video_url, muscle_group, equipment, difficulty, tips) values
('Desenvolvimento com Halteres', 'Desenvolvimento completo de ombros', 'dQw4w9WgXcQ', 'shoulders', 'dumbbell', 'beginner', 'Suba os halteres até quase esticar os braços'),
('Elevação Lateral', 'Isolamento de deltoide médio', 'dQw4w9WgXcQ', 'shoulders', 'dumbbell', 'beginner', 'Cotovelos levemente flexionados, suba até a linha dos ombros'),
('Elevação Frontal', 'Trabalha deltoide anterior', 'dQw4w9WgXcQ', 'shoulders', 'dumbbell', 'beginner', 'Alterne os braços ou faça simultâneo'),
('Crucifixo Inverso', 'Posterior de ombros', 'dQw4w9WgXcQ', 'shoulders', 'dumbbell', 'beginner', 'Incline o tronco, cotovelos levemente flexionados');

-- BRAÇOS (Arms)
insert into exercises (name, description, video_url, muscle_group, equipment, difficulty, tips) values
('Rosca Direta com Barra', 'Desenvolvimento de bíceps', 'dQw4w9WgXcQ', 'arms', 'barbell', 'beginner', 'Cotovelos fixos, não balance o corpo'),
('Rosca Alternada com Halteres', 'Bíceps com maior amplitude', 'dQw4w9WgXcQ', 'arms', 'dumbbell', 'beginner', 'Gire o pulso durante o movimento'),
('Rosca Martelo', 'Bíceps e antebraço', 'dQw4w9WgXcQ', 'arms', 'dumbbell', 'beginner', 'Pegada neutra (palmas uma de frente pra outra)'),
('Tríceps Testa', 'Isolamento de tríceps', 'dQw4w9WgXcQ', 'arms', 'barbell', 'beginner', 'Cotovelos fixos, só antebraço se move'),
('Tríceps Polia', 'Tríceps com tensão constante', 'dQw4w9WgXcQ', 'arms', 'cable', 'beginner', 'Cotovelos colados ao corpo'),
('Mergulho no Banco', 'Tríceps com peso corporal', 'dQw4w9WgXcQ', 'arms', 'bodyweight', 'beginner', 'Desça até 90 graus, suba controlado');

-- CORE/ABS
insert into exercises (name, description, video_url, muscle_group, equipment, difficulty, tips) values
('Abdominal Tradicional', 'Core básico e efetivo', 'dQw4w9WgXcQ', 'core', 'bodyweight', 'beginner', 'Não puxe o pescoço, contraia o abdômen'),
('Prancha Isométrica', 'Fortalecimento do core', 'dQw4w9WgXcQ', 'core', 'bodyweight', 'beginner', 'Corpo reto, contraia abdômen e glúteos'),
('Bicicleta no Solo', 'Abdômen oblíquos', 'dQw4w9WgXcQ', 'core', 'bodyweight', 'beginner', 'Alterne cotovelo com joelho oposto'),
('Elevação de Pernas', 'Abdômen inferior', 'dQw4w9WgXcQ', 'core', 'bodyweight', 'beginner', 'Controle na descida, não arqueie as costas');

-- ============================================
-- EXERCISE ALTERNATIVES (alternativas)
-- ============================================

-- Supino Reto → alternativas
insert into exercise_alternatives (exercise_id, alternative_id, priority) 
select e1.id, e2.id, 1 from exercises e1, exercises e2 
where e1.name = 'Supino Reto com Barra' and e2.name = 'Supino Inclinado com Halteres';

insert into exercise_alternatives (exercise_id, alternative_id, priority) 
select e1.id, e2.id, 2 from exercises e1, exercises e2 
where e1.name = 'Supino Reto com Barra' and e2.name = 'Flexão de Braço';

-- Agachamento → alternativas
insert into exercise_alternatives (exercise_id, alternative_id, priority) 
select e1.id, e2.id, 1 from exercises e1, exercises e2 
where e1.name = 'Agachamento Livre' and e2.name = 'Leg Press 45°';

insert into exercise_alternatives (exercise_id, alternative_id, priority) 
select e1.id, e2.id, 2 from exercises e1, exercises e2 
where e1.name = 'Agachamento Livre' and e2.name = 'Cadeira Extensora';

-- Puxada → alternativa
insert into exercise_alternatives (exercise_id, alternative_id, priority) 
select e1.id, e2.id, 1 from exercises e1, exercises e2 
where e1.name = 'Puxada Frontal' and e2.name = 'Remada na Polia Baixa';

-- ============================================
-- WORKOUTS (Treino ABC para iniciantes)
-- ============================================

-- TREINO A: Peito, Ombros e Tríceps (PUSH)
insert into workouts (name, description, workout_type, estimated_duration) values
('Treino A - Peito e Ombros', 'Treino de empurrar (Push) para iniciantes. Foca em peito, ombros e tríceps.', 'push', 35);

-- TREINO B: Costas e Bíceps (PULL)
insert into workouts (name, description, workout_type, estimated_duration) values
('Treino B - Costas e Bíceps', 'Treino de puxar (Pull) para iniciantes. Foca em costas e bíceps.', 'pull', 35);

-- TREINO C: Pernas e Core (LEGS)
insert into workouts (name, description, workout_type, estimated_duration) values
('Treino C - Pernas', 'Treino de pernas completo para iniciantes. Inclui quadríceps, posteriores e panturrilhas.', 'legs', 40);

-- ============================================
-- WORKOUT EXERCISES (exercícios de cada treino)
-- ============================================

-- TREINO A (Push)
insert into workout_exercises (workout_id, exercise_id, order_index, sets) 
select w.id, e.id, 1, 3 from workouts w, exercises e 
where w.name = 'Treino A - Peito e Ombros' and e.name = 'Supino Reto com Barra';

insert into workout_exercises (workout_id, exercise_id, order_index, sets) 
select w.id, e.id, 2, 3 from workouts w, exercises e 
where w.name = 'Treino A - Peito e Ombros' and e.name = 'Supino Inclinado com Halteres';

insert into workout_exercises (workout_id, exercise_id, order_index, sets) 
select w.id, e.id, 3, 3 from workouts w, exercises e 
where w.name = 'Treino A - Peito e Ombros' and e.name = 'Desenvolvimento com Halteres';

insert into workout_exercises (workout_id, exercise_id, order_index, sets) 
select w.id, e.id, 4, 3 from workouts w, exercises e 
where w.name = 'Treino A - Peito e Ombros' and e.name = 'Tríceps Polia';

-- TREINO B (Pull)
insert into workout_exercises (workout_id, exercise_id, order_index, sets) 
select w.id, e.id, 1, 3 from workouts w, exercises e 
where w.name = 'Treino B - Costas e Bíceps' and e.name = 'Puxada Frontal';

insert into workout_exercises (workout_id, exercise_id, order_index, sets) 
select w.id, e.id, 2, 3 from workouts w, exercises e 
where w.name = 'Treino B - Costas e Bíceps' and e.name = 'Remada na Polia Baixa';

insert into workout_exercises (workout_id, exercise_id, order_index, sets) 
select w.id, e.id, 3, 3 from workouts w, exercises e 
where w.name = 'Treino B - Costas e Bíceps' and e.name = 'Rosca Direta com Barra';

insert into workout_exercises (workout_id, exercise_id, order_index, sets) 
select w.id, e.id, 4, 3 from workouts w, exercises e 
where w.name = 'Treino B - Costas e Bíceps' and e.name = 'Rosca Martelo';

-- TREINO C (Legs)
insert into workout_exercises (workout_id, exercise_id, order_index, sets) 
select w.id, e.id, 1, 3 from workouts w, exercises e 
where w.name = 'Treino C - Pernas' and e.name = 'Leg Press 45°';

insert into workout_exercises (workout_id, exercise_id, order_index, sets) 
select w.id, e.id, 2, 3 from workouts w, exercises e 
where w.name = 'Treino C - Pernas' and e.name = 'Cadeira Extensora';

insert into workout_exercises (workout_id, exercise_id, order_index, sets) 
select w.id, e.id, 3, 3 from workouts w, exercises e 
where w.name = 'Treino C - Pernas' and e.name = 'Mesa Flexora';

insert into workout_exercises (workout_id, exercise_id, order_index, sets) 
select w.id, e.id, 4, 3 from workouts w, exercises e 
where w.name = 'Treino C - Pernas' and e.name = 'Panturrilha em Pé';

insert into workout_exercises (workout_id, exercise_id, order_index, sets) 
select w.id, e.id, 5, 3 from workouts w, exercises e 
where w.name = 'Treino C - Pernas' and e.name = 'Prancha Isométrica';

-- ============================================
-- EQUIPMENT VIDEOS (8 vídeos de regulagem)
-- ============================================

insert into equipment_videos (title, equipment_name, video_url, description, order_index) values
('Como Regular o Banco Reto', 'Banco Reto', 'dQw4w9WgXcQ', 'Aprenda a ajustar a altura e inclinação do banco reto', 1),
('Como Regular o Leg Press', 'Leg Press 45°', 'dQw4w9WgXcQ', 'Ajuste correto do encosto e posicionamento dos pés', 2),
('Como Regular a Polia Alta', 'Polia Alta', 'dQw4w9WgXcQ', 'Altura da polia e escolha de pegadas', 3),
('Como Regular a Polia Baixa', 'Polia Baixa', 'dQw4w9WgXcQ', 'Posicionamento do banco e ajuste do cabo', 4),
('Como Regular a Cadeira Extensora', 'Cadeira Extensora', 'dQw4w9WgXcQ', 'Ajuste do encosto e posição da almofada', 5),
('Como Regular a Mesa Flexora', 'Mesa Flexora', 'dQw4w9WgXcQ', 'Posicionamento correto das pernas e almofadas', 6),
('Como Regular o Smith Machine', 'Smith Machine', 'dQw4w9WgXcQ', 'Altura da barra e travas de segurança', 7),
('Como Regular a Cadeira Adutora/Abdutora', 'Cadeira Adutora/Abdutora', 'dQw4w9WgXcQ', 'Amplitude de movimento e posicionamento das pernas', 8);
