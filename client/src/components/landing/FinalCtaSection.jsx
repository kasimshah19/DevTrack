import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { ROUTES } from '../../utils/constants.js';

/**
 * Closing call-to-action banner.
 * @param {{ isAuthenticated: boolean }} props
 */
export default function FinalCtaSection({ isAuthenticated }) {
  const { ref, visible } = useScrollReveal();

  return (
    <section
      ref={ref}
      aria-labelledby="cta-heading"
      className={`reveal-section px-4 py-16 sm:px-6 sm:py-20 ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 px-6 py-12 text-center text-white shadow-lg sm:px-12 sm:py-14">
        <h2 id="cta-heading" className="text-2xl font-semibold tracking-tight sm:text-3xl">
          Ready to bring order to your bug backlog?
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-indigo-100 sm:text-base">
          Create a workspace account in seconds and start tracking bugs and tasks with clarity.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          {isAuthenticated ? (
            <Link to={ROUTES.DASHBOARD}>
              <Button
                size="lg"
                className="min-h-11 bg-white px-6 text-indigo-700 hover:bg-indigo-50 dark:bg-white dark:text-indigo-700 dark:hover:bg-indigo-50"
              >
                Go to dashboard
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          ) : (
            <>
              <Link to={ROUTES.REGISTER}>
                <Button
                  size="lg"
                  className="min-h-11 bg-white px-6 text-indigo-700 hover:bg-indigo-50 dark:bg-white dark:text-indigo-700 dark:hover:bg-indigo-50"
                >
                  Create free account
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link
                to={ROUTES.LOGIN}
                className="inline-flex min-h-11 items-center rounded-lg border border-white/30 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Log in
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
