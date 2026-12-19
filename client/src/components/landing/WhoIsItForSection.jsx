import { BugPlay, Code2, Compass, GraduationCap } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { useSpotlight } from '../../hooks/useSpotlight.js';

const AUDIENCES = [
  {
    role: 'Developers',
    description: 'Log bugs you find while coding and keep track of your fixes.',
    icon: Code2,
  },
  {
    role: 'QA testers',
    description: 'Report issues with clear descriptions, types, and priority levels.',
    icon: BugPlay,
  },
  {
    role: 'Team leads',
    description: 'See what is open, what is critical, and how fast issues get resolved.',
    icon: Compass,
  },
  {
    role: 'Students and small teams',
    description: 'Use a clean, focused tracker without complex enterprise setup.',
    icon: GraduationCap,
  },
];

/**
 * Audience section explaining who DevTrack is built for in plain terms.
 */
export default function WhoIsItForSection() {
  const { ref, visible } = useScrollReveal();
  const { onMouseMove } = useSpotlight();

  return (
    <section
      id="who-is-it-for"
      ref={ref}
      aria-labelledby="who-is-it-for-heading"
      className={`reveal-section section-pad scroll-mt-24 bg-slate-100/60 dark:bg-zinc-900/25 ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
            Who It Is For
          </p>
          <h2
            id="who-is-it-for-heading"
            className="mt-2 text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-slate-900 dark:text-zinc-100"
          >
            Built for people shipping software
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base dark:text-zinc-400">
            Simple enough for solo projects, structured enough for growing teams.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.role}
                onMouseMove={onMouseMove}
                className="spotlight-card rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-800"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 dark:bg-teal-950/60 dark:text-teal-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-zinc-100">
                  {item.role}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
