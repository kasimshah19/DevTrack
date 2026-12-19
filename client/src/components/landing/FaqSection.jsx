import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';

const FAQS = [
  {
    q: 'What is DevTrack and what is it used for?',
    a: 'DevTrack is a web app for reporting bugs and tasks, setting priorities, tracking status from Open to Closed, and viewing live team progress.',
  },
  {
    q: 'Who can edit or delete an issue?',
    a: 'Anyone logged in can view all issues, while only the person who created an issue can edit, delete, or change its status.',
  },
  {
    q: 'How does the status workflow work?',
    a: 'Issues move in order: Open -> In Progress -> Resolved -> Closed. Resolving requires a note, and invalid jumps like Open -> Closed are blocked.',
  },
  {
    q: 'What is the tech stack?',
    a: 'DevTrack uses React, Vite, and Tailwind CSS on the frontend, with Node.js, Express, MongoDB, JWT, and Zod on the backend.',
  },
  {
    q: 'Is this production software?',
    a: 'It is a portfolio and assessment project on free-tier hosting, so the backend may take 30-60 seconds to wake up on your first visit.',
  },
];

/**
 * Accessible FAQ accordion with smooth grid-row height animation.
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
                <div id={panelId} data-open={isOpen} className="faq-panel">
                  <div className="faq-panel-inner">
                    <p className="border-t border-slate-100 px-5 pt-3 pb-4 text-sm leading-relaxed text-slate-600 dark:border-zinc-800/80 dark:text-zinc-400">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
