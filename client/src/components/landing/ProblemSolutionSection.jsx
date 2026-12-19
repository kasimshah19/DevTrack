import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';

/**
 * Side-by-side comparison of the problem DevTrack solves and its structured solution.
 */
export default function ProblemSolutionSection() {
  const { ref, visible } = useScrollReveal();

  return (
    <section
      ref={ref}
      aria-labelledby="problem-solution-heading"
      className={`reveal-section py-16 sm:py-20 ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="problem-solution-heading"
            className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-zinc-100"
          >
            From scattered threads to clear ownership
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base dark:text-zinc-400">
            Replace ad-hoc bug notes with a single source of truth for every issue and task.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
            <div className="flex items-center gap-2.5 text-amber-600 dark:text-amber-400">
              <AlertCircle className="h-5 w-5" />
              <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
                The problem
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-zinc-400">
              <li>Bugs scattered across chat messages, notes, and spreadsheets.</li>
              <li>Unclear ownership and no record of who is fixing what.</li>
              <li>No visibility into critical priorities or how issues were resolved.</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/40 p-6 shadow-xs dark:border-indigo-900/60 dark:bg-indigo-950/20">
            <div className="flex items-center gap-2.5 text-indigo-600 dark:text-indigo-400">
              <CheckCircle2 className="h-5 w-5" />
              <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
                The DevTrack solution
              </h3>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-700 dark:text-zinc-300">
              <li>One workspace with clear status, priority, and creator ownership.</li>
              <li>Enforced workflow transitions with mandatory resolution notes.</li>
              <li>Live dashboard breakdown by status, priority, type, and 7-day resolution.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
