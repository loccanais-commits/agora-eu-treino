'use client';

import Image from 'next/image';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, Info } from 'lucide-react';
import { Exercise } from '@/types';
import { Button } from '@/components/ui/button';

interface ExerciseCardProps {
  exercise: Exercise;
  sets?: number;
  onPlayVideo?: () => void;
  onViewDetails?: () => void;
  compact?: boolean;
}

const muscleGroupColors: Record<string, string> = {
  chest: 'bg-blue-500/20 text-blue-400 border-blue-500/50',
  back: 'bg-green-500/20 text-green-400 border-green-500/50',
  legs: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/50',
  shoulders: 'bg-purple-500/20 text-purple-400 border-purple-500/50',
  arms: 'bg-red-500/20 text-red-400 border-red-500/50',
  core: 'bg-orange-500/20 text-orange-400 border-orange-500/50',
};

const muscleGroupLabels: Record<string, string> = {
  chest: 'Peito',
  back: 'Costas',
  legs: 'Pernas',
  shoulders: 'Ombros',
  arms: 'Braços',
  core: 'Core',
};

export function ExerciseCard({
  exercise,
  sets = 3,
  onPlayVideo,
  onViewDetails,
  compact = false,
}: ExerciseCardProps) {
  const thumbnailUrl = exercise.video_thumbnail || 
    `https://img.youtube.com/vi/${exercise.video_url}/mqdefault.jpg`;

  return (
    <Card className="overflow-hidden bg-card/50 backdrop-blur-sm border-border hover:border-primary/50 transition-all">
      <div className="flex gap-4 p-4">
        {/* Thumbnail */}
        <div className="relative shrink-0 w-24 h-24 rounded-lg overflow-hidden bg-muted">
          <Image
            src={thumbnailUrl}
            alt={exercise.name}
            fill
            className="object-cover"
          />
          {onPlayVideo && (
            <button
              onClick={onPlayVideo}
              className="absolute inset-0 bg-black/40 hover:bg-black/60 transition-colors flex items-center justify-center group"
            >
              <Play className="w-8 h-8 text-white group-hover:scale-110 transition-transform" />
            </button>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground line-clamp-2">
                {exercise.name}
              </h3>
              {!compact && exercise.description && (
                <p className="text-sm text-muted-foreground line-clamp-1 mt-1">
                  {exercise.description}
                </p>
              )}
            </div>
            {onViewDetails && (
              <Button
                size="icon"
                variant="ghost"
                onClick={onViewDetails}
                className="shrink-0"
              >
                <Info className="w-4 h-4" />
              </Button>
            )}
          </div>

          <div className="flex items-center gap-2 mt-2 flex-wrap">
            <Badge
              variant="outline"
              className={muscleGroupColors[exercise.muscle_group] || ''}
            >
              {muscleGroupLabels[exercise.muscle_group] || exercise.muscle_group}
            </Badge>
            {sets && (
              <Badge variant="secondary" className="text-xs">
                {sets} séries
              </Badge>
            )}
            {exercise.equipment && (
              <Badge variant="outline" className="text-xs">
                {exercise.equipment}
              </Badge>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
