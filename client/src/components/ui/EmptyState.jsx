/**
 * Centered empty-state placeholder with icon, title, description, and optional action.
 * @param {{ icon?: import('react').ComponentType<{ className?: string }>, title: string, description?: string, action?: import('react').ReactNode }} props
 */
export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-14 text-center">
      {Icon && (
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
          <Icon className="h-6 w-6" />
        </div>
      )}
      <h2 className="text-base font-semibold text-slate-900 dark:text-zinc-100">{title}</h2>
      {description && (
        <p className="mt-1.5 max-w-md text-sm text-slate-500 dark:text-zinc-400">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
