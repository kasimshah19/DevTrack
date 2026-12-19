/**
 * Pulse placeholder used while async data is loading.
 * @param {{ className?: string }} props
 */
export default function Skeleton({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-md bg-slate-200 dark:bg-zinc-800 ${className}`}
    />
  );
}
