import { Link, Outlet } from 'react-router-dom';
import { ArrowLeft, Bug, GitBranch, ShieldCheck, Zap } from 'lucide-react';
import ThemeToggle from '../components/ui/ThemeToggle.jsx';
import { ROUTES } from '../utils/constants.js';

const HIGHLIGHTS = [
  {
    icon: Zap,
    title: 'Fast issue triage',
    description: 'Filter bugs by status and priority without leaving your keyboard.',
  },
  {
    icon: GitBranch,
    title: 'Clear workflow states',
    description: 'Move issues cleanly from Open to In Progress, Resolved, and Closed.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure by default',
    description: 'JWT-authenticated workspace with strict server-side validation.',
  },
];

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-2 dark:bg-zinc-950">
      {/* Desktop branded left panel with CSS-only mesh & grid pattern */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-900 p-12 text-white lg:flex">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.18) 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-violet-400/25 blur-3xl"
        />

        <Link
          to={ROUTES.HOME}
          aria-label="DevTrack home"
          className="relative z-10 -ml-1 inline-flex w-fit cursor-pointer items-center gap-2.5 rounded-xl p-1 transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur-xs">
            <Bug className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-semibold tracking-tight">DevTrack</span>
        </Link>

        <div className="relative z-10 max-w-md space-y-8">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Track bugs. Ship faster.</h2>
            <p className="mt-3 text-sm leading-relaxed text-indigo-100">
              A focused issue tracker built for engineering teams who value speed, clarity, and
              clean workflows.
            </p>
          </div>

          <ul className="space-y-3.5">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.title}
                  className="flex items-start gap-3.5 rounded-xl border border-white/15 bg-white/10 p-3.5 backdrop-blur-xs"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15">
                    <Icon className="h-4 w-4 text-indigo-100" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="mt-0.5 text-xs text-indigo-100/85">{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="relative z-10 font-mono text-xs text-indigo-200/80">
          DevTrack · Issue &amp; Bug Tracker
        </p>
      </div>

      {/* Form panel */}
      <div className="relative flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50/30 to-slate-100 px-4 pt-20 pb-12 dark:from-zinc-950 dark:via-indigo-950/15 dark:to-zinc-950">
        <div className="absolute top-4 right-4 left-4 flex items-center justify-between sm:top-5 sm:right-6 sm:left-6">
          <Link
            to={ROUTES.HOME}
            className="inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:text-zinc-300 dark:hover:bg-zinc-800/80 dark:hover:text-zinc-100"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>
          <ThemeToggle />
        </div>

        <Link
          to={ROUTES.HOME}
          aria-label="DevTrack home"
          className="mb-6 flex cursor-pointer items-center gap-2.5 rounded-xl p-1 transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 lg:hidden"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm">
            <Bug className="h-5 w-5" />
          </div>
          <span className="text-xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
            DevTrack
          </span>
        </Link>

        <div className="animate-fade-in-up w-full max-w-md rounded-xl border border-slate-200 bg-white p-7 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
          <Outlet />
        </div>

        <p className="mt-5 text-center text-xs text-slate-500 dark:text-zinc-400">
          Just exploring?{' '}
          <Link
            to={ROUTES.HOME}
            className="font-medium text-indigo-600 hover:underline focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:text-indigo-400"
          >
            See what DevTrack does
          </Link>
        </p>
      </div>
    </div>
  );
}
