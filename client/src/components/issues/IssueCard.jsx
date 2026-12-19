import { Link } from 'react-router-dom';
import { Bug, CheckSquare, Clock } from 'lucide-react';
import StatusBadge from './StatusBadge.jsx';
import PriorityBadge from './PriorityBadge.jsx';
import UserAvatar from './UserAvatar.jsx';
import { PRIORITY_META } from '../../utils/constants.js';
import { formatRelativeTime } from '../../utils/formatDate.js';

/**
 * Clickable issue summary card with priority edge accent, badges, and creator metadata.
 * @param {{ issue: object }} props
 */
export default function IssueCard({ issue }) {
  const TypeIcon = issue.type === 'task' ? CheckSquare : Bug;
  const accentClass = PRIORITY_META[issue.priority]?.accentClass || 'border-l-slate-400';

  return (
    <Link
      to={`/issues/${issue.id}`}
      className={`group block rounded-xl border border-l-4 border-slate-200 bg-white p-4 shadow-xs transition-all duration-150 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:border-zinc-800 dark:bg-zinc-900/90 dark:hover:border-indigo-700 ${accentClass}`}
    >
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${
                issue.type === 'task'
                  ? 'bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-400'
                  : 'bg-red-50 text-red-600 dark:bg-red-950/60 dark:text-red-400'
              }`}
            >
              <TypeIcon className="h-3.5 w-3.5" />
            </span>
            <h3 className="truncate text-sm font-semibold text-slate-900 group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-400">
              {issue.title}
            </h3>
          </div>

          <p className="line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
            {issue.description}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <StatusBadge status={issue.status} />
          <PriorityBadge priority={issue.priority} />
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs text-slate-500 dark:border-zinc-800/80 dark:text-zinc-400">
        <div className="flex items-center gap-2">
          <UserAvatar name={issue.createdBy?.name} size="sm" />
          <span>{issue.createdBy?.name || 'Unknown'}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Clock className="h-3.5 w-3.5" />
          <span>{formatRelativeTime(issue.createdAt)}</span>
        </div>
      </div>
    </Link>
  );
}
