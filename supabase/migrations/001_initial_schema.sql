-- ============================================
-- AGORA EU TREINO - DATABASE SCHEMA
-- ============================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================
-- PROFILES TABLE
-- ============================================
create table profiles (
  id uuid references auth.users primary key,
  name text not null,
  email text not null,
  goal text check (goal in ('weight_loss', 'muscle_gain', 'conditioning')),
  days_per_week int check (days_per_week between 3 and 6),
  onboarding_completed boolean default false,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- RLS Policies for profiles
alter table profiles enable row level security;

create policy "Users can view own profile" 
  on profiles for select 
  using (auth.uid() = id);

create policy "Users can update own profile" 
  on profiles for update 
  using (auth.uid() = id);

create policy "Users can insert own profile" 
  on profiles for insert 
  with check (auth.uid() = id);

-- ============================================
-- EXERCISES TABLE (pré-populado)
-- ============================================
create table exercises (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  description text,
  video_url text not null, -- YouTube video ID ou URL completa
  video_thumbnail text,
  muscle_group text not null, -- chest, back, legs, shoulders, arms, core
  equipment text, -- barbell, dumbbell, machine, bodyweight, cable
  difficulty text check (difficulty in ('beginner', 'intermediate', 'advanced')) default 'beginner',
  instructions jsonb, -- Array de passos ["Passo 1", "Passo 2"]
  tips text,
  created_at timestamptz default now()
);

-- Índice para busca rápida por grupo muscular
create index idx_exercises_muscle_group on exercises(muscle_group);
create index idx_exercises_difficulty on exercises(difficulty);

-- RLS: Exercises são públicos (read-only para usuários)
alter table exercises enable row level security;

create policy "Anyone can view exercises" 
  on exercises for select 
  using (true);

-- ============================================
-- EXERCISE ALTERNATIVES (alternativas)
-- ============================================
create table exercise_alternatives (
  exercise_id uuid references exercises(id) on delete cascade,
  alternative_id uuid references exercises(id) on delete cascade,
  priority int default 1, -- 1 = primeira alternativa, 2 = segunda
  primary key (exercise_id, alternative_id)
);

alter table exercise_alternatives enable row level security;

create policy "Anyone can view alternatives" 
  on exercise_alternatives for select 
  using (true);

-- ============================================
-- WORKOUTS TABLE (Treino A, B, C)
-- ============================================
create table workouts (
  id uuid primary key default uuid_generate_v4(),
  name text not null, -- "Treino A - Peito e Tríceps"
  description text,
  workout_type text not null, -- "push", "pull", "legs", "full_body"
  target_audience text default 'beginner',
  estimated_duration int, -- em minutos
  is_active boolean default true,
  created_at timestamptz default now()
);

alter table workouts enable row level security;

create policy "Anyone can view active workouts" 
  on workouts for select 
  using (is_active = true);

-- ============================================
-- WORKOUT EXERCISES (exercícios de cada treino)
-- ============================================
create table workout_exercises (
  id uuid primary key default uuid_generate_v4(),
  workout_id uuid references workouts(id) on delete cascade,
  exercise_id uuid references exercises(id),
  order_index int not null, -- ordem do exercício no treino
  sets int not null default 3,
  reps_min int, -- opcional: range de reps (ex: 10-12)
  reps_max int,
  rest_seconds int default 60,
  notes text,
  created_at timestamptz default now()
);

create index idx_workout_exercises_workout on workout_exercises(workout_id, order_index);

alter table workout_exercises enable row level security;

create policy "Anyone can view workout exercises" 
  on workout_exercises for select 
  using (true);

-- ============================================
-- COMPLETED WORKOUTS (histórico do usuário)
-- ============================================
create table completed_workouts (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references profiles(id) on delete cascade,
  workout_id uuid references workouts(id),
  started_at timestamptz not null,
  completed_at timestamptz not null,
  total_duration int, -- em segundos
  total_weight_kg numeric(10,2), -- PESO TOTAL LEVANTADO!
  created_at timestamptz default now()
);

create index idx_completed_workouts_user on completed_workouts(user_id, completed_at desc);

alter table completed_workouts enable row level security;

create policy "Users can view own completed workouts" 
  on completed_workouts for select 
  using (auth.uid() = user_id);

create policy "Users can insert own completed workouts" 
  on completed_workouts for insert 
  with check (auth.uid() = user_id);

-- ============================================
-- WORKOUT SETS (séries individuais registradas)
-- ============================================
create table workout_sets (
  id uuid primary key default uuid_generate_v4(),
  completed_workout_id uuid references completed_workouts(id) on delete cascade,
  exercise_id uuid references exercises(id),
  set_number int not null,
  weight_kg numeric(6,2) not null,
  reps int not null,
  completed boolean default true,
  created_at timestamptz default now()
);

create index idx_workout_sets_completed on workout_sets(completed_workout_id);

alter table workout_sets enable row level security;

create policy "Users can view own workout sets" 
  on workout_sets for select 
  using (
    exists (
      select 1 from completed_workouts 
      where completed_workouts.id = workout_sets.completed_workout_id 
      and completed_workouts.user_id = auth.uid()
    )
  );

create policy "Users can insert own workout sets" 
  on workout_sets for insert 
  with check (
    exists (
      select 1 from completed_workouts 
      where completed_workouts.id = workout_sets.completed_workout_id 
      and completed_workouts.user_id = auth.uid()
    )
  );

-- ============================================
-- USER MEASUREMENTS (medidas do corpo)
-- ============================================
create table user_measurements (
  id uuid primary key default uuid_generate_v4(),
  user_id uuid references profiles(id) on delete cascade,
  weight numeric(5,2),
  waist numeric(5,2),
  chest numeric(5,2),
  arms numeric(5,2),
  legs numeric(5,2),
  measured_at timestamptz default now(),
  notes text,
  created_at timestamptz default now()
);

create index idx_user_measurements on user_measurements(user_id, measured_at desc);

alter table user_measurements enable row level security;

create policy "Users can view own measurements" 
  on user_measurements for select 
  using (auth.uid() = user_id);

create policy "Users can insert own measurements" 
  on user_measurements for insert 
  with check (auth.uid() = user_id);

-- ============================================
-- EQUIPMENT VIDEOS (vídeos de regulagem)
-- ============================================
create table equipment_videos (
  id uuid primary key default uuid_generate_v4(),
  title text not null, -- "Como regular o Banco Reto"
  equipment_name text not null, -- "Banco Reto"
  video_url text not null,
  video_thumbnail text,
  description text,
  order_index int,
  is_active boolean default true,
  created_at timestamptz default now()
);

create index idx_equipment_videos_active on equipment_videos(order_index) where is_active = true;

alter table equipment_videos enable row level security;

create policy "Anyone can view equipment videos" 
  on equipment_videos for select 
  using (is_active = true);

-- ============================================
-- FUNCTION: Calculate total weight lifted
-- ============================================
create or replace function calculate_total_weight(workout_id_param uuid)
returns numeric as $$
  select coalesce(sum(weight_kg * reps), 0)
  from workout_sets
  where completed_workout_id = workout_id_param;
$$ language sql stable;

-- ============================================
-- TRIGGER: Auto-update updated_at
-- ============================================
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_profiles_updated_at 
  before update on profiles 
  for each row execute function update_updated_at_column();

-- ============================================
-- INITIAL SEED DATA
-- ============================================
-- Os dados de seed serão inseridos separadamente
