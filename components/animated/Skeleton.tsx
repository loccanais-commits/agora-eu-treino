'use client';

import { cn } from '@/lib/utils';
import { CSSProperties } from 'react';

interface SkeletonProps {
  className?: string;
  style?: CSSProperties;
}

export function Skeleton({ className, style }: SkeletonProps) {
  return (
    <div
      className={cn(
        'animate-pulse bg-gradient-to-r from-muted via-muted/50 to-muted bg-[length:200%_100%] rounded-lg',
        className
      )}
      style={{
        animation: 'shimmer 1.5s ease-in-out infinite',
        ...style,
      }}
    />
  );
}

// Skeleton para card de treino
export function WorkoutCardSkeleton() {
  return (
    <div className="bg-card rounded-2xl p-6 border border-border">
      <div className="flex items-start gap-4 mb-4">
        <Skeleton className="w-14 h-14 rounded-2xl" />
        <div className="flex-1">
          <Skeleton className="h-6 w-3/4 mb-2" />
          <Skeleton className="h-4 w-full mb-1" />
          <Skeleton className="h-4 w-2/3" />
        </div>
      </div>
      <Skeleton className="h-12 w-full rounded-xl" />
    </div>
  );
}

// Skeleton para stats cards
export function StatsGridSkeleton() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="bg-card rounded-xl p-4 border border-border">
        <div className="flex items-center gap-3 mb-2">
          <Skeleton className="w-10 h-10 rounded-xl" />
          <Skeleton className="h-8 w-12" />
        </div>
        <Skeleton className="h-4 w-24" />
      </div>
      <div className="bg-card rounded-xl p-4 border border-border">
        <div className="flex items-center gap-3 mb-2">
          <Skeleton className="w-10 h-10 rounded-xl" />
          <Skeleton className="h-8 w-12" />
        </div>
        <Skeleton className="h-4 w-24" />
      </div>
    </div>
  );
}

// Skeleton para calendário semanal
export function WeekCalendarSkeleton() {
  return (
    <div className="bg-card rounded-xl p-4 border border-border">
      <Skeleton className="h-5 w-32 mb-4" />
      <div className="flex gap-2">
        {Array.from({ length: 7 }).map((_, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-2">
            <Skeleton className="h-4 w-8" />
            <Skeleton className="h-8 w-8 rounded-lg" />
          </div>
        ))}
      </div>
    </div>
  );
}

// Skeleton para header
export function HeaderSkeleton() {
  return (
    <div className="flex items-center justify-between p-4 bg-card border-b border-border">
      <div className="flex items-center gap-3">
        <Skeleton className="w-12 h-12 rounded-full" />
        <div>
          <Skeleton className="h-3 w-12 mb-1" />
          <Skeleton className="h-5 w-32" />
        </div>
      </div>
      <Skeleton className="w-10 h-10 rounded-full" />
    </div>
  );
}

// Skeleton para página inteira de Home
export function HomePageSkeleton() {
  return (
    <div className="min-h-screen bg-background pb-24">
      <HeaderSkeleton />
      <div className="max-w-4xl mx-auto p-4 space-y-6">
        <StatsGridSkeleton />
        <WeekCalendarSkeleton />
        <div>
          <div className="flex justify-between mb-4">
            <Skeleton className="h-6 w-36" />
            <Skeleton className="h-6 w-20" />
          </div>
          <WorkoutCardSkeleton />
        </div>
      </div>
    </div>
  );
}

// Skeleton para gráfico
export function ChartSkeleton() {
  return (
    <div className="bg-card rounded-xl p-4 border border-border">
      <div className="flex justify-between mb-4">
        <div>
          <Skeleton className="h-5 w-32 mb-2" />
          <Skeleton className="h-4 w-24" />
        </div>
      </div>
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Skeleton key={i} className="h-8 w-16" />
        ))}
      </div>
      <div className="h-[200px] flex items-end gap-1">
        {Array.from({ length: 12 }).map((_, i) => (
          <Skeleton 
            key={i} 
            className="flex-1 rounded-t"
            style={{ height: `${Math.random() * 60 + 40}%` }}
          />
        ))}
      </div>
    </div>
  );
}
