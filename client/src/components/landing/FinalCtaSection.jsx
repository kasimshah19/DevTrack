import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Button from '../ui/Button.jsx';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';
import { ROUTES } from '../../utils/constants.js';

/**
 * Closing call-to-action banner with gradient mesh and honest free-tier note.
 * @param {{ isAuthenticated: boolean }} props
 */
export default function FinalCtaSection({ isAuthenticated }) {
  const { ref, visible } = useScrollReveal();

  return (
    <section
      ref={ref}
      aria-labelledby="cta-heading"
      className={`reveal-section section-pad px-4 sm:px-6 ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-indigo-700 to-violet-700 px-6 py-12 text-center text-white shadow-xl sm:px-12 sm:py-14">
        <div
          aria-hidden="true"
          className="landing-glow pointer-events-none absolute -top-16 -left-16 h-52 w-52 rounded-full bg-white/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="landing-glow pointer-events-none absolute -right-16 -bottom-16 h-56 w-56 rounded-full bg-sky-300/20 blur-3xl"
        />

        <div className="relative z-10">
          <h2 id="cta-heading" className="text-[clamp(1.55rem,3vw,2.15rem)] font-semibold tracking-tight">
            Ready to bring order to your bug backlog?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-indigo-100 sm:text-base">
            Create an account in seconds and start tracking bugs and tasks with clarity.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            {isAuthenticated ? (
              <Link to={ROUTES.DASHBOARD}>
                <Button
                  size="lg"
                  className="btn-shine group min-h-11 !bg-white px-6 !text-indigo-700 shadow-sm hover:!bg-indigo-50"
                >
                  Go to dashboard
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Button>
              </Link>
            ) : (
              <>
                <Link to={ROUTES.REGISTER}>
                  <Button
                    size="lg"
                    className="btn-shine group min-h-11 !bg-white px-6 !text-indigo-700 shadow-sm hover:!bg-indigo-50"
                  >
                    Create free account
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Button>
                </Link>
                <Link
                  to={ROUTES.LOGIN}
                  className="inline-flex min-h-11 items-center rounded-lg border border-white/35 px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  Log in
                </Link>
              </>
            )}
          </div>

          <p className="mt-4 text-xs text-indigo-200">
            Free to try. Backend may take up to a minute to wake up on first visit.
          </p>
        </div>
      </div>
    </section>
  );
}
