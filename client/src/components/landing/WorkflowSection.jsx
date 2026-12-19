import { useState } from 'react';
import {
  AlertTriangle,
  Archive,
  CheckCircle2,
  CircleDot,
  Clock,
  ShieldAlert,
} from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';

const WORKFLOW_STEPS = [
  {
    id: 'open',
    label: 'Open',
    description: 'Newly logged bugs and tasks ready for triage.',
    icon: CircleDot,
    ringClass: 'border-indigo-500 bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400',
  },
  {
    id: 'in_progress',
    label: 'In Progress',
    description: 'Actively investigated and worked on by the creator.',
    icon: Clock,
    ringClass: 'border-amber-500 bg-amber-50 text-amber-600 dark:bg-amber-950/70 dark:text-amber-400',
  },
  {
    id: 'resolved',
    label: 'Resolved',
    description: 'Fix verified with mandatory resolution note & timestamp.',
    icon: CheckCircle2,
    ringClass: 'border-emerald-500 bg-emerald-50 text-emerald-600 dark:bg-emerald-950/70 dark:text-emerald-400',
  },
  {
    id: 'closed',
    label: 'Closed',
    description: 'Locked from accidental edits (or reopened to In Progress).',
    icon: Archive,
    ringClass: 'border-slate-500 bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-300',
  },
];

const SIMULATIONS = {
  invalidJump: {
    type: 'error',
    title: '409 Conflict',
    message: 'Cannot move issue from open to closed. Allowed next status: in_progress',
  },
  missingNote: {
    type: 'error',
    title: '400 Validation Failed',
    message: 'Resolution note is required',
  },
  validPath: {
    type: 'success',
    title: '200 OK',
    message: 'Open -> In Progress -> Resolved (note saved, resolvedAt timestamp set)',
  },
};

/**
 * Connected workflow stepper plus an interactive front-end rule simulation.
 */
export default function WorkflowSection() {
  const { ref, visible } = useScrollReveal();
  const [activeStep, setActiveStep] = useState(0);
  const [simResult, setSimResult] = useState(null);

  return (
    <section
      id="workflow"
      ref={ref}
      aria-labelledby="workflow-heading"
      className={`reveal-section section-pad scroll-mt-24 bg-slate-100/60 dark:bg-zinc-900/25 ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
            Workflow
          </p>
          <h2
            id="workflow-heading"
            className="mt-2 text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-slate-900 dark:text-zinc-100"
          >
            Enforced status workflow
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base dark:text-zinc-400">
            Issues follow a strict state machine so nothing is closed without a verified fix.
          </p>
        </div>

        {/* Connected horizontal stepper (vertical on mobile) */}
        <div className="relative mt-10 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900">
          <div
            aria-hidden="true"
            className="absolute top-12 right-16 left-16 hidden h-1 rounded-full bg-slate-200 md:block dark:bg-zinc-800"
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-amber-500 to-emerald-500 transition-all duration-300"
              style={{ width: `${((activeStep + 1) / WORKFLOW_STEPS.length) * 100}%` }}
            />
          </div>

          <div className="relative grid gap-6 md:grid-cols-4">
            {WORKFLOW_STEPS.map((step, index) => {
              const Icon = step.icon;
              const isHighlighted = index <= activeStep;
              return (
                <button
                  key={step.id}
                  type="button"
                  onMouseEnter={() => setActiveStep(index)}
                  onFocus={() => setActiveStep(index)}
                  onClick={() => setActiveStep(index)}
                  className={`group flex flex-col items-start rounded-xl p-2 text-left transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 md:items-center md:text-center ${
                    isHighlighted ? 'opacity-100' : 'opacity-75 hover:opacity-100'
                  }`}
                >
                  <div
                    className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 shadow-xs transition-transform group-hover:scale-105 ${step.ringClass}`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="mt-3 text-sm font-semibold text-slate-900 dark:text-zinc-100">
                    {step.label}
                  </span>
                  <span className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                    {step.description}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive mini demo */}
          <div className="mt-8 border-t border-slate-200 pt-6 dark:border-zinc-800">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                    Try the rules
                  </span>
                  <span className="rounded-full border border-slate-200 bg-slate-100 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-400">
                    Simulation
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-600 dark:text-zinc-400">
                  Test how the backend state machine responds to valid and invalid transitions.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveStep(0);
                    setSimResult(SIMULATIONS.invalidJump);
                  }}
                  className="min-h-10 rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 dark:border-red-900/70 dark:bg-red-950/50 dark:text-red-300 dark:hover:bg-red-950"
                >
                  Try Open -&gt; Closed
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveStep(1);
                    setSimResult(SIMULATIONS.missingNote);
                  }}
                  className="min-h-10 rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-xs font-medium text-amber-800 transition-colors hover:bg-amber-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 dark:border-amber-900/70 dark:bg-amber-950/50 dark:text-amber-300 dark:hover:bg-amber-950"
                >
                  Resolve without note
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveStep(2);
                    setSimResult(SIMULATIONS.validPath);
                  }}
                  className="min-h-10 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 dark:border-emerald-900/70 dark:bg-emerald-950/50 dark:text-emerald-300 dark:hover:bg-emerald-950"
                >
                  Do it properly
                </button>
              </div>
            </div>

            <div aria-live="polite" className="mt-4">
              {simResult && (
                <div
                  className={`animate-fade-in-up flex items-start gap-2.5 rounded-xl border px-4 py-3 text-xs sm:text-sm ${
                    simResult.type === 'error'
                      ? 'border-red-200 bg-red-50/90 text-red-800 dark:border-red-900/70 dark:bg-red-950/40 dark:text-red-200'
                      : 'border-emerald-200 bg-emerald-50/90 text-emerald-800 dark:border-emerald-900/70 dark:bg-emerald-950/40 dark:text-emerald-200'
                  }`}
                >
                  {simResult.type === 'error' ? (
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <div>
                    <span className="font-mono font-semibold">{simResult.title}: </span>
                    <span>{simResult.message}</span>
                  </div>
                </div>
              )}
              {!simResult && (
                <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-zinc-400">
                  <ShieldAlert className="h-3.5 w-3.5 text-indigo-500" />
                  <span>Click any simulation button above to see the enforced rule response.</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
