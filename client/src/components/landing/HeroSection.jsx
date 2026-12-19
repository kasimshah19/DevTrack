import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { ROUTES } from '../../utils/constants.js';

const PREVIEW_STATS = [
  { label: 'Total Issues', value: '24', accent: 'text-slate-900 dark:text-zinc-100' },
  { label: 'Open', value: '8', accent: 'text-indigo-600 dark:text-indigo-400' },
  { label: 'In Progress', value: '5', accent: 'text-amber-600 dark:text-amber-400' },
  { label: 'Resolved', value: '11', accent: 'text-emerald-600 dark:text-emerald-400' },
];

const PREVIEW_ISSUES = [
  {
    title: 'Fix JWT refresh race on concurrent tabs',
    type: 'Bug',
    priority: 'Critical',
    priorityClass: 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300',
    status: 'In Progress',
    statusClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
  },
  {
    title: 'Add regex escaping to issue title search',
    type: 'Bug',
    priority: 'High',
    priorityClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
    status: 'Resolved',
    statusClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
  },
  {
    title: 'Document Postman collection endpoints',
    type: 'Task',
    priority: 'Medium',
    priorityClass: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
    status: 'Open',
    statusClass: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300',
  },
];

/**
 * Hero section with primary CTAs and an HTML/CSS illustrative product preview.
 * @param {{ isAuthenticated: boolean }} props
 */
export default function HeroSection({ isAuthenticated }) {
  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 pt-14 pb-20 sm:pt-20 sm:pb-24 dark:border-zinc-800/80">
      <div aria-hidden="true" className="landing-grid-bg pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="landing-glow pointer-events-none absolute -top-28 left-1/2 h-80 w-[38rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-500/20 via-violet-500/20 to-sky-500/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3 py-1 text-xs font-medium text-indigo-700 dark:border-indigo-900/70 dark:bg-indigo-950/60 dark:text-indigo-300">
            MERN Issue &amp; Bug Tracker
          </span>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-zinc-50">
            Track bugs. Ship faster.
          </h1>

          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg dark:text-zinc-400">
            A lightweight issue and bug tracking system for software teams to report, prioritise,
            track, and resolve bugs and tasks in one structured workspace.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {isAuthenticated ? (
              <Link to={ROUTES.DASHBOARD}>
                <Button size="lg" className="min-h-11 px-6">
                  Open dashboard
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            ) : (
              <>
                <Link to={ROUTES.REGISTER}>
                  <Button size="lg" className="min-h-11 px-6">
                    Get started free
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
                <Link to={ROUTES.LOGIN}>
                  <Button variant="secondary" size="lg" className="min-h-11 px-6">
                    Log in
                  </Button>
                </Link>
              </>
            )}

            <a
              href="https://github.com/kasimshah19/DevTrack"
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-zinc-100"
            >
              <ExternalLink className="h-4 w-4" />
              View on GitHub
            </a>
          </div>
        </div>

        {/* Product preview mockup */}
        <div className="mx-auto mt-14 max-w-4xl">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-indigo-950/5 transition-transform duration-300 sm:hover:-translate-y-0.5 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-black/40">
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-500">
                devtrack / dashboard
              </span>
              <span className="text-[11px] font-medium text-indigo-600 dark:text-indigo-400">
                All issues
              </span>
            </div>

            <div className="space-y-5 p-4 sm:p-6">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {PREVIEW_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-slate-200/90 bg-slate-50/70 p-3 dark:border-zinc-800 dark:bg-zinc-950/60"
                  >
                    <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                      {stat.label}
                    </p>
                    <p className={`mt-1 text-xl font-semibold ${stat.accent}`}>{stat.value}</p>
                  </div>
                ))}
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="hidden flex-col justify-between rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5 sm:flex dark:border-zinc-800 dark:bg-zinc-950/60">
                  <p className="text-xs font-medium text-slate-700 dark:text-zinc-300">
                    Status Mix
                  </p>
                  <div className="my-3 flex items-center gap-4">
                    <svg viewBox="0 0 36 36" className="h-14 w-14 shrink-0 -rotate-90" aria-hidden="true">
                      <circle
                        cx="18"
                        cy="18"
                        r="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="4"
                        className="text-slate-200 dark:text-zinc-800"
                      />
                      <circle
                        cx="18"
                        cy="18"
                        r="14"
                        fill="none"
                        stroke="#6366f1"
                        strokeWidth="4"
                        strokeDasharray="34 88"
                      />
                      <circle
                        cx="18"
                        cy="18"
                        r="14"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="4"
                        strokeDasharray="40 88"
                        strokeDashoffset="-34"
                      />
                    </svg>
                    <div className="space-y-1 text-[11px] text-slate-600 dark:text-zinc-400">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-indigo-500" />
                        Open (33%)
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        Resolved (46%)
                      </div>
                    </div>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-500">
                    45.8% resolution rate
                  </p>
                </div>

                <div className="space-y-2 md:col-span-2">
                  {PREVIEW_ISSUES.map((issue) => (
                    <div
                      key={issue.title}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/60"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-medium text-slate-900 dark:text-zinc-100">
                          {issue.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500 dark:text-zinc-500">
                          {issue.type}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${issue.priorityClass}`}
                        >
                          {issue.priority}
                        </span>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${issue.statusClass}`}
                        >
                          {issue.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          <p className="mt-3 text-center text-xs text-slate-500 dark:text-zinc-500">
            Illustrative preview
          </p>
        </div>
      </div>
    </section>
  );
}
