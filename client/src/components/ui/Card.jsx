/**
 * Surface container with rounded corners, subtle border, and soft shadow.
 * @param {{ className?: string, children: import('react').ReactNode }} props
 */
export default function Card({ className = '', children }) {
  return (
    <div
      className={`rounded-xl border border-slate-200 bg-white shadow-xs transition-colors duration-150 dark:border-zinc-800 dark:bg-zinc-900/90 ${className}`}
    >
      {children}
    </div>
  );
}
