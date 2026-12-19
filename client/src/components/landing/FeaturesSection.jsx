import { useEffect, useState } from 'react';
import { BarChart3, Bug, Filter, Flag, GitBranch, Lock, Search } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { useSpotlight } from '../../hooks/useSpotlight.js';

const SEARCH_TERMS = ['login', 'jwt', 'crash'];
const SEARCH_ROWS = [
  { title: 'Fix login timeout on slow networks', tag: 'login' },
  { title: 'Reject tampered JWT signature', tag: 'jwt' },
  { title: 'Guard regex crash on "(" input', tag: 'crash' },
];

const PRIORITY_BARS = [
  { label: 'Critical', pct: '92%', barClass: 'bg-red-500', pillClass: 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300', pulse: true },
  { label: 'High', pct: '72%', barClass: 'bg-amber-500', pillClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300', pulse: false },
  { label: 'Medium', pct: '48%', barClass: 'bg-sky-500', pillClass: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300', pulse: false },
  { label: 'Low', pct: '28%', barClass: 'bg-slate-400', pillClass: 'bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300', pulse: false },
];

const DASHBOARD_BARS = [
  { label: 'Open', value: 6, heightClass: 'h-8', barClass: 'bg-indigo-500' },
  { label: 'In Prog.', value: 4, heightClass: 'h-5', barClass: 'bg-amber-500' },
  { label: 'Resolved', value: 9, heightClass: 'h-12', barClass: 'bg-emerald-500' },
  { label: 'Closed', value: 5, heightClass: 'h-7', barClass: 'bg-slate-400 dark:bg-zinc-500' },
];

/**
 * Asymmetric Bento Grid using CSS grid-template-areas with equal row heights and zero dead space.
 */
export default function FeaturesSection() {
  const { ref, visible } = useScrollReveal();
  const { onMouseMove } = useSpotlight();
  const [termIdx, setTermIdx] = useState(0);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (reducedMotion || !visible) return undefined;
    const timer = window.setInterval(() => {
      setTermIdx((prev) => (prev + 1) % SEARCH_TERMS.length);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [reducedMotion, visible]);

  const activeTerm = SEARCH_TERMS[termIdx];

  return (
    <section
      id="features"
      ref={ref}
      aria-labelledby="features-heading"
      className={`reveal-section section-pad section-tinted scroll-mt-24 ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
            Features
          </p>
          <h2
            id="features-heading"
            className="mt-2 text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-slate-900 dark:text-zinc-100"
          >
            Everything you need to triage and ship
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base dark:text-zinc-400">
            Focused tooling without bloat—built so every action is fast and predictable.
          </p>
        </div>

        <div className="bento-grid mt-10">
          {/* 1. Issue management */}
          <div
            onMouseMove={onMouseMove}
            className="bento-issues spotlight-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_2px_12px_-3px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-800"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
                  <Bug className="h-4 w-4" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
                  Issue management
                </h3>
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
                Create, edit, and delete bugs or tasks with title, description, type, and priority.
              </p>
            </div>
            <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200/90 bg-slate-50/80 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/70">
                <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">Bug</p>
                <p className="mt-1 truncate text-xs font-medium text-slate-900 dark:text-zinc-100">
                  API returns 400 on invalid ObjectId
                </p>
                <div className="mt-2.5 flex gap-1.5">
                  <span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-medium text-red-700 dark:bg-red-950/60 dark:text-red-300">
                    Bug
                  </span>
                  <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                    High
                  </span>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200/90 bg-slate-50/80 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/70">
                <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">Task</p>
                <p className="mt-1 truncate text-xs font-medium text-slate-900 dark:text-zinc-100">
                  Add seed script for demo accounts
                </p>
                <div className="mt-2.5 flex gap-1.5">
                  <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-medium text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
                    Task
                  </span>
                  <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-700 dark:bg-zinc-800 dark:text-zinc-300">
                    Low
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* 2. Priority levels */}
          <div
            onMouseMove={onMouseMove}
            className="bento-priority spotlight-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_2px_12px_-3px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-800"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-950/70 dark:text-amber-400">
                  <Flag className="h-4 w-4" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
                  Priority levels
                </h3>
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
                Sort critical work first across four severity levels.
              </p>
            </div>
            <div className="mt-4 space-y-2 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
              {PRIORITY_BARS.map((bar) => (
                <div key={bar.label} className="flex items-center gap-2.5">
                  <span
                    className={`inline-flex w-16 shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium ${bar.pillClass}`}
                  >
                    {bar.pulse && (
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-red-500" />
                    )}
                    {bar.label}
                  </span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-zinc-800">
                    <div className={`h-full rounded-full ${bar.barClass}`} style={{ width: bar.pct }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Status workflow (shows ALL 4 stages including Closed) */}
          <div
            onMouseMove={onMouseMove}
            className="bento-workflow spotlight-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_2px_12px_-3px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-800"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-50 text-violet-600 dark:bg-violet-950/70 dark:text-violet-400">
                  <GitBranch className="h-4 w-4" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
                  Status workflow
                </h3>
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
                Enforced transitions across all four stages.
              </p>
            </div>
            <div className="mt-4 space-y-2.5 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
              <div className="grid grid-cols-4 gap-1 text-center text-[10px] font-medium">
                <span className="text-indigo-600 dark:text-indigo-400">Open</span>
                <span className="text-amber-600 dark:text-amber-400">In Prog.</span>
                <span className="text-emerald-600 dark:text-emerald-400">Resolved</span>
                <span className="text-slate-600 dark:text-zinc-400">Closed</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-zinc-800">
                <div className="h-full w-full rounded-full bg-gradient-to-r from-indigo-500 via-amber-500 via-60% to-emerald-500" />
              </div>
            </div>
          </div>

          {/* 4. Search and filters */}
          <div
            onMouseMove={onMouseMove}
            className="bento-search spotlight-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_2px_12px_-3px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-800"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-teal-50 text-teal-700 dark:bg-teal-950/70 dark:text-teal-300">
                  <Filter className="h-4 w-4" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
                  Search &amp; filters
                </h3>
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
                Debounced search, multi-filters, and pagination.
              </p>
            </div>
            <div className="mt-4 space-y-2 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
              <div className="flex items-center gap-1.5 rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] text-slate-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
                <Search className="h-3 w-3 text-indigo-500" />
                <span>{activeTerm}</span>
              </div>
              <div className="space-y-1">
                {SEARCH_ROWS.map((row) => {
                  const matched = row.tag === activeTerm;
                  return (
                    <p
                      key={row.tag}
                      className={`truncate rounded px-2 py-0.5 text-[11px] transition-opacity ${
                        matched
                          ? 'bg-indigo-50 font-medium text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300'
                          : 'text-slate-400 opacity-45 dark:text-zinc-500'
                      }`}
                    >
                      {row.title}
                    </p>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 5. Live dashboard (labeled chart with values) */}
          <div
            onMouseMove={onMouseMove}
            className="bento-dashboard spotlight-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_2px_12px_-3px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-800"
          >
            <div>
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
                  <BarChart3 className="h-4 w-4" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
                  Live dashboard
                </h3>
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
                Counts, SVG charts, resolution rate, and recent issues.
              </p>
            </div>
            <div className="mt-4 grid grid-cols-4 items-end gap-2 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 pt-4 text-center dark:border-zinc-800 dark:bg-zinc-950/70">
              {DASHBOARD_BARS.map((bar) => (
                <div key={bar.label} className="flex flex-col items-center gap-1">
                  <span className="font-mono text-[10px] font-semibold text-slate-700 dark:text-zinc-300">
                    {bar.value}
                  </span>
                  <div className={`w-full rounded-t ${bar.heightClass} ${bar.barClass}`} />
                  <span className="text-[10px] text-slate-500 dark:text-zinc-400">{bar.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 6. Secure by default */}
          <div
            onMouseMove={onMouseMove}
            className="bento-security spotlight-card flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_2px_12px_-3px_rgba(15,23,42,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 sm:flex-row sm:items-center md:col-span-2 lg:col-span-6 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-800"
          >
            <div className="max-w-xl">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
                  <Lock className="h-4 w-4" />
                </div>
                <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
                  Secure by default
                </h3>
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
                Protected by JWT bearer authentication, salted bcrypt password hashes, strict Zod
                validation on every payload, and creator-only edit/delete guards.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {['JWT auth', 'bcrypt', 'Zod validation', 'Owner-only edits'].map((chip) => (
                <span
                  key={chip}
                  className="rounded-full border border-indigo-200/80 bg-indigo-50/70 px-3 py-1 font-mono text-xs font-medium text-indigo-700 dark:border-indigo-900/70 dark:bg-indigo-950/60 dark:text-indigo-300"
                >
                  {chip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
