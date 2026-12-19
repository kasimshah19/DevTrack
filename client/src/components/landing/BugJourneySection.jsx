import { useState } from 'react';
import { Archive, CheckCircle2, CircleDot, Clock } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';

const JOURNEY_STEPS = [
  {
    id: 'reported',
    stepLabel: '1. Reported',
    statusLabel: 'Open',
    description: '"Login button does nothing on mobile" is logged as a High-priority Bug.',
    icon: CircleDot,
    badgeClass: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300',
    counts: { open: 1, inProgress: 0, resolved: 0, closed: 0 },
    note: '',
    timeline: 'Issue created by QA tester',
  },
  {
    id: 'in_progress',
    stepLabel: '2. In progress',
    statusLabel: 'In Progress',
    description: 'Status moves to In Progress while a developer reproduces and fixes it.',
    icon: Clock,
    badgeClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300',
    counts: { open: 0, inProgress: 1, resolved: 0, closed: 0 },
    note: '',
    timeline: 'Status changed: Open -> In Progress',
  },
  {
    id: 'resolved',
    stepLabel: '3. Resolved',
    statusLabel: 'Resolved',
    description: 'A resolution note is required before marking the fix as Resolved.',
    icon: CheckCircle2,
    badgeClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300',
    counts: { open: 0, inProgress: 0, resolved: 1, closed: 0 },
    note: 'Fixed missing click handler',
    timeline: 'Resolved with note & timestamp',
  },
  {
    id: 'closed',
    stepLabel: '4. Closed',
    statusLabel: 'Closed',
    description: 'The issue is verified, closed, and counted in the dashboard metrics.',
    icon: Archive,
    badgeClass: 'bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300',
    counts: { open: 0, inProgress: 0, resolved: 0, closed: 1 },
    note: 'Fixed missing click handler',
    timeline: 'Closed and locked from edits',
  },
];

/**
 * Step-driven storyline showing one sample bug from report to closure.
 */
export default function BugJourneySection() {
  const { ref, visible } = useScrollReveal();
  const [activeIdx, setActiveIdx] = useState(0);
  const current = JOURNEY_STEPS[activeIdx];

  return (
    <section
      id="how-it-works"
      ref={ref}
      aria-labelledby="bug-journey-heading"
      className={`reveal-section section-pad scroll-mt-24 ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
            How It Works
          </p>
          <h2
            id="bug-journey-heading"
            className="mt-2 text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-slate-900 dark:text-zinc-100"
          >
            Follow a bug from start to finish
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base dark:text-zinc-400">
            Select each step to see how one issue moves through DevTrack.
          </p>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-2">
          {/* 4 interactive steps */}
          <div className="space-y-3">
            {JOURNEY_STEPS.map((step, idx) => {
              const Icon = step.icon;
              const isActive = idx === activeIdx;
              return (
                <button
                  key={step.id}
                  type="button"
                  aria-current={isActive ? 'step' : undefined}
                  onClick={() => setActiveIdx(idx)}
                  className={`flex min-h-12 w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ${
                    isActive
                      ? 'border-indigo-300 bg-indigo-50/70 shadow-sm dark:border-indigo-800 dark:bg-indigo-950/35'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      isActive
                        ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                        : 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-400'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                      {step.stepLabel}
                    </p>
                    <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">
                      {step.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Sticky live sample issue visual */}
          <div className="lg:sticky lg:top-24">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-md dark:border-zinc-800 dark:bg-zinc-900">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3 dark:border-zinc-800">
                <span className="font-mono text-xs font-medium text-slate-500 dark:text-zinc-400">
                  Sample issue
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${current.badgeClass}`}
                >
                  {current.statusLabel}
                </span>
              </div>

              <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-zinc-100">
                Login button does nothing on mobile
              </h3>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-700 dark:bg-red-950/60 dark:text-red-300">
                  Type: Bug
                </span>
                <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                  Priority: High
                </span>
              </div>

              {current.note && (
                <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 text-xs text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-200">
                  <span className="font-semibold">Resolution note: </span>
                  {current.note}
                </div>
              )}

              <div className="mt-5 grid grid-cols-4 gap-2 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 text-center dark:border-zinc-800 dark:bg-zinc-950/70">
                <div>
                  <p className="text-[10px] text-slate-500 dark:text-zinc-400">Open</p>
                  <p className="font-mono text-sm font-semibold text-indigo-600 dark:text-indigo-400">
                    {current.counts.open}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 dark:text-zinc-400">In Prog.</p>
                  <p className="font-mono text-sm font-semibold text-amber-600 dark:text-amber-400">
                    {current.counts.inProgress}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 dark:text-zinc-400">Resolved</p>
                  <p className="font-mono text-sm font-semibold text-emerald-600 dark:text-emerald-400">
                    {current.counts.resolved}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-slate-500 dark:text-zinc-400">Closed</p>
                  <p className="font-mono text-sm font-semibold text-slate-700 dark:text-zinc-300">
                    {current.counts.closed}
                  </p>
                </div>
              </div>

              <p className="mt-4 font-mono text-xs text-slate-500 dark:text-zinc-400">
                Timeline: {current.timeline}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
