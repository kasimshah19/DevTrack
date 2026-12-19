import { CheckCircle2, Layers, Shield } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';

const TECH_BADGES = [
  'MongoDB',
  'Express',
  'React',
  'Node.js',
  'Tailwind CSS',
  'JWT',
  'Zod',
  'Vitest',
];

const QUALITY_POINTS = [
  {
    title: 'Layered architecture',
    description: 'Routes, controllers, services, and Mongoose models stay cleanly decoupled.',
    icon: Layers,
  },
  {
    title: 'Central error handling',
    description: 'Every validation, auth, and database error normalizes to a single JSON shape.',
    icon: Shield,
  },
  {
    title: 'Automated test suite',
    description: '76 Vitest and Supertest integration tests verify auth, CRUD, workflow, and stats.',
    icon: CheckCircle2,
  },
];

/**
 * Technology stack badges and engineering quality highlights.
 */
export default function TechStackSection() {
  const { ref, visible } = useScrollReveal();

  return (
    <section
      id="tech"
      ref={ref}
      aria-labelledby="tech-heading"
      className={`reveal-section scroll-mt-20 py-16 sm:py-20 ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="tech-heading"
            className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-zinc-100"
          >
            Built with a clean MERN stack
          </h2>
          <p className="mt-3 text-sm text-slate-600 sm:text-base dark:text-zinc-400">
            Modern, maintainable tooling chosen for readability and reliability.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {TECH_BADGES.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 font-mono text-xs font-medium text-slate-700 shadow-xs dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {QUALITY_POINTS.map((point) => {
            const Icon = point.icon;
            return (
              <div
                key={point.title}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                    {point.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">{point.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
