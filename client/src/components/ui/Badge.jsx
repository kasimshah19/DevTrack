const BADGE_VARIANTS = {
  neutral: 'bg-slate-100 text-slate-700 dark:bg-zinc-800 dark:text-zinc-300',
  success: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
  warning: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
  danger: 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300',
  info: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
  open: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300',
  in_progress: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
  'in-progress': 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
  resolved: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
  closed: 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-400',
  low: 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-400',
  medium: 'bg-sky-50 text-sky-700 dark:bg-sky-950/60 dark:text-sky-300',
  high: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
  critical: 'bg-red-50 text-red-700 dark:bg-red-950/60 dark:text-red-300',
};

/**
 * Compact pill badge supporting semantic, status, and priority variants.
 * @param {{ variant?: keyof typeof BADGE_VARIANTS, className?: string, children: import('react').ReactNode }} props
 */
export default function Badge({ variant = 'neutral', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${BADGE_VARIANTS[variant] || BADGE_VARIANTS.neutral} ${className}`}
    >
      {children}
    </span>
  );
}
