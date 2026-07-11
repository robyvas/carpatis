/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Flame } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    let currentProgress = 0;
    const interval = setInterval(() => {
      // Smooth variable progress mimicking genuine asset loading
      const increment = Math.floor(Math.random() * 6) + 4; // 4% to 9%
      currentProgress = Math.min(currentProgress + increment, 100);
      setProgress(currentProgress);

      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsExiting(true);
        }, 600); // Small premium pause at 100%
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {!isExiting && (
        <motion.div
          id="premium-loader"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
          }}
          className="fixed inset-0 z-[9999] bg-brand-wood flex flex-col items-center justify-center overflow-hidden selection:bg-brand-red selection:text-white"
        >
          {/* Soft, warm ambient glow in center */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(166,45,32,0.08)_0%,rgba(33,19,13,0)_70%)] pointer-events-none" />
          
          {/* Subtle elegant pattern */}
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]" />

          {/* Centered Minimalist Logo & Typography */}
          <div className="relative z-10 flex flex-col items-center text-center px-6">
            
            {/* Minimalist Slow Pulsing Flame Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="mb-8 relative"
            >
              <motion.div
                animate={{ scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="flex items-center justify-center"
              >
                <Flame size={36} className="text-amber-500/90 stroke-[1.25]" />
              </motion.div>
              {/* Soft flame shadow aura */}
              <div className="absolute -inset-1.5 bg-amber-500/10 blur-md rounded-full -z-10" />
            </motion.div>

            {/* Timeless Monospaced & Serif Typographic Cluster */}
            <div className="space-y-3">
              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
                className="font-serif text-3xl sm:text-4xl font-normal tracking-[0.25em] text-bg-cream uppercase"
              >
                CARPATIS
              </motion.h1>
              
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.6 }}
                transition={{ delay: 0.3, duration: 1 }}
                className="text-[9px] tracking-[0.45em] font-sans font-bold text-stone-300 uppercase"
              >
                BUCOVINA • DIN 1991
              </motion.p>
            </div>

            {/* Minimalist Hairline Separator */}
            <motion.div 
              initial={{ width: 0 }}
              animate={{ width: 64 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="h-[1px] bg-white/10 my-8"
            />

            {/* Static Premium Tagline */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 1 }}
              className="font-serif text-sm sm:text-base text-bg-cream/80 italic max-w-sm leading-relaxed"
            >
              &ldquo;Savoarea meșteșugului de odinioară, preparată cu tihnă și răbdare.&rdquo;
            </motion.p>

            {/* High-End Clean Loading Progress Line */}
            <div className="mt-12 w-48 sm:w-56 space-y-2">
              <div className="flex justify-between items-center text-[9px] font-mono tracking-widest text-stone-400 uppercase">
                <span>SE PREPARĂ</span>
                <span>{progress}%</span>
              </div>
              
              {/* Progress Line */}
              <div className="h-[1px] w-full bg-white/10 relative overflow-hidden">
                <motion.div
                  className="h-full bg-amber-500/80 rounded-full"
                  style={{ width: `${progress}%` }}
                  transition={{ ease: 'easeOut' }}
                />
              </div>
            </div>

            {/* Heritage details */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.35 }}
              transition={{ delay: 1 }}
              className="text-[8px] font-mono tracking-[0.3em] text-bg-cream/50 uppercase mt-12"
            >
              Fum natural din lemn de fag și cireș
            </motion.p>

          </div>

          {/* Smooth slide out curtains */}
          <motion.div
            className="absolute inset-y-0 left-0 w-1/2 bg-brand-wood origin-left"
            initial={{ scaleX: 1 }}
            animate={isExiting ? { scaleX: 0 } : { scaleX: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          />
          <motion.div
            className="absolute inset-y-0 right-0 w-1/2 bg-brand-wood origin-right"
            initial={{ scaleX: 1 }}
            animate={isExiting ? { scaleX: 0 } : { scaleX: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          />

        </motion.div>
      )}
    </AnimatePresence>
  );
}
