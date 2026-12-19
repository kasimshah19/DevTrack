import { useEffect, useState } from 'react';

/**
 * Tracks scroll progress (0-100), scrolled state, back-to-top visibility, and active section id.
 * @param {string[]} sectionIds
 */
export function useScrollSpy(sectionIds) {
  const [state, setState] = useState({
    scrolled: false,
    showTop: false,
    progress: 0,
    activeId: '',
  });

  useEffect(() => {
    let ticking = false;

    const update = () => {
      ticking = false;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;

      let activeId = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 160 && rect.bottom > 120) {
          activeId = id;
          break;
        }
      }

      setState({
        scrolled: scrollY > 16,
        showTop: scrollY > 520,
        progress,
        activeId,
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [sectionIds]);

  return state;
}
