// Purpose: Reveals a section softly when it enters the viewport.
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useRef } from 'react';

export default function BlurFade({ children, className, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14, filter: 'blur(6px)' }}
      animate={prefersReducedMotion || isInView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : undefined}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {children}
    </motion.div>
  );
}
