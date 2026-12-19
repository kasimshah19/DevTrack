import { BarChart3, ClipboardPlus, Flag, Users } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { useSpotlight } from '../../hooks/useSpotlight.js';

const CAPABILITIES = [
  {
    title: 'Report bugs and tasks',
    description: 'Write a title, describe the problem, and pick a type and priority.',
    icon: ClipboardPlus,
    visual: (
      <div className="mt-4 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
        <p className="truncate text-xs font-medium text-slate-900 dark:text-zinc-100">
          Login button fails on Safari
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
    ),
  },
  {
    title: 'Know what is urgent',
    description: 'Sort work across Low, Medium, High, and Critical priority levels.',
    icon: Flag,
    visual: (
      <div className="mt-4 flex flex-wrap gap-1.5 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
        <span className="rounded-full bg-slate-200/80 px-2 py-0.5 text-[10px] font-medium text-slate-700 dark:bg-zinc-800 dark:text-zinc-300">
          Low
        </span>
        <span className="rounded-full bg-sky-50 px-2 py-0.5 text-[10px] font-medium text-sky-700 dark:bg-sky-950/60 dark:text-sky-300">
          Medium
        </span>
        <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
          High
        </span>
        <span className="rounded-full bg-red-50 px-2 py-0.5 text-[10px] font-medium text-red-700 dark:bg-red-950/60 dark:text-red-300">
          Critical
        </span>
      </div>
    ),
  },
  {
    title: 'See who is working on what',
    description: 'Every issue clearly shows its current status and the person who created it.',
    icon: Users,
    visual: (
      <div className="mt-4 flex items-center justify-between rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 dark:border-zinc-800 dark:bg-zinc-950/70">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-semibold text-indigo-700 dark:bg-indigo-950 dark:text-indigo-300">
            KS
          </span>
          <span className="text-xs font-medium text-slate-800 dark:text-zinc-200">Kasim</span>
        </div>
        <span className="rounded-full bg-amber-50 px-2 py-0.5 text-[10px] font-medium text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
          In Progress
        </span>
      </div>
    ),
  },
  {
    title: 'Watch progress at a glance',
    description: 'Check open counts, charts, and resolution rates on your live dashboard.',
    icon: BarChart3,
    visual: (
      <div className="mt-4 flex items-end gap-2 rounded-xl border border-slate-200/90 bg-slate-50/80 p-3 pt-4 dark:border-zinc-800 dark:bg-zinc-950/70">
        <div className="h-5 flex-1 rounded-t bg-indigo-500/80" />
        <div className="h-8 flex-1 rounded-t bg-amber-500/80" />
        <div className="h-10 flex-1 rounded-t bg-emerald-500/80" />
        <div className="h-6 flex-1 rounded-t bg-slate-400/80" />
      </div>
    ),
  },
];

/**
 * Plain-language overview of the four core capabilities in DevTrack.
 */
export default function WhatItDoesSection() {
  const { ref, visible } = useScrollReveal();
  const { onMouseMove } = useSpotlight();

  return (
    <section
      id="what-it-does"
      ref={ref}
      aria-labelledby="what-it-does-heading"
      className={`reveal-section section-pad scroll-mt-24 ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
            What It Does
          </p>
          <h2
            id="what-it-does-heading"
            className="mt-2 text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-slate-900 dark:text-zinc-100"
          >
            What can you do with DevTrack?
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base dark:text-zinc-400">
            Four everyday actions to keep bugs and tasks organized from start to finish.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CAPABILITIES.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                onMouseMove={onMouseMove}
                className="spotlight-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-indigo-800"
              >
                <div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-zinc-100">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                    {item.description}
                  </p>
                </div>
                {item.visual}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
