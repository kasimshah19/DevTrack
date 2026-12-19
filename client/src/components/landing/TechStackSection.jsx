import { CheckCircle2, Layers, Shield, Terminal } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { useSpotlight } from '../../hooks/useSpotlight.js';

const TECH_GROUPS = [
  { group: 'Frontend', items: ['React 19', 'Vite 6', 'Tailwind CSS v4', 'React Router', 'Axios'] },
  { group: 'Backend', items: ['Node.js', 'Express 5', 'JWT', 'bcryptjs', 'Helmet'] },
  { group: 'Database', items: ['MongoDB Atlas', 'Mongoose 8', '$facet Aggregation'] },
  { group: 'Quality', items: ['Zod', 'Vitest', 'Supertest', 'ESLint'] },
];

/**
 * Grouped technology stack and engineering quality cards (no duplicate marquee).
 */
export default function TechStackSection() {
  const { ref, visible } = useScrollReveal();
  const { onMouseMove } = useSpotlight();

  return (
    <section
      id="tech"
      ref={ref}
      aria-labelledby="tech-heading"
      className={`reveal-section section-pad section-tinted scroll-mt-24 ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
            Architecture &amp; Stack
          </p>
          <h2
            id="tech-heading"
            className="mt-2 text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-slate-900 dark:text-zinc-100"
          >
            Built with a clean MERN stack
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 sm:text-base dark:text-zinc-400">
            Engineered with clear boundaries, normalized errors, and automated API tests.
          </p>
        </div>

        {/* Grouped stack rows */}
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_GROUPS.map((grp) => (
            <div
              key={grp.group}
              className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-zinc-800 dark:bg-zinc-900"
            >
              <p className="font-mono text-[11px] font-semibold tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                {grp.group}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {grp.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 text-xs text-slate-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Engineering quality cards */}
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {/* 1. Layered architecture (single non-wrapping row) */}
          <div
            onMouseMove={onMouseMove}
            className="spotlight-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div>
              <div className="flex items-center gap-2">
                <Layers className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  Layered architecture
                </h3>
              </div>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-zinc-400">
                HTTP parsing stays in controllers; business rules live in services.
              </p>
            </div>
            <div className="mt-4 flex flex-nowrap items-center justify-between gap-1 overflow-x-auto rounded-xl border border-slate-200/90 bg-slate-50/80 px-2.5 py-2 font-mono text-[10px] whitespace-nowrap text-slate-700 sm:text-[10.5px] dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300">
              <span className="shrink-0 rounded bg-white px-1.5 py-0.5 shadow-2xs dark:bg-zinc-900">
                routes
              </span>
              <span className="shrink-0 text-slate-400">-&gt;</span>
              <span className="shrink-0 rounded bg-white px-1.5 py-0.5 shadow-2xs dark:bg-zinc-900">
                controllers
              </span>
              <span className="shrink-0 text-slate-400">-&gt;</span>
              <span className="shrink-0 rounded bg-indigo-50 px-1.5 py-0.5 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300">
                services
              </span>
              <span className="shrink-0 text-slate-400">-&gt;</span>
              <span className="shrink-0 rounded bg-white px-1.5 py-0.5 shadow-2xs dark:bg-zinc-900">
                models
              </span>
            </div>
          </div>

          {/* 2. Central error handling */}
          <div
            onMouseMove={onMouseMove}
            className="spotlight-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  Central error handling
                </h3>
              </div>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-zinc-400">
                Every Zod, Mongoose, and JWT failure normalizes to one JSON contract.
              </p>
            </div>
            <pre className="mt-4 overflow-x-auto rounded-xl border border-slate-200/90 bg-slate-900 p-3 font-mono text-[11px] leading-relaxed text-slate-200 dark:border-zinc-800 dark:bg-zinc-950">
              {`{ "success": false,\n  "message": "Validation failed",\n  "errors": [{ "field": "title" }] }`}
            </pre>
          </div>

          {/* 3. Automated tests */}
          <div
            onMouseMove={onMouseMove}
            className="spotlight-card flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900"
          >
            <div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  76 automated tests
                </h3>
              </div>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-zinc-400">
                Isolated Vitest + Supertest suite on mongodb-memory-server.
              </p>
            </div>
            <div className="mt-4 rounded-xl border border-slate-200/90 bg-slate-900 p-3 font-mono text-[11px] text-slate-200 dark:border-zinc-800 dark:bg-zinc-950">
              <div className="flex items-center gap-1.5 text-slate-400">
                <Terminal className="h-3 w-3" />
                <span>npm test --prefix server</span>
              </div>
              <p className="mt-1.5 text-emerald-400">Test Files  6 passed (6)</p>
              <p className="text-emerald-400">Tests       76 passed (76)</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
