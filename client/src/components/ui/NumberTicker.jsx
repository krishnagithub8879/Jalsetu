// Purpose: Counts a visible number up once while respecting reduced-motion preferences.
import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

function formatNumber(value, decimalPlaces) {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimalPlaces,
    maximumFractionDigits: decimalPlaces,
  }).format(value);
}

export default function NumberTicker({
  value,
  decimalPlaces = 0,
  prefix = '',
  suffix = '',
  duration = 1.1,
  className,
}) {
  const containerRef = useRef(null);
  const hasStartedRef = useRef(false);
  const isInView = useInView(containerRef, { once: true, margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (!isInView || hasStartedRef.current) return undefined;

    hasStartedRef.current = true;
    if (prefersReducedMotion) {
      setDisplayValue(value);
      return undefined;
    }

    const startTime = performance.now();
    const startValue = 0;
    let animationFrame;

    const tick = (now) => {
      const progress = Math.min(1, (now - startTime) / (duration * 1000));
      const easedProgress = 1 - (1 - progress) ** 3;
      setDisplayValue(startValue + (value - startValue) * easedProgress);

      if (progress < 1) {
        animationFrame = requestAnimationFrame(tick);
      }
    };

    animationFrame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrame);
  }, [duration, isInView, prefersReducedMotion, value]);

  return (
    <span ref={containerRef} className={className}>
      {prefix}
      {formatNumber(displayValue, decimalPlaces)}
      {suffix}
    </span>
  );
}
