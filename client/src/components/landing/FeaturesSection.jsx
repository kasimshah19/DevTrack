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

/**
 * Asymmetric Bento Grid showcasing DevTrack's 6 implemented feature areas.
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
      className={`reveal-section section-pad scroll-mt-24 ${visible ? 'reveal-visible' : ''}`}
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

        <div className="mt-10 grid gap-5 md:grid-cols-6">
          {/* 1. Issue management (Large: 4 cols) */}
          <div
            onMouseMove={onMouseMove}
            className="spotlight-card rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 md:col-span-4 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-800"
          >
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
            <div className="mt-4 grid gap-2 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
                <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                  New Issue
                </p>
                <p className="mt-1 truncate text-xs font-medium text-slate-900 dark:text-zinc-100">
                  API returns 400 on invalid ObjectId
                </p>
                <div className="mt-2 flex gap-1.5">
                  <span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-medium text-red-700 dark:bg-red-950/60 dark:text-red-300">
                    Bug
                  </span>
                  <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                    High
                  </span>
                </div>
              </div>
              <div className="rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
                <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">Task</p>
                <p className="mt-1 truncate text-xs font-medium text-slate-900 dark:text-zinc-100">
                  Add seed script for demo accounts
                </p>
                <div className="mt-2 flex gap-1.5">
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

          {/* 2. Priority levels (2 cols) */}
          <div
            onMouseMove={onMouseMove}
            className="spotlight-card rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 md:col-span-2 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-800"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
                <Flag className="h-4 w-4" />
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
                Priority levels
              </h3>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
              Sort critical work first across four severity levels.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-zinc-800 dark:text-zinc-300">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                Low
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-2.5 py-1 text-xs font-medium text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
                <span className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                Medium
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-1 text-xs font-medium text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                High
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-red-50 px-2.5 py-1 text-xs font-medium text-red-700 dark:bg-red-950/60 dark:text-red-300">
                <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
                Critical
              </span>
            </div>
          </div>

          {/* 3. Status workflow (2 cols) */}
          <div
            onMouseMove={onMouseMove}
            className="spotlight-card rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 md:col-span-2 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-800"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
                <GitBranch className="h-4 w-4" />
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
                Status workflow
              </h3>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
              Enforced server-side transitions from Open to Closed.
            </p>
            <div className="mt-4 space-y-2 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
              <div className="flex items-center justify-between text-[11px] font-medium text-slate-600 dark:text-zinc-400">
                <span className="text-indigo-600 dark:text-indigo-400">Open</span>
                <span className="text-amber-600 dark:text-amber-400">In Progress</span>
                <span className="text-emerald-600 dark:text-emerald-400">Resolved</span>
              </div>
              <div className="h-1.5 overflow-hidden rounded-full bg-slate-200 dark:bg-zinc-800">
                <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-indigo-500 via-amber-500 to-emerald-500" />
              </div>
            </div>
          </div>

          {/* 4. Search and filters (2 cols) */}
          <div
            onMouseMove={onMouseMove}
            className="spotlight-card rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 md:col-span-2 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-800"
          >
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
                <Filter className="h-4 w-4" />
              </div>
              <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
                Search &amp; filters
              </h3>
            </div>
            <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
              Debounced search, multi-filters, and URL-persisted pagination.
            </p>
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

          {/* 5. Live dashboard (2 cols) */}
          <div
            onMouseMove={onMouseMove}
            className="spotlight-card rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 md:col-span-2 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-800"
          >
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
            <div className="mt-4 flex items-end gap-2 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 pt-5 dark:border-zinc-800 dark:bg-zinc-950/70">
              <div className="h-6 flex-1 rounded-t bg-indigo-500/80" />
              <div className="h-10 flex-1 rounded-t bg-amber-500/80" />
              <div className="h-12 flex-1 rounded-t bg-emerald-500/80" />
              <div className="h-7 flex-1 rounded-t bg-slate-400/80" />
            </div>
          </div>

          {/* 6. Secure by default (Wide: 6 cols) */}
          <div
            onMouseMove={onMouseMove}
            className="spotlight-card flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 sm:flex-row sm:items-center md:col-span-6 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-800"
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
