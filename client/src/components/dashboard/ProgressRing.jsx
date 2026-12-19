/**
 * SVG circular progress ring for displaying percentage metrics such as resolution rate.
 * @param {{ percentage: number, size?: number, strokeWidth?: number, label?: string }} props
 */
export default function ProgressRing({
  percentage = 0,
  size = 56,
  strokeWidth = 5,
  label = 'Resolution rate',
}) {
  const clamped = Math.min(100, Math.max(0, percentage));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (clamped / 100) * circumference;

  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        role="img"
        aria-label={`${label}: ${clamped}%`}
        className="-rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-slate-200 dark:text-zinc-800"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
          className="text-emerald-500 transition-[stroke-dashoffset] duration-300"
        />
      </svg>
      <span className="absolute font-mono text-[11px] font-semibold text-slate-900 dark:text-zinc-100">
        {Math.round(clamped)}%
      </span>
    </div>
  );
}
