'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import Link from 'next/link';
import { Card } from '@/components/ui/card';
import { Dumbbell, Clock, ChevronRight, Flame } from 'lucide-react';
import { WorkoutWithExercises } from '@/types';
import { motion } from 'framer-motion';

const workoutColors = [
  { bg: 'bg-primary/10', border: 'border-primary/30', icon: 'bg-primary' },
  { bg: 'bg-secondary/10', border: 'border-secondary/30', icon: 'bg-secondary' },
  { bg: 'bg-accent/10', border: 'border-accent/30', icon: 'bg-accent' },
  { bg: 'bg-blue-500/10', border: 'border-blue-500/30', icon: 'bg-blue-500' },
  { bg: 'bg-purple-500/10', border: 'border-purple-500/30', icon: 'bg-purple-500' },
  { bg: 'bg-pink-500/10', border: 'border-pink-500/30', icon: 'bg-pink-500' },
];

export default function TreinosPage() {
  const router = useRouter();
  const [workouts, setWorkouts] = useState<WorkoutWithExercises[]>([]);
  const [lastCompletedId, setLastCompletedId] = useState<string | null>(null);
  const [userFrequency, setUserFrequency] = useState<number>(3);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const supabase = createClient();
    
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      router.push('/login');
      return;
    }

    // Busca perfil do usuário para pegar a frequência
    const { data: profile } = await supabase
      .from('profiles')
      .select('days_per_week')
      .eq('id', user.id)
      .single();

    const frequency = profile?.days_per_week || 3;
    setUserFrequency(frequency);

    // Busca treinos com frequência específica do usuário
    const { data: frequencyWorkouts } = await supabase
      .from('workouts')
      .select(`
        *,
        workout_exercises (
          id
        )
      `)
      .eq('is_active', true)
      .eq('frequency', frequency)
      .order('order_index', { ascending: true });

    let finalWorkouts: any[] = [];

    if (frequencyWorkouts && frequencyWorkouts.length > 0) {
      // Usa treinos da frequência específica
      finalWorkouts = frequencyWorkouts.slice(0, frequency);
    } else {
      // Fallback: busca APENAS os primeiros N treinos ativos (N = frequência)
      const { data: fallbackWorkouts } = await supabase
        .from('workouts')
        .select(`
          *,
          workout_exercises (
            id
          )
        `)
        .eq('is_active', true)
        .order('created_at', { ascending: true });
      
      // IMPORTANTE: Garante que limita ao número correto
      if (fallbackWorkouts) {
        finalWorkouts = fallbackWorkouts.slice(0, frequency);
      }
    }

    // Debug: Log para verificar
    console.log(`Frequência: ${frequency}, Treinos carregados: ${finalWorkouts.length}`);
    
    setWorkouts(finalWorkouts as WorkoutWithExercises[]);

    // Busca último treino completado (array, não single)
    const { data: lastCompletedData } = await supabase
      .from('completed_workouts')
      .select('workout_id')
      .eq('user_id', user.id)
      .order('completed_at', { ascending: false })
      .limit(1);

    if (lastCompletedData && lastCompletedData.length > 0) {
      setLastCompletedId(lastCompletedData[0].workout_id);
    }

    setLoading(false);
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-4 pb-24">
        <div className="mb-4">
          <div className="h-7 w-36 bg-muted rounded animate-pulse mb-1" />
          <div className="h-4 w-48 bg-muted rounded animate-pulse" />
        </div>
        <div className="space-y-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-muted rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background p-4 pb-24">
      {/* Header */}
      <div className="mb-4">
        <h1 className="text-xl font-bold text-foreground">Seus Treinos</h1>
        <p className="text-xs text-muted-foreground">
          {userFrequency}x por semana • {workouts.length} treino{workouts.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Treinos List - Cards Compactos para Mobile */}
      <div className="space-y-2">
        {workouts.map((workout, index) => {
          const color = workoutColors[index % workoutColors.length];
          const isLastCompleted = workout.id === lastCompletedId;
          const exerciseCount = workout.workout_exercises?.length || 0;

          return (
            <motion.div
              key={workout.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link href={`/treinos/${workout.id}`}>
                <Card
                  className={`
                    overflow-hidden py-3 px-4
                    ${color.bg} ${color.border} border
                    hover:scale-[1.01] active:scale-[0.99]
                    transition-all duration-200
                  `}
                >
                  <div className="flex items-center gap-3">
                    {/* Ícone Compacto */}
                    <div className={`shrink-0 w-9 h-9 ${color.icon} rounded-lg flex items-center justify-center`}>
                      <Dumbbell className="w-4 h-4 text-white" />
                    </div>

                    {/* Info - Nome completo */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5">
                        <h3 className="font-semibold text-foreground text-sm">
                          {workout.name}
                        </h3>
                        {isLastCompleted && (
                          <Flame className="w-3 h-3 text-orange-500 shrink-0" />
                        )}
                      </div>
                      <p className="text-[11px] text-muted-foreground">
                        {exerciseCount} exercícios • ~{workout.estimated_duration || 30} min
                      </p>
                    </div>

                    {/* Arrow */}
                    <ChevronRight className="w-4 h-4 text-muted-foreground shrink-0" />
                  </div>
                </Card>
              </Link>
            </motion.div>
          );
        })}

        {workouts.length === 0 && (
          <Card className="p-6 text-center">
            <Dumbbell className="w-10 h-10 mx-auto mb-2 text-muted-foreground opacity-50" />
            <p className="text-sm text-muted-foreground">
              Nenhum treino disponível
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
