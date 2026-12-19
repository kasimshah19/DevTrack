import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from '../ui/Button.jsx';

/**
 * Pagination bar with previous/next controls and total count.
 * @param {{ page: number, totalPages: number, total: number, hasPrevPage: boolean, hasNextPage: boolean, onPageChange: (page: number) => void }} props
 */
export default function Pagination({
  page,
  totalPages,
  total,
  hasPrevPage,
  hasNextPage,
  onPageChange,
}) {
  if (total === 0) return null;

  return (
    <div className="flex flex-col items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-xs text-slate-600 sm:flex-row dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-400">
      <p>
        Page <span className="font-semibold text-slate-900 dark:text-zinc-100">{page}</span> of{' '}
        <span className="font-semibold text-slate-900 dark:text-zinc-100">{totalPages}</span> ({total}{' '}
        {total === 1 ? 'issue' : 'issues'})
      </p>

      <div className="flex items-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          disabled={!hasPrevPage}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          Previous
        </Button>
        <Button
          variant="secondary"
          size="sm"
          disabled={!hasNextPage}
          onClick={() => onPageChange(page + 1)}
        >
          Next
          <ChevronRight className="h-3.5 w-3.5" />
        </Button>
      </div>
    </div>
  );
}
