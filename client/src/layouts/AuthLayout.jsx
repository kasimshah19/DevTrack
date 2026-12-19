import { Link, Outlet } from 'react-router-dom';
import { Bug, GitBranch, ShieldCheck, Zap } from 'lucide-react';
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
      {/* Desktop branded left panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-800 p-12 text-white lg:flex">
        <Link to={ROUTES.DASHBOARD} className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/15 backdrop-blur-xs">
            <Bug className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-semibold tracking-tight">DevTrack</span>
        </Link>

        <div className="max-w-md space-y-8">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Track bugs. Ship faster.</h2>
            <p className="mt-3 text-sm leading-relaxed text-indigo-100">
              A focused issue tracker built for engineering teams who value speed, clarity, and
              clean workflows.
            </p>
          </div>

          <ul className="space-y-5">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.title} className="flex items-start gap-3.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10">
                    <Icon className="h-4 w-4 text-indigo-100" />
                  </div>
                  <div>
                    <p className="text-sm font-medium">{item.title}</p>
                    <p className="mt-0.5 text-xs text-indigo-100/80">{item.description}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>

        <p className="font-mono text-xs text-indigo-200/80">DevTrack · Issue &amp; Bug Tracker</p>
      </div>

      {/* Form panel */}
      <div className="relative flex flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50/30 to-slate-100 px-4 py-12 dark:from-zinc-950 dark:via-indigo-950/15 dark:to-zinc-950">
        <div className="absolute top-4 right-4">
          <ThemeToggle />
        </div>

        <Link to={ROUTES.DASHBOARD} className="mb-6 flex items-center gap-2.5 lg:hidden">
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
      </div>
    </div>
  );
}
