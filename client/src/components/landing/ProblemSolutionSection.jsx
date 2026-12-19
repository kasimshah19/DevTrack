import { AlertCircle, ArrowRight, CheckCircle2, FileSpreadsheet, MessageSquare } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { useSpotlight } from '../../hooks/useSpotlight.js';

const AFTER_ROWS = [
  {
    title: 'Fix OAuth redirect on refresh',
    owner: 'KS',
    priority: 'Critical',
    priorityClass: 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300',
    status: 'In Progress',
    statusClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
  },
  {
    title: 'Validate resolutionNote before closing',
    owner: 'AR',
    priority: 'High',
    priorityClass: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
    status: 'Resolved',
    statusClass: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
  },
];

/**
 * Before/After visual comparison of scattered bug notes vs structured DevTrack ownership.
 */
export default function ProblemSolutionSection() {
  const { ref, visible } = useScrollReveal();
  const { onMouseMove } = useSpotlight();

  return (
    <section
      id="why"
      ref={ref}
      aria-labelledby="problem-solution-heading"
      className={`reveal-section section-pad section-tinted scroll-mt-24 ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
            Why DevTrack
          </p>
          <h2
            id="problem-solution-heading"
            className="mt-2 text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-slate-900 dark:text-zinc-100"
          >
            From scattered notes to clear ownership
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base dark:text-zinc-400">
            Replace ad-hoc bug notes with one structured system for status, priority, and resolution.
          </p>
        </div>

        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr]">
          {/* Before card */}
          <div
            onMouseMove={onMouseMove}
            className="spotlight-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
                  <AlertCircle className="h-3.5 w-3.5" />
                  Before
                </span>
                <span className="text-xs text-slate-400 dark:text-zinc-500">Ad-hoc tracking</span>
              </div>

              {/* Messy scattered notes visual */}
              <div
                aria-hidden="true"
                className="relative mt-5 space-y-2.5 rounded-xl border border-dashed border-slate-200 bg-slate-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/70"
              >
                <div className="-rotate-1 rounded-lg border border-amber-200/80 bg-amber-50/80 px-3 py-2 text-xs text-amber-900 shadow-xs dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-200">
                  <MessageSquare className="mr-1.5 inline h-3.5 w-3.5" />
                  &ldquo;bug in login?? happens on refresh&rdquo;
                </div>
                <div className="ml-4 rotate-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 opacity-85 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                  &ldquo;who is fixing this? thought it was closed&rdquo;
                </div>
                <div className="mr-4 -rotate-1 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-[11px] text-slate-500 opacity-75 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                  <FileSpreadsheet className="mr-1.5 inline h-3.5 w-3.5 text-emerald-600" />
                  spreadsheet_v7_final.xlsx
                </div>
              </div>
            </div>

            <ul className="mt-5 space-y-2 text-sm text-slate-600 dark:text-zinc-400">
              <li>Bugs scattered across chats and spreadsheets.</li>
              <li>Unclear ownership and current status.</li>
              <li>No visibility into critical priorities.</li>
            </ul>
          </div>

          {/* Connector */}
          <div className="flex items-center justify-center">
            <div className="flex h-10 w-10 rotate-90 items-center justify-center rounded-full border border-indigo-200 bg-indigo-50 text-indigo-600 shadow-xs lg:rotate-0 dark:border-indigo-900 dark:bg-indigo-950/60 dark:text-indigo-400">
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>

          {/* After card */}
          <div
            onMouseMove={onMouseMove}
            className="spotlight-card flex flex-col justify-between rounded-2xl border border-indigo-200/90 bg-white p-6 shadow-sm ring-1 ring-indigo-500/10 dark:border-indigo-900/70 dark:bg-zinc-900 dark:ring-indigo-500/15"
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  After (DevTrack)
                </span>
                <span className="text-xs text-indigo-600 dark:text-indigo-400">Structured</span>
              </div>

              <div className="mt-5 space-y-2.5 rounded-xl border border-slate-200/90 bg-slate-50/70 p-3.5 dark:border-zinc-800 dark:bg-zinc-950/70">
                {AFTER_ROWS.map((row) => (
                  <div
                    key={row.title}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 dark:border-zinc-800 dark:bg-zinc-900"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
                        {row.owner}
                      </span>
                      <span className="truncate text-xs font-medium text-slate-900 dark:text-zinc-100">
                        {row.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${row.priorityClass}`}>
                        {row.priority}
                      </span>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-medium ${row.statusClass}`}>
                        {row.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <ul className="mt-5 space-y-2 text-sm text-slate-700 dark:text-zinc-300">
              <li>One workspace with clear status and creator ownership.</li>
              <li>Enforced transitions with mandatory resolution notes.</li>
              <li>Live counts and priority sorting out of the box.</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
