import { CheckCircle2, ClipboardList, UserPlus } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { useSpotlight } from '../../hooks/useSpotlight.js';

const STEPS = [
  {
    number: '01',
    title: 'Create an account',
    description: 'Register in seconds with Zod-validated credentials and a JWT session.',
    icon: UserPlus,
    previewTitle: 'POST /api/auth/register',
    previewMeta: '201 Created · bcrypt + JWT',
  },
  {
    number: '02',
    title: 'Report and prioritise issues',
    description: 'Log bugs or tasks with clear descriptions, types, and severity levels.',
    icon: ClipboardList,
    previewTitle: 'Fix CORS header on deploy',
    previewMeta: 'Bug · Critical · Open',
  },
  {
    number: '03',
    title: 'Track progress to resolution',
    description: 'Transition through the workflow, document fixes, and monitor live metrics.',
    icon: CheckCircle2,
    previewTitle: 'Resolved with note',
    previewMeta: 'resolvedAt recorded',
  },
];

/**
 * Three-step onboarding walkthrough with illustrative step cards.
 */
export default function HowItWorksSection() {
  const { ref, visible } = useScrollReveal();
  const { onMouseMove } = useSpotlight();

  return (
    <section
      id="how-it-works"
      ref={ref}
      aria-labelledby="how-it-works-heading"
      className={`reveal-section section-pad scroll-mt-24 ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
            How It Works
          </p>
          <h2
            id="how-it-works-heading"
            className="mt-2 text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-slate-900 dark:text-zinc-100"
          >
            From sign-up to resolved in three steps
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base dark:text-zinc-400">
            Start tracking your backlog without complex setup.
          </p>
        </div>

        <div className="relative mt-12 grid gap-6 md:grid-cols-3">
          <div
            aria-hidden="true"
            className="absolute top-10 right-1/6 left-1/6 hidden border-t-2 border-dashed border-indigo-300/80 md:block dark:border-indigo-800/80"
          />

          {STEPS.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.number}
                onMouseMove={onMouseMove}
                className="spotlight-card relative flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="flex items-center justify-between">
                  <div className="relative z-10 flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-200 bg-indigo-50 text-indigo-600 dark:border-indigo-900 dark:bg-indigo-950/70 dark:text-indigo-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="bg-gradient-to-br from-indigo-600 to-violet-500 bg-clip-text font-mono text-3xl font-bold text-transparent opacity-80 dark:from-indigo-400 dark:to-violet-400">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-zinc-100">
                  {step.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 dark:text-zinc-400">
                  {step.description}
                </p>

                <div className="mt-5 rounded-xl border border-slate-200/90 bg-slate-50/80 px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/70">
                  <p className="truncate font-mono text-xs font-medium text-slate-800 dark:text-zinc-200">
                    {step.previewTitle}
                  </p>
                  <p className="mt-0.5 text-[11px] text-indigo-600 dark:text-indigo-400">
                    {step.previewMeta}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
