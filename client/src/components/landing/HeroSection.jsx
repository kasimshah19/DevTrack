import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ClipboardPlus,
  Flag,
  Search,
} from 'lucide-react';
import Button from '../ui/Button.jsx';
import { useCountUp } from '../../hooks/useCountUp.js';
import { ROUTES } from '../../utils/constants.js';

const DONUT_SEGMENTS = [
  { label: 'Open', count: 6, pct: 25, offset: 0, color: '#6366f1', dotClass: 'bg-indigo-500' },
  { label: 'In Progress', count: 4, pct: 16.7, offset: 25, color: '#f59e0b', dotClass: 'bg-amber-500' },
  { label: 'Resolved', count: 9, pct: 37.5, offset: 41.7, color: '#10b981', dotClass: 'bg-emerald-500' },
  { label: 'Closed', count: 5, pct: 20.8, offset: 79.2, color: '#64748b', dotClass: 'bg-slate-500' },
];

const CYCLE_STATES = [
  {
    label: 'Open',
    badgeClass: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300',
    hint: '',
  },
  {
    label: 'In Progress',
    badgeClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/70 dark:text-amber-300',
    hint: '',
  },
  {
    label: 'Resolved',
    badgeClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/70 dark:text-emerald-300',
    hint: 'resolution note added',
  },
];

const STATIC_PREVIEW_ISSUES = [
  {
    title: 'Add regex escaping to issue title search',
    type: 'Bug · High',
    priority: 'High',
    priorityClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
    status: 'Resolved',
    statusClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
  },
  {
    title: 'Document Postman collection endpoints',
    type: 'Task · Medium',
    priority: 'Medium',
    priorityClass: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
    status: 'Closed',
    statusClass: 'bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300',
  },
];

/**
 * Hero section with plain-language definition, 3-step summary, and non-overlapping floating chips.
 * @param {{ isAuthenticated: boolean }} props
 */
export default function HeroSection({ isAuthenticated }) {
  const mockupRef = useRef(null);
  const [mockupInView, setMockupInView] = useState(true);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [cycleIndex, setCycleIndex] = useState(0);

  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const totalCount = useCountUp(24, mockupInView, 700);
  const openCount = useCountUp(6, mockupInView, 700);
  const inProgressCount = useCountUp(4, mockupInView, 700);
  const resolvedCount = useCountUp(9, mockupInView, 700);

  useEffect(() => {
    if (!mockupRef.current || typeof IntersectionObserver === 'undefined') return undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        setMockupInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.1 }
    );
    observer.observe(mockupRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion || !mockupInView) return undefined;
    const timer = window.setInterval(() => {
      setCycleIndex((prev) => (prev + 1) % CYCLE_STATES.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [reducedMotion, mockupInView]);

  const handleMockupMove = (event) => {
    if (
      reducedMotion ||
      typeof window === 'undefined' ||
      window.matchMedia?.('(pointer: coarse)').matches
    ) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: Number((-y * 5).toFixed(2)), ry: Number((x * 5).toFixed(2)) });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0 });
  const liveCycle = CYCLE_STATES[cycleIndex];

  return (
    <section className="relative overflow-hidden pt-4 pb-10 sm:pt-9 sm:pb-14">
      <div aria-hidden="true" className="landing-grid-bg pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="landing-noise pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-44 w-[46rem] -translate-x-1/2 bg-gradient-to-b from-indigo-500/15 via-violet-500/5 to-transparent blur-2xl"
      />
      <div
        aria-hidden="true"
        className="landing-glow pointer-events-none absolute -top-24 left-1/4 h-72 w-72 rounded-full bg-indigo-500/15 blur-3xl dark:bg-indigo-500/20"
      />
      <div
        aria-hidden="true"
        className="landing-glow pointer-events-none absolute top-12 right-1/4 h-64 w-64 rounded-full bg-violet-500/15 blur-3xl dark:bg-violet-500/20"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex min-h-7 items-center gap-2 rounded-full border border-indigo-200/90 bg-indigo-50/90 px-3.5 py-1 text-xs font-medium text-indigo-700 shadow-xs dark:border-indigo-900/80 dark:bg-indigo-950/60 dark:text-indigo-300">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400" />
            What is DevTrack?
          </span>

          <h1 className="mt-3 text-[clamp(2.35rem,5.2vw,4rem)] leading-[1.08] font-bold tracking-[-0.03em] text-slate-900 dark:text-zinc-50">
            Track bugs. Ship{' '}
            <span className="gradient-shimmer bg-gradient-to-r from-indigo-600 via-violet-500 to-teal-500 bg-clip-text text-transparent dark:from-indigo-400 dark:via-violet-400 dark:to-teal-400">
              faster.
            </span>
          </h1>

          <p className="mx-auto mt-3 max-w-2xl text-[clamp(0.98rem,1.55vw,1.1rem)] leading-relaxed text-slate-600 dark:text-zinc-300">
            DevTrack is a bug and task tracker for software teams. Report problems, set priorities,
            assign a status, and follow each issue until it is fixed, all in one place.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
            {isAuthenticated ? (
              <Link to={ROUTES.DASHBOARD}>
                <Button
                  size="lg"
                  className="btn-shine group min-h-11 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 shadow-md shadow-indigo-600/20 hover:from-indigo-500 hover:to-violet-500 active:scale-[0.99]"
                >
                  Open dashboard
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </Link>
            ) : (
              <>
                <Link to={ROUTES.REGISTER}>
                  <Button
                    size="lg"
                    className="btn-shine group min-h-11 rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 shadow-md shadow-indigo-600/20 hover:from-indigo-500 hover:to-violet-500 active:scale-[0.99]"
                  >
                    Get started free
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                </Link>
                <Link to={ROUTES.LOGIN}>
                  <Button
                    variant="secondary"
                    size="lg"
                    className="min-h-11 rounded-xl px-6 transition-all hover:border-indigo-300 hover:shadow-sm dark:hover:border-indigo-700"
                  >
                    Log in
                  </Button>
                </Link>
              </>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5 text-xs text-slate-600 dark:text-zinc-400">
            <span className="font-semibold text-slate-800 dark:text-zinc-200">In 3 steps:</span>
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-white/85 px-2.5 py-1 dark:border-zinc-800 dark:bg-zinc-900/85">
              <ClipboardPlus className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" />
              Report an issue
            </span>
            <ArrowRight aria-hidden="true" className="h-3 w-3 text-slate-400" />
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-white/85 px-2.5 py-1 dark:border-zinc-800 dark:bg-zinc-900/85">
              <Flag className="h-3.5 w-3.5 text-amber-600 dark:text-amber-400" />
              Set priority and status
            </span>
            <ArrowRight aria-hidden="true" className="h-3 w-3 text-slate-400" />
            <span className="inline-flex items-center gap-1 rounded-full border border-slate-200/90 bg-white/85 px-2.5 py-1 dark:border-zinc-800 dark:bg-zinc-900/85">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
              Resolve and close
            </span>
          </div>
        </div>

        {/* Mockup wrapper sized to leave outer gutter for floating chips so nothing overlaps */}
        <div
          ref={mockupRef}
          onMouseMove={handleMockupMove}
          onMouseLeave={resetTilt}
          className="relative mx-auto mt-6 max-w-4xl sm:mt-8 [perspective:1200px]"
        >
          {/* Floating chips positioned OUTSIDE the mockup frame corners */}
          <div
            aria-hidden="true"
            className="float-slow absolute top-10 -left-4 z-20 hidden -translate-x-full items-center gap-1.5 rounded-full border border-red-200 bg-white px-3 py-1.5 text-xs font-medium whitespace-nowrap text-red-700 shadow-lg xl:flex dark:border-red-900/70 dark:bg-zinc-900 dark:text-red-300"
          >
            <span className="h-2 w-2 rounded-full bg-red-500" />
            Critical priority
          </div>
          <div
            aria-hidden="true"
            className="float-slow absolute top-14 -right-4 z-20 hidden translate-x-full items-center gap-1.5 rounded-full border border-emerald-200 bg-white px-3 py-1.5 text-xs font-medium whitespace-nowrap text-emerald-700 shadow-lg [animation-delay:1.4s] xl:flex dark:border-emerald-900/70 dark:bg-zinc-900 dark:text-emerald-300"
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            Resolved with note
          </div>
          <div
            aria-hidden="true"
            className="float-slow absolute -right-4 bottom-10 z-20 hidden translate-x-full items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 font-mono text-[11px] whitespace-nowrap text-slate-600 shadow-lg [animation-delay:2.6s] xl:flex dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            <Search className="h-3 w-3 text-indigo-500" />
            Search: login bug
          </div>

          <div
            style={{
              transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
            }}
            className="relative rounded-2xl bg-gradient-to-b from-indigo-500/40 via-violet-500/25 to-slate-200/70 p-px shadow-[0_24px_60px_-15px_rgba(79,70,229,0.22)] transition-transform duration-200 ease-out dark:to-zinc-800/70 dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)]"
          >
            <div className="relative overflow-hidden rounded-[15px] bg-white/95 backdrop-blur-xs dark:bg-zinc-900/95">
              <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-zinc-800 dark:bg-zinc-950">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                </div>
                <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                  devtrack / dashboard
                </span>
                <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[11px] font-medium text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                  Scope: All
                </span>
              </div>

              <div className="space-y-4 p-4 sm:p-6">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                      Total Issues
                    </p>
                    <p className="mt-1 text-2xl font-semibold text-slate-900 dark:text-zinc-100">
                      {totalCount}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">Open</p>
                    <p className="mt-1 text-2xl font-semibold text-indigo-600 dark:text-indigo-400">
                      {openCount}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                      In Progress
                    </p>
                    <p className="mt-1 text-2xl font-semibold text-amber-600 dark:text-amber-400">
                      {inProgressCount}
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
                    <p className="text-[11px] font-medium text-slate-500 dark:text-zinc-400">
                      Resolved
                    </p>
                    <p className="mt-1 text-2xl font-semibold text-emerald-600 dark:text-emerald-400">
                      {resolvedCount}
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 md:grid-cols-3">
                  <div className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-slate-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/70">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold text-slate-800 dark:text-zinc-200">
                        Status Breakdown
                      </p>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-zinc-400">
                        24 total
                      </span>
                    </div>

                    <div className="my-3 flex items-center gap-4">
                      <svg
                        viewBox="0 0 36 36"
                        className="h-20 w-20 shrink-0 -rotate-90"
                        role="img"
                        aria-label="Illustrative status breakdown donut chart"
                      >
                        <circle
                          cx="18"
                          cy="18"
                          r="15.9155"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3.6"
                          className="text-slate-200 dark:text-zinc-800"
                        />
                        {DONUT_SEGMENTS.map((seg) => (
                          <circle
                            key={seg.label}
                            cx="18"
                            cy="18"
                            r="15.9155"
                            fill="none"
                            stroke={seg.color}
                            strokeWidth="3.6"
                            strokeLinecap="round"
                            strokeDasharray={`${Math.max(0, seg.pct - 1.5)} ${100 - Math.max(0, seg.pct - 1.5)}`}
                            strokeDashoffset={-seg.offset}
                          />
                        ))}
                      </svg>
                      <ul className="grid flex-1 grid-cols-1 gap-1.5 text-[11px] text-slate-600 dark:text-zinc-400">
                        {DONUT_SEGMENTS.map((seg) => (
                          <li key={seg.label} className="flex items-center justify-between gap-2">
                            <span className="flex items-center gap-1.5">
                              <span className={`h-2 w-2 rounded-full ${seg.dotClass}`} />
                              {seg.label}
                            </span>
                            <span className="font-mono font-medium text-slate-800 dark:text-zinc-200">
                              {seg.count}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="text-[11px] text-slate-500 dark:text-zinc-400">
                      58.3% resolved + closed (14 of 24)
                    </p>
                  </div>

                  <div className="space-y-2.5 md:col-span-2">
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-200/80 bg-white px-3.5 py-3 shadow-xs dark:border-indigo-900/60 dark:bg-zinc-950/80">
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-slate-900 dark:text-zinc-100">
                          Fix JWT validation on malformed header
                        </p>
                        <div className="mt-0.5 flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-zinc-400">
                          <span>Bug · Critical</span>
                          {liveCycle.hint && (
                            <span className="font-medium text-emerald-700 dark:text-emerald-400">
                              · {liveCycle.hint}
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-full bg-red-50 px-2 py-0.5 text-[11px] font-medium text-red-700 dark:bg-red-950/60 dark:text-red-300">
                          Critical
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium transition-colors duration-300 ${liveCycle.badgeClass}`}
                        >
                          {liveCycle.label}
                        </span>
                      </div>
                    </div>

                    {STATIC_PREVIEW_ISSUES.map((issue) => (
                      <div
                        key={issue.title}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200/90 bg-white px-3.5 py-2.5 dark:border-zinc-800 dark:bg-zinc-950/60"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium text-slate-900 dark:text-zinc-100">
                            {issue.title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-zinc-400">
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

              {/* Subtle bottom reflection fade */}
              <div
                aria-hidden="true"
                className="pointer-events-none h-4 bg-gradient-to-t from-slate-100/80 to-transparent dark:from-zinc-950/80"
              />
            </div>
          </div>

          <p className="mt-3 text-center text-xs text-slate-500 dark:text-zinc-400">
            Illustrative preview (sample data)
          </p>
        </div>
      </div>
    </section>
  );
}
