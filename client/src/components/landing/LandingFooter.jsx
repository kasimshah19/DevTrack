import { Link } from 'react-router-dom';
import { Bug } from 'lucide-react';
import { ROUTES } from '../../utils/constants.js';

/**
 * Footer for the public landing page.
 */
export default function LandingFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-white py-10 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <Link to={ROUTES.HOME} className="inline-flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
                <Bug className="h-4 w-4" />
              </div>
              <span className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                DevTrack
              </span>
            </Link>
            <p className="mt-2 max-w-sm text-xs text-slate-500 dark:text-zinc-400">
              Developer Issue &amp; Bug Tracking System with structured workflows and live metrics.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5 text-sm">
            <a
              href="#features"
              className="text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              Features
            </a>
            <a
              href="#workflow"
              className="text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              Workflow
            </a>
            <a
              href="https://github.com/kasimshah19/DevTrack"
              target="_blank"
              rel="noreferrer"
              className="text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              GitHub
            </a>
            <Link
              to={ROUTES.LOGIN}
              className="text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              Login
            </Link>
            <Link
              to={ROUTES.REGISTER}
              className="text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
            >
              Register
            </Link>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800 dark:text-zinc-500">
          <p>Built by FAKIR MOHAMMAD KASIM SALIM SHAH as a full-stack MERN project.</p>
          <p>&copy; {currentYear} DevTrack. MIT License.</p>
        </div>
      </div>
    </footer>
  );
}
