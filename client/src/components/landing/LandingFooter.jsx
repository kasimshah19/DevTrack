import { Link } from 'react-router-dom';
import { Bug } from 'lucide-react';
import { ROUTES } from '../../utils/constants.js';

/**
 * Footer with grouped navigation columns and decorative oversized wordmark.
 */
export default function LandingFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-transparent bg-white pt-12 pb-8 dark:bg-zinc-950">
      <div
        aria-hidden="true"
        className="absolute top-0 right-0 left-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to={ROUTES.HOME} className="inline-flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-violet-600 text-white">
                <Bug className="h-4 w-4" />
              </div>
              <span className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                DevTrack
              </span>
            </Link>
            <p className="mt-2.5 max-w-xs text-xs leading-relaxed text-slate-500 dark:text-zinc-400">
              Developer Issue &amp; Bug Tracking System with enforced workflows and live analytics.
            </p>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-slate-900 uppercase dark:text-zinc-200">
              Product
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="#what-it-does"
                  className="text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  What it does
                </a>
              </li>
              <li>
                <a
                  href="#how-it-works"
                  className="text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  How it works
                </a>
              </li>
              <li>
                <a
                  href="#try-it"
                  className="text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  Try it
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-slate-900 uppercase dark:text-zinc-200">
              Project
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="https://github.com/kasimshah19/DevTrack"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  GitHub Repository
                </a>
              </li>
              <li>
                <a
                  href="https://devtrack-fryx.onrender.com/api/health"
                  target="_blank"
                  rel="noreferrer"
                  className="text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  Live API Health
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-slate-900 uppercase dark:text-zinc-200">
              Account
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link
                  to={ROUTES.LOGIN}
                  className="text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  Login
                </Link>
              </li>
              <li>
                <Link
                  to={ROUTES.REGISTER}
                  className="text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                >
                  Register
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800 dark:text-zinc-400">
          <p>Built by FAKIR MOHAMMAD KASIM SALIM SHAH as a full-stack MERN project.</p>
          <p>&copy; {currentYear} DevTrack. MIT License.</p>
        </div>

        <p
          aria-hidden="true"
          className="mt-6 text-center text-[clamp(3.25rem,13vw,9rem)] leading-none font-bold tracking-tighter text-slate-900/[0.04] select-none dark:text-white/[0.04]"
        >
          DevTrack
        </p>
      </div>
    </footer>
  );
}
