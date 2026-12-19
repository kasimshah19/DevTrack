import { ArrowRight, ShieldAlert } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';

const STEPS = [
  {
    name: 'Open',
    description: 'Newly reported bugs and tasks waiting for triage.',
    badgeClass: 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:border-indigo-900',
  },
  {
    name: 'In Progress',
    description: 'Actively being investigated, reproduced, or fixed.',
    badgeClass: 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-950/60 dark:text-amber-300 dark:border-amber-900',
  },
  {
    name: 'Resolved',
    description: 'Fix verified with a mandatory resolution note and timestamp.',
    badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-950/60 dark:text-emerald-300 dark:border-emerald-900',
  },
  {
    name: 'Closed',
    description: 'Finalized and locked from accidental edits (or reopened to In Progress).',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-200 dark:bg-zinc-800 dark:text-zinc-300 dark:border-zinc-700',
  },
];

/**
 * Visual status workflow stepper illustrating enforced backend transitions.
 */
export default function WorkflowSection() {
  const { ref, visible } = useScrollReveal();

  return (
    <section
      id="workflow"
      ref={ref}
      aria-labelledby="workflow-heading"
      className={`reveal-section scroll-mt-20 py-16 sm:py-20 ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="workflow-heading"
            className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-zinc-100"
          >
            Enforced status workflow
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base dark:text-zinc-400">
            Issues follow a predictable state machine so nothing gets closed without context.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-4">
          {STEPS.map((step, index) => (
            <div key={step.name} className="relative flex flex-col">
              <div
                tabIndex={0}
                className="flex-1 rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-indigo-400 focus-visible:border-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-700"
              >
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${step.badgeClass}`}
                >
                  {step.name}
                </span>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  {step.description}
                </p>
              </div>
              {index < STEPS.length - 1 && (
                <ArrowRight
                  aria-hidden="true"
                  className="mx-auto my-2 h-4 w-4 rotate-90 text-slate-400 md:hidden dark:text-zinc-600"
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600 sm:items-center sm:text-sm dark:border-zinc-800 dark:bg-zinc-900/70 dark:text-zinc-400">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 sm:mt-0 dark:text-indigo-400" />
          <p>
            Resolving an issue requires a resolution note, and invalid jumps such as{' '}
            <span className="font-mono text-slate-900 dark:text-zinc-200">Open -&gt; Closed</span>{' '}
            are rejected with <span className="font-mono">409 Conflict</span>.
          </p>
        </div>
      </div>
    </section>
  );
}
