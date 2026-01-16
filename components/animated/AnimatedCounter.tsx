'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useSpring, useTransform } from 'framer-motion';

interface AnimatedCounterProps {
  value: number;
  duration?: number;
  className?: string;
  suffix?: string;
  prefix?: string;
}

export function AnimatedCounter({ 
  value, 
  duration = 1,
  className = '',
  suffix = '',
  prefix = ''
}: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const prevValue = useRef(0);
  
  const spring = useSpring(0, {
    stiffness: 100,
    damping: 30,
    duration: duration * 1000,
  });

  const display = useTransform(spring, (current) => Math.round(current));

  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  useEffect(() => {
    const unsubscribe = display.on('change', (v) => {
      setDisplayValue(v);
    });
    return () => unsubscribe();
  }, [display]);

  return (
    <motion.span 
      className={className}
      initial={{ scale: 1 }}
      animate={{ scale: value !== prevValue.current ? [1, 1.2, 1] : 1 }}
      transition={{ duration: 0.3 }}
    >
      {prefix}{displayValue}{suffix}
    </motion.span>
  );
}

// Versão com fração (ex: 2/3)
interface AnimatedFractionProps {
  numerator: number;
  denominator: number;
  className?: string;
}

export function AnimatedFraction({ 
  numerator, 
  denominator,
  className = ''
}: AnimatedFractionProps) {
  return (
    <span className={className}>
      <AnimatedCounter value={numerator} />
      <span className="opacity-60">/</span>
      <span>{denominator}</span>
    </span>
  );
}
