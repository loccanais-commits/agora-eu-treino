'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { motion } from 'framer-motion';
import { 
  Flame, 
  Clock, 
  Dumbbell, 
  TrendingUp, 
  ChevronLeft, 
  ChevronRight, 
  Award,
  Scale,
  BarChart3
} from 'lucide-react';
import { 
  format, 
  startOfMonth, 
  endOfMonth, 
  eachDayOfInterval, 
  isSameDay, 
  addMonths, 
  subMonths,
  getDay
} from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function ProgressoPage() {
  const [completed, setCompleted] = useState<any[]>([]);
  const [measurements, setMeasurements] = useState<any[]>([]);
  const [totalWorkouts, setTotalWorkouts] = useState(0);
  const [totalMinutes, setTotalMinutes] = useState(0);
  const [streak, setStreak] = useState(0);
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('geral');

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const supabase = createClient();
    
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    // Busca treinos completados
    const { data: completedData } = await supabase
      .from('completed_workouts')
      .select('*, workout:workouts(name)')
      .eq('user_id', user.id)
      .order('completed_at', { ascending: false });

    if (completedData) {
      setCompleted(completedData);
      setTotalWorkouts(completedData.length);
      
      const minutes = completedData.reduce((acc, w) => 
        acc + Math.round((w.total_duration || 0) / 60), 0
      );
      setTotalMinutes(minutes);

      // Calcula streak
      calculateStreak(completedData);
    }

    // Busca medições (sem .single())
    const { data: measurementsData } = await supabase
      .from('user_measurements')
      .select('*')
      .eq('user_id', user.id)
      .order('measured_at', { ascending: false })
      .limit(20);

    if (measurementsData) {
      setMeasurements(measurementsData);
    }

    setLoading(false);
  }

  function calculateStreak(workouts: any[]) {
    if (!workouts.length) {
      setStreak(0);
      return;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const workoutDates = workouts.map(w => {
      const d = new Date(w.completed_at);
      d.setHours(0, 0, 0, 0);
      return d.getTime();
    });
    
    const uniqueDates = [...new Set(workoutDates)].sort((a, b) => b - a);
    
    let count = 0;
    let currentDate = today.getTime();
    
    // Verifica se treinou hoje ou ontem
    if (uniqueDates[0] !== currentDate) {
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      if (uniqueDates[0] !== yesterday.getTime()) {
        setStreak(0);
        return;
      }
      currentDate = yesterday.getTime();
    }
    
    for (const date of uniqueDates) {
      if (date === currentDate) {
        count++;
        currentDate -= 86400000;
      } else if (date < currentDate) {
        break;
      }
    }
    
    setStreak(count);
  }

  // Gera dias do mês atual
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd });
  
  // Dias vazios no início
  const startDayOfWeek = getDay(monthStart);
  const emptyDays = Array(startDayOfWeek).fill(null);

  // Verifica se um dia tem treino
  const hasWorkout = (date: Date) => {
    return completed.some(w => isSameDay(new Date(w.completed_at), date));
  };

  const handlePrevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const handleNextMonth = () => {
    const next = addMonths(currentMonth, 1);
    if (next <= new Date()) {
      setCurrentMonth(next);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-4 pb-24">
        <div className="mb-4">
          <div className="h-7 w-36 bg-muted rounded animate-pulse mb-1" />
          <div className="h-4 w-48 bg-muted rounded animate-pulse" />
        </div>
        <div className="grid grid-cols-2 gap-3 mb-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-20 bg-muted rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="bg-card border-b border-border">
        <div className="p-4">
          <h1 className="text-xl font-bold text-foreground">Seu Progresso</h1>
          <p className="text-xs text-muted-foreground">Acompanhe sua evolução</p>
        </div>
      </div>

      <div className="p-4 space-y-4">
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="p-3 border-primary/20 bg-primary/5">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Flame className="w-4 h-4 text-primary" />
                </div>
                <span className="text-2xl font-bold text-foreground">{streak}</span>
              </div>
              <p className="text-xs text-muted-foreground">dias de streak</p>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <Card className="p-3 border-secondary/20 bg-secondary/5">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Dumbbell className="w-4 h-4 text-secondary" />
                </div>
                <span className="text-2xl font-bold text-foreground">{totalWorkouts}</span>
              </div>
              <p className="text-xs text-muted-foreground">treinos feitos</p>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="p-3 border-accent/20 bg-accent/5">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Clock className="w-4 h-4 text-accent" />
                </div>
                <span className="text-2xl font-bold text-foreground">{totalMinutes}</span>
              </div>
              <p className="text-xs text-muted-foreground">minutos treinados</p>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }}>
            <Card className="p-3 border-blue-500/20 bg-blue-500/5">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-blue-500" />
                </div>
                <span className="text-2xl font-bold text-foreground">{measurements.length}</span>
              </div>
              <p className="text-xs text-muted-foreground">medições</p>
            </Card>
          </motion.div>
        </div>

        {/* Tabs - MAIORES PARA MOBILE */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 h-16 p-1.5 bg-muted rounded-xl">
            <TabsTrigger 
              value="geral" 
              className="flex flex-col items-center justify-center gap-1 h-full text-xs font-semibold rounded-lg"
            >
              <BarChart3 className="w-5 h-5" />
              <span>Geral</span>
            </TabsTrigger>
            <TabsTrigger 
              value="medidas" 
              className="flex flex-col items-center justify-center gap-1 h-full text-xs font-semibold rounded-lg"
            >
              <Scale className="w-5 h-5" />
              <span>Medidas</span>
            </TabsTrigger>
            <TabsTrigger 
              value="historico" 
              className="flex flex-col items-center justify-center gap-1 h-full text-xs font-semibold rounded-lg"
            >
              <Award className="w-5 h-5" />
              <span>Histórico</span>
            </TabsTrigger>
          </TabsList>

          {/* Tab Geral */}
          <TabsContent value="geral" className="space-y-4 mt-4">
            <Card className="p-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-foreground text-sm">Calendário</h2>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" onClick={handlePrevMonth} className="rounded-full h-8 w-8">
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <span className="font-medium text-foreground text-sm min-w-[100px] text-center capitalize">
                    {format(currentMonth, 'MMM yyyy', { locale: ptBR })}
                  </span>
                  <Button variant="ghost" size="icon" onClick={handleNextMonth} disabled={addMonths(currentMonth, 1) > new Date()} className="rounded-full h-8 w-8">
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1 mb-2">
                {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((day, i) => (
                  <div key={i} className="text-center text-[10px] font-medium text-muted-foreground">{day}</div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {emptyDays.map((_, i) => (
                  <div key={`empty-${i}`} className="aspect-square" />
                ))}
                {monthDays.map((day) => {
                  const worked = hasWorkout(day);
                  const isToday = isSameDay(day, new Date());
                  const isFuture = day > new Date();

                  return (
                    <div
                      key={day.toISOString()}
                      className={`
                        aspect-square flex items-center justify-center rounded-lg text-xs font-medium
                        ${worked ? 'bg-primary text-primary-foreground' : ''}
                        ${isToday && !worked ? 'border-2 border-primary' : ''}
                        ${isFuture ? 'text-muted-foreground/30' : 'text-foreground'}
                      `}
                    >
                      {format(day, 'd')}
                    </div>
                  );
                })}
              </div>
            </Card>
          </TabsContent>

          {/* Tab Medidas */}
          <TabsContent value="medidas" className="space-y-4 mt-4">
            <Card className="p-4">
              <h2 className="font-bold text-foreground text-sm mb-4">Últimas Medições</h2>
              
              {measurements.length > 0 ? (
                <div className="space-y-3">
                  {measurements.slice(0, 5).map((m) => (
                    <div key={m.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                      <div className="text-xs text-muted-foreground">
                        {format(new Date(m.measured_at), 'dd/MM/yyyy')}
                      </div>
                      <div className="flex items-center gap-4 text-xs">
                        {m.weight && <span><span className="text-muted-foreground">Peso:</span> {m.weight}kg</span>}
                        {m.waist && <span><span className="text-muted-foreground">Cintura:</span> {m.waist}cm</span>}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Scale className="w-10 h-10 mx-auto mb-2 text-muted-foreground opacity-50" />
                  <p className="text-sm text-muted-foreground">Nenhuma medição registrada</p>
                  <p className="text-xs text-muted-foreground mt-1">Adicione suas medidas no perfil</p>
                </div>
              )}
            </Card>
          </TabsContent>

          {/* Tab Histórico */}
          <TabsContent value="historico" className="space-y-4 mt-4">
            <Card className="p-4">
              <h2 className="font-bold text-foreground text-sm mb-4">Últimos Treinos</h2>
              
              {completed.length > 0 ? (
                <div className="space-y-2">
                  {completed.slice(0, 10).map((w) => (
                    <div key={w.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                      <div>
                        <p className="font-medium text-foreground text-sm">{w.workout?.name || 'Treino'}</p>
                        <p className="text-[10px] text-muted-foreground">
                          {format(new Date(w.completed_at), "dd/MM/yyyy 'às' HH:mm")}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-foreground">{Math.round((w.total_duration || 0) / 60)} min</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Dumbbell className="w-10 h-10 mx-auto mb-2 text-muted-foreground opacity-50" />
                  <p className="text-sm text-muted-foreground">Nenhum treino completado</p>
                  <p className="text-xs text-muted-foreground mt-1">Complete seu primeiro treino!</p>
                </div>
              )}
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
