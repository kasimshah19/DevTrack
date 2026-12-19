import { GitBranch, ShieldCheck, TestTube2, Webhook } from 'lucide-react';
import { useCountUp } from '../../hooks/useCountUp.js';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';

/**
 * Slim strip highlighting 4 verified facts with vertical separators and gradient icon chips.
 */
export default function TrustStrip() {
  const { ref, visible } = useScrollReveal();
  const endpoints = useCountUp(11, visible, 650);
  const tests = useCountUp(76, visible, 750);
  const stages = useCountUp(4, visible, 550);

  const facts = [
    { icon: Webhook, value: `${endpoints}`, label: 'REST API endpoints' },
    { icon: TestTube2, value: `${tests}`, label: 'automated tests' },
    { icon: GitBranch, value: `${stages}-stage`, label: 'enforced workflow' },
    { icon: ShieldCheck, value: 'JWT + bcrypt', label: 'account security' },
  ];

  return (
    <section
      ref={ref}
      aria-label="Verified project facts"
      className={`reveal-section relative bg-white/80 py-6 dark:bg-zinc-900/45 ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="section-divider absolute top-0 right-0 left-0" aria-hidden="true" />
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-5 px-4 sm:px-6 lg:grid-cols-4 lg:divide-x lg:divide-slate-200/80 dark:lg:divide-zinc-800/80">
        {facts.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              className="flex items-center justify-center gap-3 px-2 lg:justify-center lg:px-6"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-indigo-200/70 bg-gradient-to-br from-indigo-500/15 to-violet-500/15 text-indigo-600 dark:border-indigo-900/70 dark:text-indigo-400">
                <Icon className="h-4.5 w-4.5" />
              </div>
              <div className="text-left">
                <p className="font-mono text-lg font-bold tracking-tight text-slate-900 sm:text-xl dark:text-zinc-100">
                  {item.value}
                </p>
                <p className="text-xs text-slate-600 dark:text-zinc-400">{item.label}</p>
              </div>
            </div>
          );
        })}
      </div>
      <div className="section-divider absolute right-0 bottom-0 left-0" aria-hidden="true" />
    </section>
  );
}
