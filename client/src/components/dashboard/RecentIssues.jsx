import { Link } from 'react-router-dom';
import { ArrowRight, Bug, CheckSquare, Clock } from 'lucide-react';
import Card from '../ui/Card.jsx';
import PriorityBadge from '../issues/PriorityBadge.jsx';
import StatusBadge from '../issues/StatusBadge.jsx';
import UserAvatar from '../issues/UserAvatar.jsx';
import { ROUTES } from '../../utils/constants.js';
import { formatRelativeTime } from '../../utils/formatDate.js';

/**
 * Displays the 5 most recently created issues with quick links to their detail pages.
 * @param {{ issues: Array<object> }} props
 */
export default function RecentIssues({ issues = [] }) {
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3.5 dark:border-zinc-800">
        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
            Recent Issues
          </h3>
          <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
            Latest 5 reported bugs and tasks
          </p>
        </div>

        <Link
          to={ROUTES.ISSUES}
          className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:underline dark:text-indigo-400"
        >
          View all
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      {issues.length === 0 ? (
        <p className="py-8 text-center text-xs text-slate-500 dark:text-zinc-400">
          No recent issues to display.
        </p>
      ) : (
        <ul className="divide-y divide-slate-100 dark:divide-zinc-800">
          {issues.map((issue) => {
            const TypeIcon = issue.type === 'task' ? CheckSquare : Bug;
            return (
              <li key={issue.id}>
                <Link
                  to={`/issues/${issue.id}`}
                  className="flex flex-col justify-between gap-2 py-3 transition-colors hover:bg-slate-50/70 sm:flex-row sm:items-center dark:hover:bg-zinc-800/40"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${
                        issue.type === 'task'
                          ? 'bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-400'
                          : 'bg-red-50 text-red-600 dark:bg-red-950/60 dark:text-red-400'
                      }`}
                    >
                      <TypeIcon className="h-3.5 w-3.5" />
                    </span>
                    <span className="truncate text-sm font-medium text-slate-900 dark:text-zinc-100">
                      {issue.title}
                    </span>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <StatusBadge status={issue.status} />
                    <PriorityBadge priority={issue.priority} />
                    <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-zinc-400">
                      <UserAvatar name={issue.createdBy?.name} size="sm" />
                      <span className="hidden md:inline">{issue.createdBy?.name}</span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs text-slate-400 dark:text-zinc-500">
                      <Clock className="h-3 w-3" />
                      {formatRelativeTime(issue.createdAt)}
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </Card>
  );
}
