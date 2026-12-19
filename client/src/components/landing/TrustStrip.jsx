import { GitBranch, ShieldCheck, TestTube2, Webhook } from 'lucide-react';
import { useCountUp } from '../../hooks/useCountUp.js';
import { useScrollReveal } from '../../hooks/useScrollReveal.js';

/**
 * Slim strip highlighting 4 verified engineering facts about DevTrack.
 */
export default function TrustStrip() {
  const { ref, visible } = useScrollReveal();
  const endpoints = useCountUp(11, visible, 650);
  const tests = useCountUp(76, visible, 750);
  const stages = useCountUp(4, visible, 550);
  const validation = useCountUp(100, visible, 700);

  const facts = [
    { icon: Webhook, value: `${endpoints}`, label: 'REST API endpoints' },
    { icon: TestTube2, value: `${tests}`, label: 'automated tests' },
    { icon: GitBranch, value: `${stages}-stage`, label: 'enforced workflow' },
    { icon: ShieldCheck, value: `${validation}%`, label: 'server-side validation' },
  ];

  return (
    <section
      ref={ref}
      aria-label="Verified project facts"
      className={`reveal-section border-y border-slate-200/80 bg-white/70 py-5 dark:border-zinc-800/80 dark:bg-zinc-900/40 ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 sm:px-6 lg:grid-cols-4">
        {facts.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex items-center justify-center gap-2.5 text-center sm:justify-start">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/70 dark:text-indigo-400">
                <Icon className="h-4 w-4" />
              </div>
              <div className="text-left">
                <p className="font-mono text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  {item.value}
                </p>
                <p className="text-xs text-slate-600 dark:text-zinc-400">{item.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
