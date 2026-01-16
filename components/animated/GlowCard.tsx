'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlowCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  intensity?: 'low' | 'medium' | 'high';
  animate?: boolean;
}

export function GlowCard({ 
  children, 
  className,
  glowColor = 'var(--primary)',
  intensity = 'medium',
  animate = true
}: GlowCardProps) {
  const intensityMap = {
    low: '0 0 20px',
    medium: '0 0 40px',
    high: '0 0 60px',
  };

  return (
    <motion.div
      className={cn(
        'relative rounded-2xl bg-card border border-border overflow-hidden',
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={animate ? { scale: 1.02 } : undefined}
      style={{
        boxShadow: `${intensityMap[intensity]} ${glowColor}30`,
      }}
    >
      {/* Glow effect overlay */}
      {animate && (
        <motion.div
          className="absolute inset-0 pointer-events-none"
          animate={{
            background: [
              `radial-gradient(circle at 0% 0%, ${glowColor}10 0%, transparent 50%)`,
              `radial-gradient(circle at 100% 0%, ${glowColor}10 0%, transparent 50%)`,
              `radial-gradient(circle at 100% 100%, ${glowColor}10 0%, transparent 50%)`,
              `radial-gradient(circle at 0% 100%, ${glowColor}10 0%, transparent 50%)`,
              `radial-gradient(circle at 0% 0%, ${glowColor}10 0%, transparent 50%)`,
            ],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      )}
      
      {/* Border glow */}
      <div 
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          boxShadow: `inset 0 0 0 1px ${glowColor}20`,
        }}
      />
      
      {children}
    </motion.div>
  );
}

// Card com borda animada estilo neon
interface NeonBorderCardProps {
  children: React.ReactNode;
  className?: string;
  borderColor?: string;
}

export function NeonBorderCard({ 
  children, 
  className,
  borderColor = 'var(--primary)'
}: NeonBorderCardProps) {
  return (
    <div className={cn('relative rounded-2xl p-[2px] overflow-hidden', className)}>
      {/* Animated border */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(90deg, ${borderColor}, transparent, ${borderColor})`,
          backgroundSize: '200% 100%',
        }}
        animate={{
          backgroundPosition: ['0% 0%', '200% 0%'],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'linear',
        }}
      />
      
      {/* Content */}
      <div className="relative bg-card rounded-[14px] h-full">
        {children}
      </div>
    </div>
  );
}
