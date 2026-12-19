/**
 * Segmented control for toggling dashboard scope between all issues and user's own issues.
 * @param {{ value: 'all'|'mine', onChange: (scope: 'all'|'mine') => void }} props
 */
export default function ScopeToggle({ value, onChange }) {
  const options = [
    { value: 'all', label: 'All issues' },
    { value: 'mine', label: 'My issues' },
  ];

  return (
    <div
      role="group"
      aria-label="Dashboard scope"
      className="inline-flex rounded-lg border border-slate-200 bg-slate-100 p-0.5 dark:border-zinc-800 dark:bg-zinc-900"
    >
      {options.map((opt) => {
        const active = value === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            className={`rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 ${
              active
                ? 'bg-white text-slate-900 shadow-xs dark:bg-zinc-800 dark:text-zinc-100'
                : 'text-slate-600 hover:text-slate-900 dark:text-zinc-400 dark:hover:text-zinc-100'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
