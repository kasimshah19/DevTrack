import { useEffect, useRef, useState } from 'react';

/**
 * Reveals an element when it enters or passes the viewport, with a safe fallback
 * so fast scrolling or anchor jumps never leave sections hidden.
 */
export function useScrollReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    return Boolean(reduced || typeof IntersectionObserver === 'undefined');
  });

  useEffect(() => {
    if (visible || !ref.current) return undefined;
    const el = ref.current;

    const checkPosition = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.95) {
        setVisible(true);
        return true;
      }
      return false;
    };

    if (checkPosition()) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting || entry.boundingClientRect.top < 0)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(el);
    window.addEventListener('hashchange', checkPosition);

    // Fallback timer in case anchor jump or headless viewport misses observer callback.
    const fallbackTimer = window.setTimeout(() => {
      checkPosition();
    }, 600);

    return () => {
      observer.disconnect();
      window.removeEventListener('hashchange', checkPosition);
      window.clearTimeout(fallbackTimer);
    };
  }, [visible]);

  return { ref, visible };
}
