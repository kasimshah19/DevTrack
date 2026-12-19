import { Check } from 'lucide-react';
import { STATUS_LIST } from '../../utils/constants.js';

/**
 * Visual 4-step workflow timeline highlighting the issue's current status.
 * @param {{ currentStatus: 'open'|'in_progress'|'resolved'|'closed' }} props
 */
export default function StatusStepper({ currentStatus }) {
  const currentIndex = STATUS_LIST.findIndex((step) => step.value === currentStatus);

  return (
    <ol aria-label="Issue workflow progress" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {STATUS_LIST.map((step, index) => {
        const isCompleted = index < currentIndex;
        const isCurrent = index === currentIndex;

        return (
          <li
            key={step.value}
            className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
              isCurrent
                ? 'border-indigo-500 bg-indigo-50 text-indigo-700 dark:border-indigo-400 dark:bg-indigo-950/60 dark:text-indigo-300'
                : isCompleted
                  ? 'border-emerald-200 bg-emerald-50/70 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300'
                  : 'border-slate-200 bg-slate-50/60 text-slate-400 dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-500'
            }`}
          >
            <span
              className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold ${
                isCurrent
                  ? 'bg-indigo-600 text-white'
                  : isCompleted
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-200 text-slate-600 dark:bg-zinc-800 dark:text-zinc-400'
              }`}
            >
              {isCompleted ? <Check className="h-3 w-3" /> : index + 1}
            </span>
            <span className="truncate">{step.label}</span>
          </li>
        );
      })}
    </ol>
  );
}
