// Purpose: Reveals a section softly when it enters the viewport.
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';

export default function BlurFade({ children, className, delay = 0 }) {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();
  const observerAvailable = typeof IntersectionObserver !== 'undefined';
  const isInView = useInView(ref, {
    once: true,
    amount: 0.01,
    margin: '300px 0px 300px 0px',
  });
  const [fallbackVisible, setFallbackVisible] = useState(!observerAvailable);

  useEffect(() => {
    if (prefersReducedMotion || fallbackVisible || isInView || !observerAvailable) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setFallbackVisible(true);
    }, 1500);

    return () => window.clearTimeout(timeoutId);
  }, [fallbackVisible, isInView, observerAvailable, prefersReducedMotion]);

  const shouldReveal = observerAvailable ? isInView || fallbackVisible : true;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14, filter: 'blur(6px)' }}
      animate={
        prefersReducedMotion || !shouldReveal
          ? undefined
          : { opacity: 1, y: 0, filter: 'blur(0px)' }
      }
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
