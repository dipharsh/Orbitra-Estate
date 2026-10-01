'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ArrivalLoaderProps {
  onComplete: () => void;
}

export default function ArrivalLoader({ onComplete }: ArrivalLoaderProps) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Disable scrolling while loading
    document.body.style.overflow = 'hidden';
    if ((window as any).lenis) {
      (window as any).lenis.stop();
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsDone(true), 400); // Small pause for UX feel
          return 100;
        }
        // Luxury deceleration loading curve
        const diff = Math.max(1, Math.floor((100 - prev) * 0.12));
        return prev + diff;
      });
    }, 90);

    return () => clearInterval(interval);
  }, []);

  const handleAnimationComplete = () => {
    document.body.style.overflow = '';
    if ((window as any).lenis) {
      (window as any).lenis.start();
    }
    onComplete();
  };

  return (
    <AnimatePresence onExitComplete={handleAnimationComplete}>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: '-100%' }}
          transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] as const }}
          className="fixed inset-0 z-[10000] bg-charcoal flex flex-col items-center justify-between p-12 text-ivory"
        >
          {/* Top Info */}
          <div className="text-[10px] tracking-[0.3em] uppercase opacity-40 font-sans mt-8 select-none">
            Orbitra Estate &copy; 2026 / Architectural Exhibition
          </div>

          {/* Central Logo & Line */}
          <div className="flex flex-col items-center gap-8">
            {/* Minimalist Monogram */}
            <svg
              width="80"
              height="80"
              viewBox="0 0 100 100"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="text-gold"
            >
              {/* Outer square path */}
              <motion.rect
                x="15"
                y="15"
                width="70"
                height="70"
                stroke="currentColor"
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.8, ease: "easeInOut" }}
              />
              {/* Inner architectural lines */}
              <motion.path
                d="M15 50 H85"
                stroke="currentColor"
                strokeWidth="0.6"
                strokeDasharray="4 4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.3 }}
                transition={{ delay: 0.6, duration: 1 }}
              />
              <motion.path
                d="M50 15 V85"
                stroke="currentColor"
                strokeWidth="0.6"
                strokeDasharray="4 4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.3 }}
                transition={{ delay: 0.6, duration: 1 }}
              />
              {/* Diagonal lines forming signature luxury geometry */}
              <motion.path
                d="M30 30 L50 50 L70 30 M30 70 L50 50 L70 70"
                stroke="currentColor"
                strokeWidth="1.2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ delay: 0.4, duration: 1.4, ease: "easeInOut" }}
              />
            </svg>

            {/* Brand Title */}
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="font-serif text-xl tracking-[0.25em] uppercase font-light text-center select-none"
            >
              ORBITRA ESTATE
            </motion.h1>
          </div>

          {/* Bottom Counter */}
          <div className="flex flex-col items-center gap-3 mb-8">
            <span className="font-serif text-5xl font-light tracking-wide text-gold tabular-nums select-none">
              {progress}%
            </span>
            <div className="w-48 h-[1px] bg-ivory/10 relative overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gold"
                style={{ width: `${progress}%` }}
                transition={{ type: "spring", stiffness: 80, damping: 15 }}
              />
            </div>
            <span className="text-[9px] tracking-[0.25em] uppercase opacity-45 font-sans mt-2 select-none">
              Restoring Silence
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
