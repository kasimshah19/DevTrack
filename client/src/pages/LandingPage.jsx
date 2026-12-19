import { useEffect } from 'react';
import FeaturesSection from '../components/landing/FeaturesSection.jsx';
import FinalCtaSection from '../components/landing/FinalCtaSection.jsx';
import HeroSection from '../components/landing/HeroSection.jsx';
import HowItWorksSection from '../components/landing/HowItWorksSection.jsx';
import LandingFooter from '../components/landing/LandingFooter.jsx';
import LandingNavbar from '../components/landing/LandingNavbar.jsx';
import ProblemSolutionSection from '../components/landing/ProblemSolutionSection.jsx';
import TechStackSection from '../components/landing/TechStackSection.jsx';
import WorkflowSection from '../components/landing/WorkflowSection.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { fetchHealth } from '../services/health.service.js';

const WARMUP_KEY = 'devtrack-api-warmed';

export default function LandingPage() {
  const { isAuthenticated } = useAuth();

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
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-zinc-950 dark:text-zinc-100">
      <a
        href="#landing-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-indigo-600 focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to content
      </a>

      <LandingNavbar isAuthenticated={isAuthenticated} />

      <main id="landing-main">
        <HeroSection isAuthenticated={isAuthenticated} />
        <ProblemSolutionSection />
        <FeaturesSection />
        <WorkflowSection />
        <HowItWorksSection />
        <TechStackSection />
        <FinalCtaSection isAuthenticated={isAuthenticated} />
      </main>

      <LandingFooter />
    </div>
  );
}
