'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Play, Pause, X, RotateCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface RestTimerProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete?: () => void;
  defaultDuration?: number; // em segundos
}

export function RestTimer({ 
  isOpen, 
  onClose, 
  onComplete,
  defaultDuration = 120 // 2 minutos padrão
}: RestTimerProps) {
  const [timeLeft, setTimeLeft] = useState(defaultDuration);
  const [isRunning, setIsRunning] = useState(true);
  const [initialDuration] = useState(defaultDuration);

  useEffect(() => {
    if (!isRunning || !isOpen) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          if (onComplete) onComplete();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, isOpen, onComplete]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = (timeLeft / initialDuration) * 100;

  const handleReset = () => {
    setTimeLeft(initialDuration);
    setIsRunning(true);
  };

  const handleToggle = () => {
    setIsRunning(!isRunning);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: "spring", duration: 0.3 }}
          onClick={(e) => e.stopPropagation()}
        >
          <Card className="w-full max-w-sm p-8 bg-card text-center relative overflow-hidden">
            {/* Close button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="absolute top-4 right-4 rounded-full"
            >
              <X className="w-5 h-5" />
            </Button>

            {/* Timer Circle */}
            <div className="relative w-64 h-64 mx-auto mb-6">
              {/* Background circle */}
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="128"
                  cy="128"
                  r="110"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  className="text-muted"
                />
                {/* Progress circle */}
                <circle
                  cx="128"
                  cy="128"
                  r="110"
                  stroke="currentColor"
                  strokeWidth="12"
                  fill="none"
                  strokeLinecap="round"
                  className="text-primary transition-all duration-1000"
                  style={{
                    strokeDasharray: `${2 * Math.PI * 110}`,
                    strokeDashoffset: `${2 * Math.PI * 110 * (1 - progress / 100)}`,
                  }}
                />
              </svg>

              {/* Timer text */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div>
                  <p className="text-6xl font-black text-foreground font-mono">
                    {formatTime(timeLeft)}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    {timeLeft === 0 ? 'Concluído!' : 'Descansando...'}
                  </p>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-center gap-4">
              <Button
                variant="outline"
                size="icon"
                onClick={handleReset}
                className="w-12 h-12 rounded-full"
              >
                <RotateCcw className="w-5 h-5" />
              </Button>

              <Button
                size="icon"
                onClick={handleToggle}
                className="w-16 h-16 rounded-full bg-primary hover:bg-primary/90"
              >
                {isRunning ? (
                  <Pause className="w-7 h-7" />
                ) : (
                  <Play className="w-7 h-7 ml-1" />
                )}
              </Button>

              <Button
                variant="outline"
                onClick={onClose}
                className="h-12 px-6 rounded-full"
              >
                Pular
              </Button>
            </div>

            {/* Sound/vibration on complete */}
            {timeLeft === 0 && (
              <p className="text-sm text-accent mt-4 font-semibold">
                ✓ Descanso completo! Próxima série
              </p>
            )}
          </Card>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default RestTimer;
