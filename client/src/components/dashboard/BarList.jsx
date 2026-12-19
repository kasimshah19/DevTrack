import Card from '../ui/Card.jsx';

const PRIORITY_BARS = [
  { key: 'critical', label: 'Critical', barClass: 'bg-red-500', dotClass: 'bg-red-500' },
  { key: 'high', label: 'High', barClass: 'bg-amber-500', dotClass: 'bg-amber-500' },
  { key: 'medium', label: 'Medium', barClass: 'bg-sky-500', dotClass: 'bg-sky-500' },
  { key: 'low', label: 'Low', barClass: 'bg-slate-400', dotClass: 'bg-slate-400' },
];

/**
 * Horizontal bar breakdown of issues by priority and a stacked Bug vs Task split bar.
 * @param {{ byPriority: Record<string, number>, byType: Record<string, number>, total: number }} props
 */
export default function BarList({ byPriority = {}, byType = {}, total = 0 }) {
  const bugCount = byType.bug || 0;
  const taskCount = byType.task || 0;
  const bugPct = total > 0 ? Math.round((bugCount / total) * 100) : 0;
  const taskPct = total > 0 ? 100 - bugPct : 0;

  return (
    <Card className="flex flex-col justify-between p-5">
      <div>
        <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
          Priority &amp; Type Breakdown
        </h3>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
          Issues grouped by urgency and category
        </p>

        <ul aria-label="Issues by priority" className="mt-5 space-y-3">
          {PRIORITY_BARS.map((item) => {
            const count = byPriority[item.key] || 0;
            const pct = total > 0 ? Math.round((count / total) * 100) : 0;
            return (
              <li key={item.key} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="flex items-center gap-2 font-medium text-slate-700 dark:text-zinc-300">
                    <span className={`h-2 w-2 rounded-full ${item.dotClass}`} />
                    {item.label}
                  </span>
                  <span className="font-mono text-slate-900 dark:text-zinc-100">
                    {count} <span className="text-slate-400 dark:text-zinc-500">({pct}%)</span>
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-zinc-800">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${item.barClass}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Type split stacked bar */}
      <div className="mt-6 border-t border-slate-100 pt-4 dark:border-zinc-800">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-slate-700 dark:text-zinc-300">Type Split</span>
          <span className="font-mono text-slate-600 dark:text-zinc-400">
            Bugs {bugCount} · Tasks {taskCount}
          </span>
        </div>
        <div
          role="img"
          aria-label={`Type split: ${bugCount} bugs (${bugPct}%), ${taskCount} tasks (${taskPct}%)`}
          className="mt-2 flex h-2.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-zinc-800"
        >
          {total > 0 && bugCount > 0 && (
            <div
              title={`Bugs: ${bugCount}`}
              className="bg-red-500 transition-all duration-300"
              style={{ width: `${bugPct}%` }}
            />
          )}
          {total > 0 && taskCount > 0 && (
            <div
              title={`Tasks: ${taskCount}`}
              className="bg-sky-500 transition-all duration-300"
              style={{ width: `${taskPct}%` }}
            />
          )}
        </div>
      </div>
    </Card>
  );
}
