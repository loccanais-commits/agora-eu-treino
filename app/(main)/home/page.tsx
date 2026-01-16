'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { AnimatedCounter, GlowCard } from '@/components/animated';
import { HomePageSkeleton } from '@/components/animated/Skeleton';
import WeekCalendar from '@/components/WeekCalendar';
import { motion } from 'framer-motion';
import { Play, Flame, TrendingUp, ArrowRight, Dumbbell, Settings } from 'lucide-react';
import { WorkoutWithExercises } from '@/types';
import { startOfWeek } from 'date-fns';

export default function HomePage() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [todayWorkout, setTodayWorkout] = useState<WorkoutWithExercises | null>(null);
  const [completedCount, setCompletedCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [completedWorkouts, setCompletedWorkouts] = useState<any[]>([]);
  const [manualWorkouts, setManualWorkouts] = useState<any[]>([]);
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

    // Busca perfil
    const { data: profileData } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .single();

    if (!profileData?.onboarding_completed) {
      router.push('/onboarding');
      return;
    }

    setProfile(profileData);

    // Busca treinos baseado na frequência do usuário
    const userFrequency = profileData.days_per_week || 3;
    
    let { data: workouts } = await supabase
      .from('workouts')
      .select(`
        *,
        workout_exercises (
          *,
          exercise:exercises (*)
        )
      `)
      .eq('is_active', true)
      .eq('frequency', userFrequency)
      .order('order_index', { ascending: true });

    // Se não encontrar treinos para essa frequência, busca qualquer treino ativo
    if (!workouts || workouts.length === 0) {
      const { data: fallbackWorkouts } = await supabase
        .from('workouts')
        .select(`
          *,
          workout_exercises (
            *,
            exercise:exercises (*)
          )
        `)
        .eq('is_active', true)
        .order('created_at', { ascending: true });
      
      workouts = fallbackWorkouts;
    }

    // Busca treinos da semana
    const today = new Date();
    const startOfThisWeek = startOfWeek(today, { weekStartsOn: 0 });

    const { data: completedThisWeek } = await supabase
      .from('completed_workouts')
      .select('completed_at, workout_id')
      .eq('user_id', user.id)
      .gte('completed_at', startOfThisWeek.toISOString());

    setCompletedCount(completedThisWeek?.length || 0);
    setCompletedWorkouts(completedThisWeek || []);

    // Busca treinos manuais
    const { data: manualData } = await supabase
      .from('manual_workouts')
      .select('workout_date')
      .eq('user_id', user.id);
    
    setManualWorkouts(manualData || []);

    // Calcula streak
    const { data: allCompleted } = await supabase
      .from('completed_workouts')
      .select('completed_at')
      .eq('user_id', user.id)
      .order('completed_at', { ascending: false })
      .limit(60);

    let streakCount = 0;
    if (allCompleted && allCompleted.length > 0) {
      const dates = allCompleted.map(w => new Date(w.completed_at).toDateString());
      const uniqueDates = [...new Set(dates)];
      
      let currentDate = new Date();
      for (const dateStr of uniqueDates) {
        const workoutDate = new Date(dateStr);
        const diffDays = Math.floor((currentDate.getTime() - workoutDate.getTime()) / (1000 * 60 * 60 * 24));
        
        if (diffDays === streakCount || diffDays === streakCount + 1) {
          streakCount++;
          currentDate = workoutDate;
        } else {
          break;
        }
      }
    }
    setStreak(streakCount);

    // Determina próximo treino (circular baseado nos treinos completados)
    if (workouts && workouts.length > 0) {
      const nextWorkoutIndex = (completedThisWeek?.length || 0) % workouts.length;
      setTodayWorkout(workouts[nextWorkoutIndex] as WorkoutWithExercises);
    }

    setLoading(false);
  }

  function handleManualWorkoutAdded() {
    // Recarrega os dados
    loadData();
  }

  if (loading) {
    return <HomePageSkeleton />;
  }

  if (!profile) return null;

  const initials = profile.name
    .split(' ')
    .map((n: string) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <motion.div 
        className="bg-card border-b border-border"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
      >
        <div className="max-w-4xl mx-auto p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="w-12 h-12 border-2 border-primary">
                {profile.avatar_url && (
                  <AvatarImage src={profile.avatar_url} alt={profile.name} />
                )}
                <AvatarFallback className="bg-primary text-white font-bold">
                  {initials}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm text-muted-foreground">Olá,</p>
                <h1 className="text-lg font-bold text-foreground">{profile.name} 👋</h1>
              </div>
            </div>
            <Link href="/perfil">
              <Button variant="ghost" size="icon" className="rounded-full">
                <Settings className="w-5 h-5" />
              </Button>
            </Link>
          </div>
        </div>
      </motion.div>

      <div className="max-w-4xl mx-auto p-4 space-y-6">
        {/* Stats Grid with Animated Counters */}
        <div className="grid grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="p-4 border-primary/20 bg-primary/5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Flame className="w-5 h-5 text-primary" />
                </div>
                <AnimatedCounter 
                  value={streak} 
                  className="text-3xl font-bold text-foreground"
                />
              </div>
              <p className="text-sm font-medium text-muted-foreground">dias de streak</p>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-4 border-secondary/20 bg-secondary/5">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-secondary" />
                </div>
                <div className="text-3xl font-bold text-foreground">
                  <AnimatedCounter value={completedCount} />
                  <span className="text-lg opacity-60">/{profile.days_per_week}</span>
                </div>
              </div>
              <p className="text-sm font-medium text-muted-foreground">treinos na semana</p>
            </Card>
          </motion.div>
        </div>

        {/* Calendário da Semana - Novo componente com scroll */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-foreground">Seu Progresso</h3>
            </div>
            
            <WeekCalendar
              userId={profile.id}
              completedWorkouts={completedWorkouts}
              manualWorkouts={manualWorkouts}
              onManualWorkoutAdded={handleManualWorkoutAdded}
            />
          </Card>
        </motion.div>

        {/* Treino de Hoje com GlowCard */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-foreground">Treino de Hoje</h3>
            <Link href="/treinos">
              <Button variant="ghost" size="sm" className="text-primary">
                Ver todos
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>

          {todayWorkout ? (
            <Link href={`/treinos/${todayWorkout.id}`}>
              <GlowCard 
                glowColor="var(--primary)" 
                intensity="medium"
                className="hover:scale-[1.02] transition-transform"
              >
                <div className="p-6">
                  <div className="flex items-start gap-4 mb-4">
                    <motion.div 
                      className="shrink-0 w-14 h-14 bg-primary rounded-2xl flex items-center justify-center"
                      whileHover={{ rotate: [0, -10, 10, 0] }}
                      transition={{ duration: 0.5 }}
                    >
                      <Dumbbell className="w-7 h-7 text-white" />
                    </motion.div>

                    <div className="flex-1 min-w-0">
                      <h4 className="text-xl font-bold text-foreground mb-1">
                        {todayWorkout.name}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                        {todayWorkout.description}
                      </p>
                      
                      <div className="flex items-center gap-4 text-sm">
                        <div className="flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                          <span className="font-medium text-foreground">
                            {todayWorkout.workout_exercises?.length || 0} exercícios
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <div className="w-1.5 h-1.5 rounded-full bg-secondary" />
                          <span className="font-medium text-foreground">
                            ~{todayWorkout.estimated_duration || 30} min
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <Button 
                    className="w-full h-12 bg-primary hover:bg-primary/90 font-semibold"
                    size="lg"
                  >
                    <Play className="w-5 h-5 mr-2" />
                    Ver Treino
                  </Button>
                </div>
              </GlowCard>
            </Link>
          ) : (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">Nenhum treino disponível hoje</p>
              <p className="text-sm text-muted-foreground mt-2">
                Configure seus treinos para a frequência de {profile.days_per_week}x por semana
              </p>
            </Card>
          )}
        </motion.div>

        {/* Quick Link - Equipamentos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Link href="/equipamentos">
            <Card className="p-4 hover:shadow-md transition-all border-border hover:border-primary/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                    <Play className="w-5 h-5 text-foreground" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground">Como Regular Equipamentos</h4>
                    <p className="text-sm text-muted-foreground">Vídeos tutoriais essenciais</p>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-muted-foreground" />
              </div>
            </Card>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
