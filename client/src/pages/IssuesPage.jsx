import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AlertTriangle, CirclePlus, Inbox, SearchX } from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import Skeleton from '../components/ui/Skeleton.jsx';
import IssueCard from '../components/issues/IssueCard.jsx';
import IssueFilters from '../components/issues/IssueFilters.jsx';
import Pagination from '../components/issues/Pagination.jsx';
import { useDebounce } from '../hooks/useDebounce.js';
import { useIssues } from '../hooks/useIssues.js';
import { ROUTES } from '../utils/constants.js';

export default function IssuesPage() {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlSearch = searchParams.get('search') || '';
  const status = searchParams.get('status') || '';
  const priority = searchParams.get('priority') || '';
  const type = searchParams.get('type') || '';
  const sort = searchParams.get('sort') || 'newest';
  const mine = searchParams.get('mine') === 'true';
  const page = Math.max(1, Number(searchParams.get('page')) || 1);

  const [searchInput, setSearchInput] = useState(urlSearch);
  const debouncedSearch = useDebounce(searchInput, 400);

  useEffect(() => {
    setSearchInput(urlSearch);
  }, [urlSearch]);

  useEffect(() => {
    if (debouncedSearch === urlSearch) return;
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (debouncedSearch.trim()) {
        next.set('search', debouncedSearch.trim());
      } else {
        next.delete('search');
      }
      next.delete('page');
      return next;
    });
  }, [debouncedSearch, urlSearch, setSearchParams]);

  const filters = {
    search: urlSearch,
    status,
    priority,
    type,
    sort,
    mine: mine ? 'true' : undefined,
    page,
    limit: 10,
  };

  const { items, pagination, loading, error, refetch } = useIssues(filters);

  const hasActiveFilters = Boolean(urlSearch || status || priority || type || mine || sort !== 'newest');

  const handleFilterChange = (key, value) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (value === true) {
        next.set(key, 'true');
      } else if (!value || (key === 'sort' && value === 'newest')) {
        next.delete(key);
      } else {
        next.set(key, String(value));
      }
      next.delete('page');
      return next;
    });
  };

  const handleClearFilters = () => {
    setSearchInput('');
    setSearchParams({});
  };

  const handlePageChange = (nextPage) => {
    setSearchParams((prev) => {
      const next = new URLSearchParams(prev);
      if (nextPage <= 1) {
        next.delete('page');
      } else {
        next.set('page', String(nextPage));
      }
      return next;
    });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2.5">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
              Issues
            </h2>
            {!loading && !error && (
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-xs font-medium text-slate-600 dark:bg-zinc-800 dark:text-zinc-300">
                {pagination.total}
              </span>
            )}
          </div>
          <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">
            Browse, filter, and triage bugs and engineering tasks.
          </p>
        </div>

        <Link to={ROUTES.ISSUE_NEW}>
          <Button>
            <CirclePlus className="h-4 w-4" />
            New Issue
          </Button>
        </Link>
      </div>

      <IssueFilters
        search={searchInput}
        status={status}
        priority={priority}
        type={type}
        sort={sort}
        mine={mine}
        hasActiveFilters={hasActiveFilters}
        onSearchChange={setSearchInput}
        onFilterChange={handleFilterChange}
        onClearFilters={handleClearFilters}
      />

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((row) => (
            <Card key={row} className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-2/3" />
                  <Skeleton className="h-3 w-full" />
                </div>
                <div className="flex gap-2">
                  <Skeleton className="h-5 w-16 rounded-full" />
                  <Skeleton className="h-5 w-16 rounded-full" />
                </div>
              </div>
              <div className="mt-3 flex justify-between pt-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-20" />
              </div>
            </Card>
          ))}
        </div>
      ) : error ? (
        <Card>
          <EmptyState
            icon={AlertTriangle}
            title="Unable to load issues"
            description={error}
            action={<Button onClick={refetch}>Retry</Button>}
          />
        </Card>
      ) : items.length === 0 ? (
        <Card>
          {hasActiveFilters ? (
            <EmptyState
              icon={SearchX}
              title="No results match your filters"
              description="Try adjusting your search query or clearing active filters."
              action={
                <Button variant="secondary" onClick={handleClearFilters}>
                  Clear filters
                </Button>
              }
            />
          ) : (
            <EmptyState
              icon={Inbox}
              title="No issues yet"
              description="Create the first bug report or task to start tracking work in DevTrack."
              action={
                <Link to={ROUTES.ISSUE_NEW}>
                  <Button>
                    <CirclePlus className="h-4 w-4" />
                    New Issue
                  </Button>
                </Link>
              }
            />
          )}
        </Card>
      ) : (
        <>
          <div className="space-y-3">
            {items.map((issue) => (
              <IssueCard key={issue.id} issue={issue} />
            ))}
          </div>

          <Pagination
            page={pagination.page}
            totalPages={pagination.totalPages}
            total={pagination.total}
            hasPrevPage={pagination.hasPrevPage}
            hasNextPage={pagination.hasNextPage}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </div>
  );
}
