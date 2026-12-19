import { lazy, Suspense, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import BugJourneySection from '../components/landing/BugJourneySection.jsx';
import FaqSection from '../components/landing/FaqSection.jsx';
import FeaturesSection from '../components/landing/FeaturesSection.jsx';
import FinalCtaSection from '../components/landing/FinalCtaSection.jsx';
import HeroSection from '../components/landing/HeroSection.jsx';
import LandingFooter from '../components/landing/LandingFooter.jsx';
import LandingNavbar from '../components/landing/LandingNavbar.jsx';
import ProblemSolutionSection from '../components/landing/ProblemSolutionSection.jsx';
import TechStackSection from '../components/landing/TechStackSection.jsx';
import TrustStrip from '../components/landing/TrustStrip.jsx';
import WhatItDoesSection from '../components/landing/WhatItDoesSection.jsx';
import WhoIsItForSection from '../components/landing/WhoIsItForSection.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { useScrollSpy } from '../hooks/useScrollSpy.js';
import { fetchHealth } from '../services/health.service.js';

const TryItDemoSection = lazy(() => import('../components/landing/TryItDemoSection.jsx'));

const WARMUP_KEY = 'devtrack-api-warmed';
const SECTION_IDS = [
  'why',
  'what-it-does',
  'how-it-works',
  'try-it',
  'features',
  'who-is-it-for',
  'tech',
  'faq',
];

export default function LandingPage() {
  const { isAuthenticated } = useAuth();
  const { scrolled, showTop, progress, activeId } = useScrollSpy(SECTION_IDS);

  const navActiveId =
    activeId === 'who-is-it-for' || activeId === 'tech' ? 'features' : activeId;

  // Silently wake up the Render free-tier backend once per browser session.
  useEffect(() => {
    try {
      if (sessionStorage.getItem(WARMUP_KEY)) return;
      sessionStorage.setItem(WARMUP_KEY, '1');
    } catch {
      // Proceed silently if sessionStorage is unavailable.
    }
    fetchHealth().catch(() => {});
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-slate-50 text-slate-900 dark:bg-zinc-950 dark:text-zinc-100">
      <a
        href="#landing-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-indigo-600 focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <LandingNavbar
        isAuthenticated={isAuthenticated}
        scrolled={scrolled}
        progress={progress}
        activeId={navActiveId}
      />

      <main id="landing-main">
        <HeroSection isAuthenticated={isAuthenticated} />
        <TrustStrip />
        <ProblemSolutionSection />
        <div className="section-divider" aria-hidden="true" />
        <WhatItDoesSection />
        <div className="section-divider" aria-hidden="true" />
        <BugJourneySection />
        <div className="section-divider" aria-hidden="true" />
        <Suspense fallback={<div className="section-pad" aria-hidden="true" />}>
          <TryItDemoSection isAuthenticated={isAuthenticated} />
        </Suspense>
        <div className="section-divider" aria-hidden="true" />
        <FeaturesSection />
        <div className="section-divider" aria-hidden="true" />
        <WhoIsItForSection />
        <div className="section-divider" aria-hidden="true" />
        <TechStackSection />
        <div className="section-divider" aria-hidden="true" />
        <FaqSection />
        <FinalCtaSection isAuthenticated={isAuthenticated} />
      </main>

      <LandingFooter />

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0 })}
          aria-label="Back to top"
          className="fixed right-5 bottom-5 z-30 inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-slate-700 shadow-lg backdrop-blur-md transition-all hover:border-indigo-300 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-200 dark:hover:border-indigo-700 dark:hover:text-indigo-400"
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
