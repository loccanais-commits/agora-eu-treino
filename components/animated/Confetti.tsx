'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ConfettiPiece {
  id: number;
  x: number;
  color: string;
  delay: number;
  rotation: number;
  size: number;
}

interface ConfettiProps {
  active: boolean;
  duration?: number;
  count?: number;
  colors?: string[];
}

const defaultColors = [
  '#FF6B35', // primary
  '#4ECDC4', // secondary
  '#FFE66D', // accent
  '#FF4757', // red
  '#2ECC71', // green
  '#9B59B6', // purple
];

export function Confetti({ 
  active, 
  duration = 3000,
  count = 50,
  colors = defaultColors
}: ConfettiProps) {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    if (active) {
      const newPieces: ConfettiPiece[] = Array.from({ length: count }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        color: colors[Math.floor(Math.random() * colors.length)],
        delay: Math.random() * 0.5,
        rotation: Math.random() * 360,
        size: Math.random() * 8 + 6,
      }));
      setPieces(newPieces);

      const timer = setTimeout(() => {
        setPieces([]);
      }, duration);

      return () => clearTimeout(timer);
    }
  }, [active, count, colors, duration]);

  return (
    <AnimatePresence>
      {pieces.length > 0 && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {pieces.map((piece) => (
            <motion.div
              key={piece.id}
              className="absolute top-0 rounded-sm"
              style={{
                left: `${piece.x}%`,
                width: piece.size,
                height: piece.size * 1.5,
                backgroundColor: piece.color,
              }}
              initial={{ 
                y: -20, 
                opacity: 1,
                rotate: piece.rotation,
                scale: 0,
              }}
              animate={{ 
                y: '100vh', 
                opacity: [1, 1, 0],
                rotate: piece.rotation + 720,
                scale: 1,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 2.5 + Math.random(),
                delay: piece.delay,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
            />
          ))}
        </div>
      )}
    </AnimatePresence>
  );
}

// Componente de celebração completa
interface CelebrationProps {
  show: boolean;
  message?: string;
  emoji?: string;
  onComplete?: () => void;
}

export function Celebration({ 
  show, 
  message = 'Parabéns!', 
  emoji = '🎉',
  onComplete 
}: CelebrationProps) {
  useEffect(() => {
    if (show && onComplete) {
      const timer = setTimeout(onComplete, 3000);
      return () => clearTimeout(timer);
    }
  }, [show, onComplete]);

  return (
    <>
      <Confetti active={show} />
      <AnimatePresence>
        {show && (
          <motion.div
            className="fixed inset-0 z-40 flex items-center justify-center bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="text-center"
              initial={{ scale: 0, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0 }}
              transition={{ type: 'spring', damping: 15 }}
            >
              <motion.div
                className="text-8xl mb-4"
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{ 
                  duration: 0.5,
                  repeat: 3,
                }}
              >
                {emoji}
              </motion.div>
              <motion.h2
                className="text-3xl font-bold text-white"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {message}
              </motion.h2>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
