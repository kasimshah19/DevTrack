import { useState } from 'react';
import { Filter, Search, X } from 'lucide-react';
import Button from '../ui/Button.jsx';
import Select from '../ui/Select.jsx';
import { PRIORITY_LIST, SORT_OPTIONS, STATUS_LIST, TYPE_LIST } from '../../utils/constants.js';

/**
 * Search and filter toolbar for the issues list with responsive mobile filter toggle.
 * @param {{ search: string, status: string, priority: string, type: string, sort: string, mine: boolean, hasActiveFilters: boolean, onSearchChange: (v: string) => void, onFilterChange: (key: string, v: string|boolean) => void, onClearFilters: () => void }} props
 */
export default function IssueFilters({
  search,
  status,
  priority,
  type,
  sort,
  mine,
  hasActiveFilters,
  onSearchChange,
  onFilterChange,
  onClearFilters,
}) {
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  return (
    <div className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/90">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-zinc-500" />
          <input
            id="issue-search"
            name="search"
            type="search"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search issues by title..."
            aria-label="Search issues by title"
            className="block w-full rounded-lg border border-slate-300 bg-white py-2 pr-9 pl-9 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:placeholder:text-zinc-500"
          />
          {search && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-600 dark:text-zinc-500 dark:hover:text-zinc-300"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onFilterChange('mine', !mine)}
            aria-pressed={mine}
            className={`inline-flex h-9 items-center rounded-lg border px-3 text-xs font-medium transition-colors ${
              mine
                ? 'border-indigo-600 bg-indigo-50 text-indigo-700 dark:border-indigo-500 dark:bg-indigo-950/60 dark:text-indigo-300'
                : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800'
            }`}
          >
            My issues
          </button>

          <Button
            variant="secondary"
            size="md"
            className="sm:hidden"
            onClick={() => setMobileFiltersOpen((prev) => !prev)}
          >
            <Filter className="h-3.5 w-3.5" />
            Filters
          </Button>

          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={onClearFilters}>
              <X className="h-3.5 w-3.5" />
              Clear filters
            </Button>
          )}
        </div>
      </div>

      <div
        className={`grid gap-3 sm:grid-cols-2 lg:grid-cols-4 ${
          mobileFiltersOpen ? 'grid' : 'hidden sm:grid'
        }`}
      >
        <Select
          aria-label="Filter by status"
          value={status}
          onChange={(e) => onFilterChange('status', e.target.value)}
          options={[{ value: '', label: 'All statuses' }, ...STATUS_LIST]}
        />
        <Select
          aria-label="Filter by priority"
          value={priority}
          onChange={(e) => onFilterChange('priority', e.target.value)}
          options={[{ value: '', label: 'All priorities' }, ...PRIORITY_LIST]}
        />
        <Select
          aria-label="Filter by type"
          value={type}
          onChange={(e) => onFilterChange('type', e.target.value)}
          options={[{ value: '', label: 'All types' }, ...TYPE_LIST]}
        />
        <Select
          aria-label="Sort issues"
          value={sort}
          onChange={(e) => onFilterChange('sort', e.target.value)}
          options={SORT_OPTIONS}
        />
      </div>
    </div>
  );
}
