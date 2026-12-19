import { useEffect, useState } from 'react';

/**
 * Animates a number from 0 to target once when active, respecting prefers-reduced-motion.
 * @param {number} target
 * @param {boolean} active
 * @param {number} durationMs
 */
export function useCountUp(target, active = true, durationMs = 750) {
  const reduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const [value, setValue] = useState(() => (reduced ? target : 0));

  useEffect(() => {
    if (!active) return undefined;
    if (reduced) {
      setValue(target);
      return undefined;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, active, durationMs, reduced]);

  return value;
}
