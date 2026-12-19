import { ClipboardList, LineChart, UserPlus } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';

const STEPS = [
  {
    number: '01',
    title: 'Create an account',
    description: 'Register in seconds with validated credentials and a secure JWT session.',
    icon: UserPlus,
  },
  {
    number: '02',
    title: 'Report and prioritise issues',
    description: 'Log bugs or tasks with clear descriptions, types, and priority levels.',
    icon: ClipboardList,
  },
  {
    number: '03',
    title: 'Track progress to resolution',
    description: 'Move issues through the workflow, document fixes, and monitor live metrics.',
    icon: LineChart,
  },
];

/**
 * Three-step onboarding walkthrough section.
 */
export default function HowItWorksSection() {
  const { ref, visible } = useScrollReveal();

  return (
    <section
      id="how-it-works"
      ref={ref}
      aria-labelledby="how-it-works-heading"
      className={`reveal-section scroll-mt-20 border-t border-slate-200/80 bg-white/60 py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/30 ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="how-it-works-heading"
            className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-zinc-100"
          >
            How it works
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base dark:text-zinc-400">
            Start tracking your backlog in three straightforward steps.
          </p>
        </div>

        <div className="relative mt-12 grid gap-8 md:grid-cols-3">
          <div
            aria-hidden="true"
            className="absolute top-6 right-1/6 left-1/6 hidden h-px bg-gradient-to-r from-transparent via-indigo-300 to-transparent md:block dark:via-indigo-800"
          />
          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative flex flex-col items-center text-center">
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-xl border border-indigo-200 bg-white text-indigo-600 shadow-xs dark:border-indigo-900 dark:bg-zinc-900 dark:text-indigo-400">
                  <Icon className="h-5 w-5" />
                </div>
                <span className="mt-4 font-mono text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  Step {step.number}
                </span>
                <h3 className="mt-1 text-base font-semibold text-slate-900 dark:text-zinc-100">
                  {step.title}
                </h3>
                <p className="mt-1.5 max-w-xs text-sm text-slate-600 dark:text-zinc-400">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
