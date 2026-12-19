import Card from '../ui/Card.jsx';

const SEGMENTS = [
  { key: 'open', label: 'Open', color: '#6366f1', dotClass: 'bg-indigo-500' },
  { key: 'in_progress', label: 'In Progress', color: '#f59e0b', dotClass: 'bg-amber-500' },
  { key: 'resolved', label: 'Resolved', color: '#10b981', dotClass: 'bg-emerald-500' },
  { key: 'closed', label: 'Closed', color: '#64748b', dotClass: 'bg-slate-500' },
];

/**
 * Plain SVG donut chart displaying issue status distribution with accessible legend.
 * @param {{ byStatus: Record<string, number>, total: number }} props
 */
export default function DonutChart({ byStatus = {}, total = 0 }) {
  const size = 148;
  const strokeWidth = 20;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  let cumulativePercent = 0;
  const arcs = SEGMENTS.map((seg) => {
    const count = byStatus[seg.key] || 0;
    const pct = total > 0 ? count / total : 0;
    const length = pct * circumference;
    const offset = -cumulativePercent * circumference;
    cumulativePercent += pct;
    return { ...seg, count, length, offset };
  });

  const summaryText = SEGMENTS.map((s) => `${s.label}: ${byStatus[s.key] || 0}`).join(', ');

  return (
    <Card className="p-5">
      <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
        Status Distribution
      </h3>
      <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
        Breakdown across workflow stages
      </p>

      <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row">
        <div className="relative flex shrink-0 items-center justify-center">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            role="img"
            aria-label={`Status distribution: ${summaryText}`}
            className="-rotate-90"
          >
            <circle
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke="currentColor"
              strokeWidth={strokeWidth}
              className="text-slate-100 dark:text-zinc-800"
            />
            {total > 0 &&
              arcs.map(
                (arc) =>
                  arc.count > 0 && (
                    <circle
                      key={arc.key}
                      cx={size / 2}
                      cy={size / 2}
                      r={radius}
                      fill="none"
                      stroke={arc.color}
                      strokeWidth={strokeWidth}
                      strokeDasharray={`${arc.length} ${circumference - arc.length}`}
                      strokeDashoffset={arc.offset}
                    >
                      <title>{`${arc.label}: ${arc.count}`}</title>
                    </circle>
                  )
              )}
          </svg>
          <div className="absolute text-center">
            <p className="font-mono text-2xl font-semibold text-slate-900 dark:text-zinc-100">
              {total}
            </p>
            <p className="text-[11px] text-slate-500 dark:text-zinc-400">Total</p>
          </div>
        </div>

        <ul className="w-full space-y-2.5 text-xs">
          {arcs.map((arc) => {
            const pct = total > 0 ? Math.round((arc.count / total) * 100) : 0;
            return (
              <li key={arc.key} className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2 text-slate-700 dark:text-zinc-300">
                  <span className={`h-2.5 w-2.5 rounded-full ${arc.dotClass}`} />
                  {arc.label}
                </span>
                <span className="font-mono font-medium text-slate-900 dark:text-zinc-100">
                  {arc.count}{' '}
                  <span className="text-slate-400 dark:text-zinc-500">({pct}%)</span>
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </Card>
  );
}
