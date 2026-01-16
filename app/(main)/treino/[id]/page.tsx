'use client';

import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import VideoPlayer from '@/components/VideoPlayer';
import WeightCelebration from '@/components/WeightCelebration';
import RestTimer from '@/components/RestTimer';
import { Play, Pause, Check, ChevronDown, ChevronUp, ArrowLeft, Sparkles, Timer } from 'lucide-react';
import { WorkoutWithExercises } from '@/types';
import { useTimer } from '@/lib/hooks/useTimer';

export default function TreinoPage() {
  const router = useRouter();
  const params = useParams();
  const workoutId = params.id as string;

  const [workout, setWorkout] = useState<WorkoutWithExercises | null>(null);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [sets, setSets] = useState<Array<{ weight_kg: number; reps: number }>>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [showAlternatives, setShowAlternatives] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationData, setCelebrationData] = useState<any>(null);
  const [showRestTimer, setShowRestTimer] = useState(false);
  const [currentSetCompleted, setCurrentSetCompleted] = useState(-1);

  const { seconds, isRunning, toggle: toggleTimer, formattedTime } = useTimer(0, true);

  useEffect(() => {
    loadWorkout();
  }, [workoutId]);

  async function loadWorkout() {
    const supabase = createClient();
    
    const { data, error } = await supabase
      .from('workouts')
      .select(`
        *,
        workout_exercises (
          *,
          exercise:exercises (
            *,
            alternatives:exercise_alternatives!exercise_alternatives_exercise_id_fkey (
              alternative:exercises!exercise_alternatives_alternative_id_fkey (*)
            )
          )
        )
      `)
      .eq('id', workoutId)
      .single();

    if (error || !data) {
      alert('Erro ao carregar treino');
      router.push('/home');
      return;
    }

    setWorkout(data as WorkoutWithExercises);
    
    // Inicializa sets com o número correto
    const firstExercise = data.workout_exercises?.[0];
    if (firstExercise) {
      setSets(Array.from({ length: firstExercise.sets }, () => ({ weight_kg: 0, reps: 0 })));
    }
    
    setLoading(false);
  }

  function handleSetChange(index: number, field: 'weight_kg' | 'reps', value: string) {
    const newSets = [...sets];
    newSets[index][field] = parseFloat(value) || 0;
    setSets(newSets);
  }

  async function handleNextExercise() {
    if (!workout?.workout_exercises) return;

    // Valida se todos os sets foram preenchidos
    const allFilled = sets.every(s => s.weight_kg > 0 && s.reps > 0);
    if (!allFilled) {
      alert('Preencha peso e repetições de todas as séries!');
      return;
    }

    const isLastExercise = currentExerciseIndex >= workout.workout_exercises.length - 1;

    if (isLastExercise) {
      await handleFinishWorkout();
    } else {
      // Próximo exercício
      const nextIndex = currentExerciseIndex + 1;
      setCurrentExerciseIndex(nextIndex);
      
      const nextExercise = workout.workout_exercises[nextIndex];
      setSets(Array.from({ length: nextExercise.sets }, () => ({ weight_kg: 0, reps: 0 })));
      setShowAlternatives(false);
    }
  }

  async function handleFinishWorkout() {
    if (!workout) return;

    setSaving(true);
    const supabase = createClient();
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const now = new Date().toISOString();
    const startedAt = new Date(Date.now() - seconds * 1000).toISOString();

    // Salva treino completado
    const { data: completedWorkout, error: workoutError } = await supabase
      .from('completed_workouts')
      .insert({
        user_id: user.id,
        workout_id: workout.id,
        started_at: startedAt,
        completed_at: now,
        total_duration: seconds,
        exercises_completed: workout.workout_exercises?.map((we, idx) => ({
          exercise_id: we.exercise_id,
          sets_done: we.sets,
        })) || [],
      })
      .select()
      .single();

    if (workoutError || !completedWorkout) {
      alert('Erro ao salvar treino');
      setSaving(false);
      return;
    }

    // Salva sets individuais
    const setsToInsert = workout.workout_exercises?.flatMap((we, exerciseIdx) => 
      sets.map((set, setIdx) => ({
        completed_workout_id: completedWorkout.id,
        workout_exercise_id: we.id,
        set_number: setIdx + 1,
        weight_kg: set.weight_kg,
        reps: set.reps,
      }))
    ) || [];

    await supabase.from('workout_sets').insert(setsToInsert);

    // Calcula peso total
    const totalWeight = setsToInsert.reduce((sum, s) => sum + (s.weight_kg * s.reps), 0);

    // Mostra celebração
    setCelebrationData({
      totalWeight,
      duration: Math.round(seconds / 60),
      exercisesCount: workout.workout_exercises?.length || 0,
    });
    setShowCelebration(true);
    setSaving(false);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-white font-semibold">Carregando treino...</p>
        </div>
      </div>
    );
  }

  if (!workout?.workout_exercises) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p>Treino não encontrado</p>
      </div>
    );
  }

  const currentExerciseData = workout.workout_exercises[currentExerciseIndex];
  const currentExercise = currentExerciseData?.exercise;
  const progress = ((currentExerciseIndex + 1) / workout.workout_exercises.length) * 100;
  const isLastExercise = currentExerciseIndex >= workout.workout_exercises.length - 1;

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white pb-24">
        {/* Header fixo com timer */}
        <div className="bg-black/40 backdrop-blur-md border-b border-white/10 sticky top-0 z-20">
          <div className="max-w-4xl mx-auto p-4">
            <div className="flex items-center justify-between">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => {
                  if (confirm('Deseja sair do treino?')) {
                    router.push('/home');
                  }
                }}
                className="text-white hover:bg-white/10"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>

              {/* Timer */}
              <div className="flex items-center gap-4">
                <div className="text-center">
                  <div className="text-4xl font-black tracking-tight font-mono">
                    {formattedTime}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={toggleTimer}
                  className="text-white hover:bg-white/10"
                >
                  {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                </Button>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm mb-2">
                <span className="text-white/80 font-semibold">
                  Exercício {currentExerciseIndex + 1} de {workout.workout_exercises.length}
                </span>
                <span className="text-purple-300 font-bold">{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-2 bg-white/10" />
            </div>
          </div>
        </div>

        <div className="max-w-4xl mx-auto p-6 space-y-6">
          {/* Exercise Card */}
          <Card className="bg-white/10 backdrop-blur-xl border-white/20 overflow-hidden">
            <div className="relative">
              {/* Thumbnail */}
              <div 
                className="relative h-64 bg-gradient-to-br from-purple-600 to-pink-600 cursor-pointer group overflow-hidden"
                onClick={() => setShowVideo(true)}
              >
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-all flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Play className="w-10 h-10 text-white ml-1" />
                  </div>
                </div>
              </div>

              {/* Exercise Info */}
              <div className="p-6">
                <h2 className="text-3xl font-black text-white mb-2">
                  {currentExercise?.name}
                </h2>
                <p className="text-purple-200 mb-4">
                  {currentExerciseData.sets} séries • {currentExerciseData.reps_min}{currentExerciseData.reps_max && currentExerciseData.reps_max !== currentExerciseData.reps_min ? `-${currentExerciseData.reps_max}` : ''} repetições
                </p>

                {/* Sets Registration */}
                <div className="space-y-3">
                  {sets.map((set, idx) => (
                    <div 
                      key={idx}
                      className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10"
                    >
                      <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-purple-500/30 text-purple-200 font-bold">
                        {idx + 1}
                      </div>
                      
                      <div className="flex-1 grid grid-cols-2 gap-3">
                        <div>
                          <label className="text-xs text-white/60 mb-1 block">Peso (kg)</label>
                          <Input
                            type="number"
                            value={set.weight_kg || ''}
                            onChange={(e) => handleSetChange(idx, 'weight_kg', e.target.value)}
                            className="bg-white/10 border-white/20 text-white text-lg font-bold text-center"
                            placeholder="0"
                          />
                        </div>
                        <div>
                          <label className="text-xs text-white/60 mb-1 block">Reps</label>
                          <Input
                            type="number"
                            value={set.reps || ''}
                            onChange={(e) => handleSetChange(idx, 'reps', e.target.value)}
                            className="bg-white/10 border-white/20 text-white text-lg font-bold text-center"
                            placeholder="0"
                          />
                        </div>
                      </div>

                      {set.weight_kg > 0 && set.reps > 0 && (
                        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-green-500/30">
                          <Check className="w-5 h-5 text-green-300" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Alternatives */}
          {(currentExercise as any)?.alternatives && (currentExercise as any).alternatives.length > 0 && (
            <Card className="bg-white/10 backdrop-blur-xl border-white/20">
              <button
                onClick={() => setShowAlternatives(!showAlternatives)}
                className="w-full p-4 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
              >
                <span className="font-semibold text-white">
                  Equipamento ocupado? Ver alternativas
                </span>
                {showAlternatives ? (
                  <ChevronUp className="w-5 h-5 text-white/60" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-white/60" />
                )}
              </button>

              {showAlternatives && (
                <div className="p-4 space-y-2 border-t border-white/10">
                  {(currentExercise as any).alternatives.map((alt: any, idx: number) => (
                    <div 
                      key={idx}
                      className="p-4 bg-white/5 rounded-xl border border-white/10 hover:bg-white/10 transition-colors"
                    >
                      <h4 className="font-bold text-white">{alt.alternative.name}</h4>
                      <p className="text-sm text-white/60 mt-1">{alt.alternative.description}</p>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          )}

          {/* CTA Button */}
          <Button
            onClick={handleNextExercise}
            disabled={saving || sets.some(s => s.weight_kg === 0 || s.reps === 0)}
            className="w-full h-16 text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-2xl hover:shadow-purple-500/50 transition-all disabled:opacity-50"
            size="lg"
          >
            {saving ? (
              'Salvando...'
            ) : isLastExercise ? (
              <>
                Finalizar Treino
                <Sparkles className="w-6 h-6 ml-2" />
              </>
            ) : (
              <>
                Próximo Exercício
                <Play className="w-6 h-6 ml-2" />
              </>
            )}
          </Button>
        </div>
      </div>

      {showVideo && currentExercise?.video_url && (
        <VideoPlayer
          videoUrl={currentExercise.video_url}
          title={currentExercise.name}
          onClose={() => setShowVideo(false)}
        />
      )}

      {showCelebration && celebrationData && (
        <WeightCelebration
          totalWeight={celebrationData.totalWeight}
          duration={celebrationData.duration}
          exercisesCount={celebrationData.exercisesCount}
          onClose={() => {
            setShowCelebration(false);
            router.push('/progresso');
          }}
        />
      )}

      <RestTimer
        isOpen={showRestTimer}
        onClose={() => setShowRestTimer(false)}
        onComplete={() => setShowRestTimer(false)}
        defaultDuration={120}
      />
    </>
  );
}
