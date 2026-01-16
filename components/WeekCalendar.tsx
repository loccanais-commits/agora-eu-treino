'use client';

import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { format, subDays, addDays, isSameDay, startOfDay } from 'date-fns';
import { ptBR } from 'date-fns/locale';
import { ChevronLeft, ChevronRight, Plus, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { createClient } from '@/lib/supabase/client';

interface WeekDay {
  date: Date;
  dayName: string;
  dayNumber: string;
  hasWorkout: boolean;
  hasManualWorkout: boolean;
  isToday: boolean;
}

interface WeekCalendarProps {
  userId: string;
  completedWorkouts: { completed_at: string }[];
  manualWorkouts?: { workout_date: string }[];
  onManualWorkoutAdded?: () => void;
}

export default function WeekCalendar({ 
  userId,
  completedWorkouts,
  manualWorkouts = [],
  onManualWorkoutAdded
}: WeekCalendarProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const todayRef = useRef<HTMLDivElement>(null);
  const [days, setDays] = useState<WeekDay[]>([]);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [notes, setNotes] = useState('');
  const [duration, setDuration] = useState('30');
  const [saving, setSaving] = useState(false);

  // Gera os últimos 30 dias + hoje + próximos 7 dias
  useEffect(() => {
    const today = startOfDay(new Date());
    const daysArray: WeekDay[] = [];

    // 30 dias anteriores
    for (let i = 30; i > 0; i--) {
      const date = subDays(today, i);
      daysArray.push(createDayObject(date, today));
    }

    // Hoje
    daysArray.push(createDayObject(today, today));

    // 7 dias futuros
    for (let i = 1; i <= 7; i++) {
      const date = addDays(today, i);
      daysArray.push(createDayObject(date, today));
    }

    setDays(daysArray);
  }, [completedWorkouts, manualWorkouts]);

  function createDayObject(date: Date, today: Date): WeekDay {
    const hasWorkout = completedWorkouts.some(w => 
      isSameDay(new Date(w.completed_at), date)
    );
    const hasManualWorkout = manualWorkouts.some(w => 
      isSameDay(new Date(w.workout_date), date)
    );

    return {
      date,
      dayName: format(date, 'EEE', { locale: ptBR }),
      dayNumber: format(date, 'd'),
      hasWorkout,
      hasManualWorkout,
      isToday: isSameDay(date, today),
    };
  }

  // Scroll para o dia atual quando carregar
  useEffect(() => {
    if (todayRef.current && scrollRef.current) {
      const scrollContainer = scrollRef.current;
      const todayElement = todayRef.current;
      
      // Centraliza o dia atual
      const containerWidth = scrollContainer.offsetWidth;
      const todayOffset = todayElement.offsetLeft;
      const todayWidth = todayElement.offsetWidth;
      
      scrollContainer.scrollLeft = todayOffset - (containerWidth / 2) + (todayWidth / 2);
    }
  }, [days]);

  function handleDayClick(day: WeekDay) {
    // Só permite adicionar treino manual em dias passados sem treino
    const today = startOfDay(new Date());
    if (day.date >= today) return; // Não permite dias futuros ou hoje
    if (day.hasWorkout) return; // Já tem treino do app
    if (day.hasManualWorkout) return; // Já tem treino manual

    setSelectedDate(day.date);
    setNotes('');
    setDuration('30');
    setShowAddDialog(true);
  }

  async function handleSaveManualWorkout() {
    if (!selectedDate) return;

    setSaving(true);

    try {
      const supabase = createClient();

      const { error } = await supabase
        .from('manual_workouts')
        .insert({
          user_id: userId,
          workout_date: format(selectedDate, 'yyyy-MM-dd'),
          notes: notes || null,
          duration_minutes: parseInt(duration) || 30,
        });

      if (error) {
        console.error('Erro ao salvar:', error);
        alert('Erro ao salvar treino manual');
        return;
      }

      setShowAddDialog(false);
      onManualWorkoutAdded?.();
    } catch (error) {
      console.error('Erro:', error);
      alert('Erro inesperado');
    } finally {
      setSaving(false);
    }
  }

  return (
    <>
      <div className="relative">
        {/* Indicador de scroll */}
        <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-card to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-6 bg-gradient-to-l from-card to-transparent z-10 pointer-events-none" />
        
        {/* Calendário scrollável */}
        <div 
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto pb-2 px-2 scrollbar-hide scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {days.map((day, idx) => {
            const isPast = day.date < startOfDay(new Date());
            const canAddManual = isPast && !day.hasWorkout && !day.hasManualWorkout;
            
            return (
              <div
                key={idx}
                ref={day.isToday ? todayRef : undefined}
                onClick={() => canAddManual && handleDayClick(day)}
                className={`
                  flex-shrink-0 flex flex-col items-center gap-1.5 p-2 rounded-xl min-w-[52px]
                  transition-all relative
                  ${day.isToday 
                    ? 'bg-foreground text-background scale-105 shadow-lg' 
                    : day.hasWorkout 
                      ? 'bg-accent/20 border-2 border-accent' 
                      : day.hasManualWorkout
                        ? 'bg-blue-500/20 border-2 border-blue-500 border-dashed'
                        : 'bg-muted'
                  }
                  ${canAddManual ? 'cursor-pointer hover:bg-muted/80 active:scale-95' : ''}
                `}
              >
                <span className={`text-[10px] font-medium uppercase ${
                  day.isToday ? 'text-background' : 'text-muted-foreground'
                }`}>
                  {day.dayName}
                </span>
                
                <div className={`
                  w-7 h-7 rounded-lg flex items-center justify-center font-bold text-sm
                  ${day.isToday 
                    ? 'bg-background text-foreground' 
                    : day.hasWorkout 
                      ? 'bg-accent text-white' 
                      : day.hasManualWorkout
                        ? 'bg-blue-500 text-white'
                        : 'bg-background'
                  }
                `}>
                  {day.hasWorkout || day.hasManualWorkout ? (
                    <Check className="w-4 h-4" />
                  ) : (
                    day.dayNumber
                  )}
                </div>

                {/* Indicador de que pode adicionar */}
                {canAddManual && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                    <Plus className="w-3 h-3 text-white" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Legenda */}
        <div className="flex items-center justify-center gap-4 mt-3 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-accent" />
            <span className="text-muted-foreground">Treino</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-blue-500 border border-dashed border-blue-700" />
            <span className="text-muted-foreground">Manual</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-3 rounded bg-muted" />
            <span className="text-muted-foreground">Sem treino</span>
          </div>
        </div>

        <p className="text-[10px] text-center text-muted-foreground mt-2">
          Toque em dias passados sem treino para adicionar manualmente
        </p>
      </div>

      {/* Dialog para adicionar treino manual */}
      <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
        <DialogContent className="max-w-sm">
          <DialogHeader>
            <DialogTitle>Adicionar Treino Manual</DialogTitle>
          </DialogHeader>
          
          <div className="space-y-4">
            <div className="text-center p-3 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground">Data selecionada</p>
              <p className="font-bold text-foreground">
                {selectedDate && format(selectedDate, "d 'de' MMMM", { locale: ptBR })}
              </p>
            </div>

            <div className="space-y-2">
              <Label>Duração (minutos)</Label>
              <Input
                type="number"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                placeholder="30"
                min="1"
                max="300"
              />
            </div>

            <div className="space-y-2">
              <Label>Observações (opcional)</Label>
              <Input
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Ex: Treino de peito na academia X"
              />
            </div>

            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
              <p className="text-xs text-amber-700 dark:text-amber-300">
                ⚠️ Treinos manuais não contam para conquistas e badges. 
                Apenas treinos realizados pelo app são contabilizados.
              </p>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setShowAddDialog(false)}>
              Cancelar
            </Button>
            <Button onClick={handleSaveManualWorkout} disabled={saving}>
              {saving ? 'Salvando...' : 'Salvar'}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
