import { useCallback } from 'react';

/**
 * Sets CSS --mx and --my variables on mouse move for card radial spotlight effects.
 * Disabled automatically on coarse pointers (touch) and reduced-motion environments.
 */
export function useSpotlight() {
  const onMouseMove = useCallback((event) => {
    if (typeof window === 'undefined') return;
    if (
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ||
      window.matchMedia?.('(pointer: coarse)').matches
    ) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty('--mx', `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty('--my', `${event.clientY - rect.top}px`);
  }, []);

  return { onMouseMove };
}
