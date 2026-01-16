// ============================================
// SWR CONFIG - CACHE INTELIGENTE
// ============================================

import useSWR, { SWRConfiguration } from 'swr';
import { createClient } from '@/lib/supabase/client';

// Config padrão para SWR - otimizado para performance
export const swrConfig: SWRConfiguration = {
  revalidateOnFocus: false,      // Não revalida ao focar na aba
  revalidateOnReconnect: true,   // Revalida ao reconectar internet
  dedupingInterval: 5000,        // Dedupe requests por 5s
  errorRetryCount: 3,            // Tenta 3x em caso de erro
  errorRetryInterval: 2000,      // Espera 2s entre tentativas
  refreshInterval: 0,            // Sem refresh automático (manual)
  keepPreviousData: true,        // Mantém dados antigos enquanto recarrega
};

// Fetcher genérico para Supabase
export async function supabaseFetcher<T>(
  key: string,
  query: () => Promise<{ data: T | null; error: any }>
): Promise<T> {
  const { data, error } = await query();
  if (error) throw error;
  if (!data) throw new Error('No data returned');
  return data;
}

// Hook para Profile com cache
export function useProfile(userId: string | undefined) {
  return useSWR(
    userId ? `profile-${userId}` : null,
    async () => {
      if (!userId) return null;
      const supabase = createClient();
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();
      if (error) throw error;
      return data;
    },
    { ...swrConfig, revalidateOnMount: true }
  );
}

// Hook para Workouts com cache
export function useWorkouts(frequency?: number) {
  return useSWR(
    frequency ? `workouts-${frequency}x` : 'workouts-all',
    async () => {
      const supabase = createClient();
      let query = supabase
        .from('workouts')
        .select(`
          *,
          workout_exercises (
            *,
            exercise:exercises (*)
          )
        `)
        .eq('is_active', true);

      // Filtra por frequência se especificada
      if (frequency) {
        query = query.eq('frequency', frequency);
      }

      const { data, error } = await query.order('order_index', { ascending: true });
      if (error) throw error;
      return data;
    },
    swrConfig
  );
}

// Hook para Stats da semana
export function useWeekStats(userId: string | undefined) {
  return useSWR(
    userId ? `week-stats-${userId}` : null,
    async () => {
      if (!userId) return null;
      const supabase = createClient();
      
      const today = new Date();
      const startOfWeek = new Date(today);
      startOfWeek.setDate(today.getDate() - today.getDay());
      startOfWeek.setHours(0, 0, 0, 0);

      const { data, error } = await supabase
        .from('completed_workouts')
        .select('completed_at')
        .eq('user_id', userId)
        .gte('completed_at', startOfWeek.toISOString());

      if (error) throw error;
      return {
        completedCount: data?.length || 0,
        completedDates: data?.map(w => new Date(w.completed_at).toDateString()) || [],
      };
    },
    { ...swrConfig, refreshInterval: 30000 } // Atualiza a cada 30s
  );
}

// Hook para Streak
export function useStreak(userId: string | undefined) {
  return useSWR(
    userId ? `streak-${userId}` : null,
    async () => {
      if (!userId) return 0;
      const supabase = createClient();

      const { data, error } = await supabase
        .from('completed_workouts')
        .select('completed_at')
        .eq('user_id', userId)
        .order('completed_at', { ascending: false })
        .limit(60);

      if (error) throw error;
      if (!data || data.length === 0) return 0;

      let streak = 0;
      const dates = [...new Set(data.map(w => new Date(w.completed_at).toDateString()))];
      let currentDate = new Date();
      
      for (const dateStr of dates) {
        const workoutDate = new Date(dateStr);
        const diffDays = Math.floor((currentDate.getTime() - workoutDate.getTime()) / (1000 * 60 * 60 * 24));
        
        if (diffDays === streak || diffDays === streak + 1) {
          streak++;
          currentDate = workoutDate;
        } else {
          break;
        }
      }

      return streak;
    },
    swrConfig
  );
}

// Hook para Medições
export function useMeasurements(userId: string | undefined, limit = 30) {
  return useSWR(
    userId ? `measurements-${userId}-${limit}` : null,
    async () => {
      if (!userId) return [];
      const supabase = createClient();

      const { data, error } = await supabase
        .from('user_measurements')
        .select('*')
        .eq('user_id', userId)
        .order('measured_at', { ascending: false })
        .limit(limit);

      if (error) throw error;
      return data || [];
    },
    swrConfig
  );
}

// Função para invalidar cache manualmente
export function invalidateCache(key: string | string[]) {
  const keys = Array.isArray(key) ? key : [key];
  keys.forEach(k => {
    // Dispara evento customizado para revalidar
    window.dispatchEvent(new CustomEvent('swr-invalidate', { detail: k }));
  });
}
