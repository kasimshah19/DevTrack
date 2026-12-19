import {
  BarChart3,
  Bug,
  Filter,
  Flag,
  GitBranch,
  ShieldCheck,
} from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';

const FEATURES = [
  {
    title: 'Issue management',
    description: 'Create, edit, and delete bugs or tasks with title, description, type, and priority.',
    icon: Bug,
  },
  {
    title: 'Status workflow',
    description: 'Open -> In Progress -> Resolved -> Closed with server-enforced transition rules.',
    icon: GitBranch,
  },
  {
    title: 'Priority levels',
    description: 'Classify work across Low, Medium, High, and Critical with priority-first sorting.',
    icon: Flag,
  },
  {
    title: 'Search and filters',
    description: 'Debounced title search, status/priority/type filters, mine toggle, and pagination.',
    icon: Filter,
  },
  {
    title: 'Live dashboard',
    description: 'Real-time counts, SVG charts, resolution rate ring, and 5 newest recent issues.',
    icon: BarChart3,
  },
  {
    title: 'Secure by default',
    description: 'JWT auth, bcrypt password hashing, strict Zod validation, and owner-only edits.',
    icon: ShieldCheck,
  },
];

/**
 * Six-card grid highlighting implemented DevTrack capabilities.
 */
export default function FeaturesSection() {
  const { ref, visible } = useScrollReveal();

  return (
    <section
      id="features"
      ref={ref}
      aria-labelledby="features-heading"
      className={`reveal-section scroll-mt-20 border-t border-slate-200/80 bg-white/60 py-16 sm:py-20 dark:border-zinc-800/80 dark:bg-zinc-900/30 ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="features-heading"
            className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-zinc-100"
          >
            Everything you need to triage and ship
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base dark:text-zinc-400">
            Focused tooling without bloat—built so every action is fast and predictable.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-colors hover:border-indigo-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-800"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-zinc-100">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
