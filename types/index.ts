// ============================================
// AGORA EU TREINO - TYPESCRIPT TYPES
// ============================================

export type UserGoal = 'weight_loss' | 'muscle_gain' | 'conditioning';

export type MuscleGroup = 'chest' | 'back' | 'legs' | 'shoulders' | 'arms' | 'core';

export type Equipment = 'barbell' | 'dumbbell' | 'machine' | 'bodyweight' | 'cable';

export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

export type WorkoutType = 'push' | 'pull' | 'legs' | 'full_body';

// ============================================
// DATABASE TYPES
// ============================================

export interface Profile {
  id: string;
  name: string;
  email: string;
  goal: UserGoal | null;
  days_per_week: number | null;
  onboarding_completed: boolean;
  created_at: string;
  updated_at: string;
}

export interface Exercise {
  id: string;
  name: string;
  description: string | null;
  video_url: string;
  video_thumbnail: string | null;
  muscle_group: MuscleGroup;
  equipment: Equipment | null;
  difficulty: Difficulty;
  instructions: string[] | null;
  tips: string | null;
  created_at: string;
}

export interface ExerciseAlternative {
  exercise_id: string;
  alternative_id: string;
  priority: number;
}

export interface Workout {
  id: string;
  name: string;
  description: string | null;
  workout_type: WorkoutType;
  target_audience: string;
  estimated_duration: number | null;
  is_active: boolean;
  created_at: string;
}

export interface WorkoutExercise {
  id: string;
  workout_id: string;
  exercise_id: string;
  order_index: number;
  sets: number;
  reps_min: number | null;
  reps_max: number | null;
  rest_seconds: number;
  notes: string | null;
  created_at: string;
  // Relations
  exercise?: Exercise;
}

export interface CompletedWorkout {
  id: string;
  user_id: string;
  workout_id: string;
  started_at: string;
  completed_at: string;
  total_duration: number | null;
  total_weight_kg: number | null;
  created_at: string;
  // Relations
  workout?: Workout;
}

export interface WorkoutSet {
  id: string;
  completed_workout_id: string;
  exercise_id: string;
  set_number: number;
  weight_kg: number;
  reps: number;
  completed: boolean;
  created_at: string;
  // Relations
  exercise?: Exercise;
}

export interface UserMeasurement {
  id: string;
  user_id: string;
  weight: number | null;
  waist: number | null;
  chest: number | null;
  arms: number | null;
  legs: number | null;
  measured_at: string;
  notes: string | null;
  created_at: string;
}

export interface EquipmentVideo {
  id: string;
  title: string;
  equipment_name: string;
  video_url: string;
  video_thumbnail: string | null;
  description: string | null;
  order_index: number | null;
  is_active: boolean;
  created_at: string;
}

// ============================================
// EXTENDED TYPES (com relations)
// ============================================

export interface WorkoutWithExercises extends Workout {
  workout_exercises: (WorkoutExercise & { exercise: Exercise })[];
}

export interface ExerciseWithAlternatives extends Exercise {
  alternatives: Exercise[];
}

// ============================================
// FORM TYPES
// ============================================

export interface OnboardingForm {
  name: string;
  goal: UserGoal;
  days_per_week: number;
}

export interface WorkoutSetInput {
  exercise_id: string;
  set_number: number;
  weight_kg: number;
  reps: number;
}

export interface CompletedWorkoutInput {
  workout_id: string;
  started_at: string;
  completed_at: string;
  sets: WorkoutSetInput[];
}

// ============================================
// UI STATE TYPES
// ============================================

export interface ActiveWorkoutState {
  workout: WorkoutWithExercises;
  currentExerciseIndex: number;
  sets: {
    [exerciseId: string]: WorkoutSetInput[];
  };
  startedAt: Date;
  isPaused: boolean;
  elapsedSeconds: number;
}

// ============================================
// WEIGHT COMPARISON TYPES (feature especial!)
// ============================================

export interface WeightComparison {
  totalWeight: number;
  comparison: string;
  emoji: string;
  message: string;
}

export const WEIGHT_COMPARISONS: { threshold: number; name: string; emoji: string }[] = [
  { threshold: 50000, name: 'Avião Cargueiro', emoji: '✈️' },
  { threshold: 20000, name: 'Ônibus Cheio', emoji: '🚌' },
  { threshold: 10000, name: 'Elefante Africano', emoji: '🐘' },
  { threshold: 5000, name: 'SUV Grande', emoji: '🚙' },
  { threshold: 2000, name: 'Carro Popular', emoji: '🚗' },
  { threshold: 1000, name: 'Moto Grande', emoji: '🏍️' },
  { threshold: 500, name: 'Leão Adulto', emoji: '🦁' },
  { threshold: 200, name: 'Gorila', emoji: '🦍' },
  { threshold: 100, name: 'Pessoa Adulta', emoji: '🧍' },
  { threshold: 50, name: 'Cachorro Grande', emoji: '🐕' },
  { threshold: 0, name: 'Gato', emoji: '🐱' },
];
