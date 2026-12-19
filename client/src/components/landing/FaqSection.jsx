import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';

const FAQS = [
  {
    q: 'What is DevTrack?',
    a: 'DevTrack is a full-stack MERN issue and bug tracking application built for logging, prioritising, filtering, and resolving bugs and tasks with live dashboard analytics.',
  },
  {
    q: 'Who can edit or delete an issue?',
    a: 'All authenticated users can view tracked issues across the workspace, while only the user who created an issue can edit it, delete it, or transition its status.',
  },
  {
    q: 'How does the status workflow work?',
    a: 'Issues follow an enforced state machine: Open -> In Progress -> Resolved -> Closed (or reopened from Resolved to In Progress). Resolving requires a resolution note, and invalid jumps such as Open -> Closed return 409 Conflict.',
  },
  {
    q: 'What is the tech stack?',
    a: 'The frontend uses React 19, Vite 6, Tailwind CSS v4, React Router, and Axios on Vercel. The backend uses Node.js, Express 5, Mongoose 8, Zod, JWT, and bcryptjs on Render with MongoDB Atlas.',
  },
  {
    q: 'Is this production software?',
    a: 'DevTrack is a portfolio and internship assessment project. It runs on free-tier cloud hosting, so the Render backend may take 30-60 seconds to wake up on the first visit after inactivity.',
  },
];

/**
 * Accessible FAQ accordion covering common questions honestly.
 */
export default function FaqSection() {
  const { ref, visible } = useScrollReveal();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      ref={ref}
      aria-labelledby="faq-heading"
      className={`reveal-section section-pad scroll-mt-24 ${visible ? 'reveal-visible' : ''}`}
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <p className="font-mono text-xs font-semibold tracking-widest text-indigo-600 uppercase dark:text-indigo-400">
            FAQ
          </p>
          <h2
            id="faq-heading"
            className="mt-2 text-[clamp(1.6rem,3vw,2.25rem)] font-semibold tracking-[-0.02em] text-slate-900 dark:text-zinc-100"
          >
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-8 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `faq-panel-${idx}`;
            return (
              <div
                key={item.q}
                className="rounded-xl border border-slate-200 bg-white shadow-xs dark:border-zinc-800 dark:bg-zinc-900"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="flex min-h-12 w-full items-center justify-between gap-4 rounded-xl px-5 py-3.5 text-left text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-50/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 sm:text-base dark:text-zinc-100 dark:hover:bg-zinc-800/40"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    aria-hidden="true"
                    className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 dark:text-zinc-400 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  id={panelId}
                  hidden={!isOpen}
                  className="border-t border-slate-100 px-5 pt-3 pb-4 text-sm leading-relaxed text-slate-600 dark:border-zinc-800/80 dark:text-zinc-400"
                >
                  {item.a}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
