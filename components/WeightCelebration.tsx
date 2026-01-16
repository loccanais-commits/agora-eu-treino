'use client';

import { motion } from 'framer-motion';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Trophy, Share2, Flame, Dumbbell, Clock } from 'lucide-react';
import { WEIGHT_COMPARISONS } from '@/types';

interface WeightCelebrationProps {
  totalWeight: number; // em kg
  duration: number; // em minutos
  exercisesCount: number;
  onClose: () => void;
}

export function WeightCelebration({
  totalWeight,
  duration,
  exercisesCount,
  onClose,
}: WeightCelebrationProps) {
  // Encontra a comparação apropriada
  const comparison = WEIGHT_COMPARISONS.find(
    (c) => totalWeight >= c.threshold
  ) || WEIGHT_COMPARISONS[WEIGHT_COMPARISONS.length - 1];

  const handleShare = async () => {
    const shareText = `💪 Acabei de levantar ${totalWeight}kg no treino! Isso é como ${comparison.name}! 🔥`;
    
    if (navigator.share) {
      try {
        await navigator.share({ text: shareText });
      } catch (err) {
        // Fallback para copiar
        navigator.clipboard.writeText(shareText);
        alert('Copiado para área de transferência!');
      }
    } else {
      navigator.clipboard.writeText(shareText);
      alert('Copiado para área de transferência!');
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-lg p-0 overflow-hidden bg-gradient-to-br from-purple-600 via-pink-600 to-purple-700 border-0">
        {/* Decorative elements */}
        <div className="absolute -top-12 -right-12 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        
        <div className="relative p-8 text-center">
          {/* Trophy Animation */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", duration: 0.8 }}
            className="mx-auto mb-6"
          >
            <div className="w-24 h-24 mx-auto bg-yellow-400 rounded-full flex items-center justify-center shadow-2xl">
              <Trophy className="w-12 h-12 text-purple-900" />
            </div>
          </motion.div>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <DialogHeader className="mb-6">
              <DialogTitle className="text-4xl font-black text-white mb-2">
                Parabéns! 🎉
              </DialogTitle>
              <p className="text-purple-100 text-lg">
                Treino completado com sucesso!
              </p>
            </DialogHeader>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-3 gap-4 mb-8"
          >
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
              <Flame className="w-6 h-6 text-orange-300 mx-auto mb-2" />
              <p className="text-3xl font-black text-white">{totalWeight}</p>
              <p className="text-xs text-purple-100">kg levantados</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
              <Clock className="w-6 h-6 text-blue-300 mx-auto mb-2" />
              <p className="text-3xl font-black text-white">{duration}</p>
              <p className="text-xs text-purple-100">minutos</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4">
              <Dumbbell className="w-6 h-6 text-green-300 mx-auto mb-2" />
              <p className="text-3xl font-black text-white">{exercisesCount}</p>
              <p className="text-xs text-purple-100">exercícios</p>
            </div>
          </motion.div>

          {/* Comparison */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
            className="bg-white/20 backdrop-blur-md rounded-3xl p-6 mb-6"
          >
            <div className="text-6xl mb-3">{comparison.emoji}</div>
            <p className="text-white font-bold text-lg">
              Você levantou o peso de:
            </p>
            <p className="text-yellow-300 font-black text-2xl mt-2">
              {comparison.name}
            </p>
          </motion.div>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="space-y-3"
          >
            <Button
              onClick={handleShare}
              variant="secondary"
              size="lg"
              className="w-full bg-white hover:bg-white/90 text-purple-600 font-bold h-14 text-lg"
            >
              <Share2 className="w-5 h-5 mr-2" />
              Compartilhar
            </Button>
            
            <Button
              onClick={onClose}
              variant="ghost"
              size="lg"
              className="w-full text-white hover:bg-white/10 font-semibold"
            >
              Ver Progresso
            </Button>
          </motion.div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default WeightCelebration;
