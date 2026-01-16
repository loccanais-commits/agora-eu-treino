'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { ArrowLeft, Play, Dumbbell, AlertCircle } from 'lucide-react';
import { WorkoutWithExercises } from '@/types';
import { motion } from 'framer-motion';

const muscleColors: Record<string, string> = {
  chest: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  back: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
  legs: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-300',
  shoulders: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300',
  arms: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
  core: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-300',
};

const muscleLabels: Record<string, string> = {
  chest: 'Peito',
  back: 'Costas',
  legs: 'Pernas',
  shoulders: 'Ombros',
  arms: 'Braços',
  core: 'Core',
};

export default function WorkoutPreviewPage() {
  const router = useRouter();
  const params = useParams();
  
  const [workout, setWorkout] = useState<WorkoutWithExercises | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Extrai o ID de forma segura
  const workoutId = (() => {
    if (!params?.id) return null;
    if (typeof params.id === 'string') return params.id;
    if (Array.isArray(params.id)) return params.id[0];
    return null;
  })();

  useEffect(() => {
    if (!workoutId) {
      setError('ID do treino não encontrado na URL');
      setLoading(false);
      return;
    }
    
    loadWorkout(workoutId);
  }, [workoutId]);

  async function loadWorkout(id: string) {
    try {
      setLoading(true);
      setError(null);
      
      const supabase = createClient();
      
      // Verifica autenticação
      const { data: { user }, error: authError } = await supabase.auth.getUser();
      
      if (authError || !user) {
        router.push('/login');
        return;
      }

      // Busca o treino
      const { data: workoutData, error: queryError } = await supabase
        .from('workouts')
        .select(`
          *,
          workout_exercises (
            *,
            exercise:exercises (*)
          )
        `)
        .eq('id', id)
        .single();

      if (queryError) {
        console.error('Erro ao buscar treino:', queryError);
        setError(`Erro ao carregar: ${queryError.message}`);
        setLoading(false);
        return;
      }

      if (!workoutData) {
        setError('Treino não encontrado');
        setLoading(false);
        return;
      }

      // Ordena exercícios
      if (workoutData.workout_exercises) {
        workoutData.workout_exercises.sort((a: any, b: any) => 
          (a.order_index || 0) - (b.order_index || 0)
        );
      }

      setWorkout(workoutData as WorkoutWithExercises);
    } catch (err) {
      console.error('Erro inesperado:', err);
      setError('Erro inesperado ao carregar treino');
    } finally {
      setLoading(false);
    }
  }

  // Estado de loading
  if (loading) {
    return (
      <div className="min-h-screen bg-background pb-24">
        <div className="bg-card border-b border-border p-4">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-muted rounded-full animate-pulse" />
            <div className="flex-1">
              <div className="h-5 w-40 bg-muted rounded animate-pulse mb-1.5" />
              <div className="h-3 w-28 bg-muted rounded animate-pulse" />
            </div>
          </div>
        </div>
        <div className="p-4 space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-20 bg-muted rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  // Estado de erro
  if (error) {
    return (
      <div className="min-h-screen bg-background p-4 flex items-center justify-center">
        <Card className="p-6 text-center max-w-sm w-full">
          <AlertCircle className="w-12 h-12 mx-auto mb-3 text-destructive" />
          <h2 className="font-bold text-foreground mb-2">Erro</h2>
          <p className="text-sm text-muted-foreground mb-4">{error}</p>
          <Button onClick={() => router.push('/treinos')} className="w-full">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar aos Treinos
          </Button>
        </Card>
      </div>
    );
  }

  // Treino não encontrado
  if (!workout) {
    return (
      <div className="min-h-screen bg-background p-4 flex items-center justify-center">
        <Card className="p-6 text-center max-w-sm w-full">
          <Dumbbell className="w-12 h-12 mx-auto mb-3 text-muted-foreground opacity-50" />
          <h2 className="font-bold text-foreground mb-2">Treino não encontrado</h2>
          <Button onClick={() => router.push('/treinos')} className="w-full">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar aos Treinos
          </Button>
        </Card>
      </div>
    );
  }

  const exerciseCount = workout.workout_exercises?.length || 0;

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* Header */}
      <div className="bg-card border-b border-border sticky top-0 z-10">
        <div className="p-3">
          <div className="flex items-center gap-3">
            <Button 
              variant="ghost" 
              size="icon" 
              className="rounded-full shrink-0 h-9 w-9"
              onClick={() => router.push('/treinos')}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex-1 min-w-0">
              <h1 className="font-bold text-foreground truncate">
                {workout.name}
              </h1>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span>{exerciseCount} exercícios</span>
                <span>•</span>
                <span>~{workout.estimated_duration || 30} min</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-4 space-y-3">
        {/* Lista de Exercícios */}
        {workout.workout_exercises?.map((we, index) => {
          const exercise = we.exercise;
          const thumbnailUrl = exercise?.video_url 
            ? `https://img.youtube.com/vi/${exercise.video_url}/mqdefault.jpg`
            : null;

          return (
            <motion.div
              key={we.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.03 }}
            >
              <Card className="overflow-hidden">
                <div className="flex items-center gap-3 p-3">
                  {/* Número */}
                  <div className="shrink-0 w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                    <span className="font-bold text-xs text-primary">{index + 1}</span>
                  </div>

                  {/* Thumbnail */}
                  {thumbnailUrl && (
                    <div className="relative w-14 h-14 shrink-0 rounded-lg overflow-hidden bg-muted">
                      <Image
                        src={thumbnailUrl}
                        alt={exercise?.name || 'Exercício'}
                        fill
                        className="object-cover"
                        unoptimized
                      />
                    </div>
                  )}

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground text-sm line-clamp-1">
                      {exercise?.name || 'Exercício'}
                    </h3>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs text-muted-foreground">
                        {we.sets}x{we.reps_min}{we.reps_max && we.reps_max !== we.reps_min ? `-${we.reps_max}` : ''}
                      </span>
                      {exercise?.muscle_group && (
                        <Badge 
                          variant="outline" 
                          className={`text-[10px] px-1.5 py-0 h-4 ${muscleColors[exercise.muscle_group] || ''}`}
                        >
                          {muscleLabels[exercise.muscle_group] || exercise.muscle_group}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}

        {/* Sem exercícios */}
        {exerciseCount === 0 && (
          <Card className="p-6 text-center">
            <Dumbbell className="w-10 h-10 mx-auto mb-2 text-muted-foreground opacity-50" />
            <p className="text-sm text-muted-foreground">
              Nenhum exercício cadastrado neste treino
            </p>
          </Card>
        )}
      </div>

      {/* Botão Iniciar - Fixed */}
      <div className="fixed bottom-20 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent pt-8">
        <Button 
          size="lg"
          className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary/90 shadow-lg shadow-primary/30"
          onClick={() => router.push(`/treino/${workout.id}`)}
          disabled={exerciseCount === 0}
        >
          <Play className="w-6 h-6 mr-2" />
          Iniciar Treino
        </Button>
      </div>
    </div>
  );
}
