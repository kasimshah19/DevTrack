import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bug, Menu, X } from 'lucide-react';
import Button from '../ui/Button.jsx';
import ThemeToggle from '../ui/ThemeToggle.jsx';
import { ROUTES } from '../../utils/constants.js';

const NAV_LINKS = [
  { id: 'what-it-does', href: '#what-it-does', label: 'What it does' },
  { id: 'who-is-it-for', href: '#who-is-it-for', label: 'Who it is for' },
  { id: 'how-it-works', href: '#how-it-works', label: 'How it works' },
  { id: 'try-it', href: '#try-it', label: 'Try it' },
  { id: 'faq', href: '#faq', label: 'FAQ' },
];

/**
 * Floating pill-style glass navigation bar with scrollspy and scroll progress indicator.
 * @param {{ isAuthenticated: boolean, scrolled: boolean, progress: number, activeId: string }} props
 */
export default function LandingNavbar({ isAuthenticated, scrolled, progress, activeId }) {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
      <div
        className={`mx-auto flex items-center justify-between rounded-full border transition-all duration-200 ${
          scrolled
            ? 'max-w-5xl border-slate-200/90 bg-white/85 px-4 py-2 shadow-lg shadow-slate-950/5 backdrop-blur-md dark:border-zinc-800/90 dark:bg-zinc-900/85 dark:shadow-black/30'
            : 'max-w-6xl border-slate-200/60 bg-white/75 px-5 py-2.5 shadow-sm backdrop-blur-md dark:border-zinc-800/60 dark:bg-zinc-950/75'
        }`}
      >
        <Link
          to={ROUTES.HOME}
          className="flex min-h-10 items-center gap-2 rounded-full pr-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
        >
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-xs">
            <Bug className="h-4 w-4" />
          </div>
          <span className="text-sm font-semibold tracking-tight text-slate-900 sm:text-base dark:text-zinc-100">
            DevTrack
          </span>
        </Link>

        <nav aria-label="Landing navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300'
                    : 'text-slate-600 hover:bg-slate-100/80 hover:text-slate-900 dark:text-zinc-400 dark:hover:bg-zinc-800/70 dark:hover:text-zinc-100'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          {isAuthenticated ? (
            <Link to={ROUTES.DASHBOARD}>
              <Button size="sm" className="btn-shine min-h-9 rounded-full px-4">
                Go to dashboard
              </Button>
            </Link>
          ) : (
            <>
              <Link to={ROUTES.LOGIN}>
                <Button variant="ghost" size="sm" className="min-h-9 rounded-full px-3.5">
                  Log in
                </Button>
              </Link>
              <Link to={ROUTES.REGISTER}>
                <Button
                  size="sm"
                  className="btn-shine min-h-9 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-4 hover:from-indigo-500 hover:to-violet-500"
                >
                  Get started
                </Button>
              </Link>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="landing-mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll progress indicator */}
      <div
        aria-hidden="true"
        className="mx-auto mt-1.5 h-0.5 max-w-4xl overflow-hidden rounded-full bg-transparent"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-sky-500 transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div
        id="landing-mobile-menu"
        className={`mx-auto mt-2 max-w-5xl overflow-hidden rounded-2xl border border-slate-200 bg-white/95 shadow-xl backdrop-blur-md transition-all duration-200 lg:hidden dark:border-zinc-800 dark:bg-zinc-950/95 ${
          menuOpen ? 'max-h-96 p-4 opacity-100' : 'pointer-events-none max-h-0 border-transparent p-0 opacity-0'
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              tabIndex={menuOpen ? 0 : -1}
              onClick={() => setMenuOpen(false)}
              className="flex min-h-11 items-center rounded-xl px-3 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-zinc-300 dark:hover:bg-zinc-900"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="mt-3 flex flex-col gap-2 border-t border-slate-200 pt-3 dark:border-zinc-800">
          {isAuthenticated ? (
            <Link to={ROUTES.DASHBOARD} tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>
              <Button className="w-full rounded-xl" size="md">
                Go to dashboard
              </Button>
            </Link>
          ) : (
            <>
              <Link to={ROUTES.LOGIN} tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>
                <Button variant="secondary" className="w-full rounded-xl" size="md">
                  Log in
                </Button>
              </Link>
              <Link to={ROUTES.REGISTER} tabIndex={menuOpen ? 0 : -1} onClick={() => setMenuOpen(false)}>
                <Button className="w-full rounded-xl" size="md">
                  Get started
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
