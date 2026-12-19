import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

function useCountUp(target) {
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion || target === 0) {
      setDisplayValue(target);
      return undefined;
    }

    let frameId;
    const duration = 350;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      setDisplayValue(Math.round(target * progress));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target]);

  return displayValue;
}

/**
 * Clickable KPI stat card with animated count-up, icon, gradient accent, and caption.
 * @param {{ title: string, value: number, caption: string, to: string, icon: import('react').ComponentType<{ className?: string }>, accentClass?: string }} props
 */
export default function StatCard({
  title,
  value = 0,
  caption,
  to,
  icon: Icon,
  accentClass = 'from-indigo-500/15 to-violet-500/5 text-indigo-600 dark:text-indigo-400',
}) {
  const animatedValue = useCountUp(value);

  return (
    <Link
      to={to}
      className="group relative block overflow-hidden rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-zinc-800 dark:bg-zinc-900/90 dark:hover:border-indigo-700"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-medium text-slate-500 dark:text-zinc-400">{title}</span>
        {Icon && (
          <span
            className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${accentClass}`}
          >
            <Icon className="h-4 w-4" />
          </span>
        )}
      </div>

      <p className="mt-3 font-mono text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
        {animatedValue}
      </p>

      {caption && (
        <p className="mt-1.5 text-xs text-slate-500 group-hover:text-slate-700 dark:text-zinc-400 dark:group-hover:text-zinc-300">
          {caption}
        </p>
      )}
    </Link>
  );
}
