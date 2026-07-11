/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ReactNode, HTMLAttributes } from 'react';
import { motion } from 'motion/react';

interface ScrollRevealProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  delay?: number; // in milliseconds
  duration?: number; // in seconds
  direction?: 'up' | 'down' | 'left' | 'right' | 'fade' | 'zoom-in' | 'zoom-out' | 'reveal-3d' | 'blur-fade';
  className?: string;
}

export default function ScrollReveal({
  children,
  delay = 0,
  duration = 0.8,
  direction = 'up',
  className = '',
  ...rest
}: ScrollRevealProps) {
  // Define animation states based on the requested direction
  const getInitialState = () => {
    switch (direction) {
      case 'up':
        return { opacity: 0, y: 45, scale: 1, filter: 'blur(0px)' };
      case 'down':
        return { opacity: 0, y: -45, scale: 1, filter: 'blur(0px)' };
      case 'left':
        return { opacity: 0, x: 45, scale: 1, filter: 'blur(0px)' };
      case 'right':
        return { opacity: 0, x: -45, scale: 1, filter: 'blur(0px)' };
      case 'zoom-in':
        return { opacity: 0, scale: 0.92, y: 0, filter: 'blur(0px)' };
      case 'zoom-out':
        return { opacity: 0, scale: 1.08, y: 0, filter: 'blur(0px)' };
      case 'reveal-3d':
        return { opacity: 0, rotateX: 12, y: 25, scale: 0.97, filter: 'blur(0px)' };
      case 'blur-fade':
        return { opacity: 0, filter: 'blur(10px)', y: 15, scale: 1 };
      case 'fade':
      default:
        return { opacity: 0, y: 0, scale: 1, filter: 'blur(0px)' };
    }
  };

  const getAnimateState = () => {
    return {
      opacity: 1,
      y: 0,
      x: 0,
      scale: 1,
      rotateX: 0,
      filter: 'blur(0px)',
    };
  };

  return (
    <motion.div
      initial={getInitialState()}
      whileInView={getAnimateState()}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: duration,
        delay: delay / 1000,
        type: 'spring',
        damping: 24,
        stiffness: 90,
      }}
      className={`will-change-transform ${className}`}
      style={{ perspective: direction === 'reveal-3d' ? 1200 : undefined }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}
