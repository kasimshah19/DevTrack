import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  Archive,
  CheckCircle2,
  ChevronDown,
  CircleDot,
  CirclePlus,
  Clock,
  FolderKanban,
  Inbox,
  RefreshCw,
  Timer,
} from 'lucide-react';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import EmptyState from '../components/ui/EmptyState.jsx';
import Skeleton from '../components/ui/Skeleton.jsx';
import BarList from '../components/dashboard/BarList.jsx';
import DonutChart from '../components/dashboard/DonutChart.jsx';
import ProgressRing from '../components/dashboard/ProgressRing.jsx';
import RecentIssues from '../components/dashboard/RecentIssues.jsx';
import ScopeToggle from '../components/dashboard/ScopeToggle.jsx';
import StatCard from '../components/dashboard/StatCard.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { useDashboardStats } from '../hooks/useDashboardStats.js';
import { useHealthCheck } from '../hooks/useHealthCheck.js';
import { ROUTES } from '../utils/constants.js';
import { formatRelativeTime } from '../utils/formatDate.js';

function formatUptime(seconds) {
  if (typeof seconds !== 'number' || Number.isNaN(seconds)) return '--';
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  if (hrs > 0) return `${hrs}h ${mins}m`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}

function buildIssueLink(status, scope) {
  const params = new URLSearchParams();
  if (status) params.set('status', status);
  if (scope === 'mine') params.set('mine', 'true');
  const qs = params.toString();
  return qs ? `${ROUTES.ISSUES}?${qs}` : ROUTES.ISSUES;
}

function pctCaption(count, total) {
  if (!total) return '0% of total issues';
  return `${Math.round((count / total) * 100)}% of total issues`;
}

export default function DashboardPage() {
  const { user } = useAuth();
  const [scope, setScope] = useState('all');
  const [systemOpen, setSystemOpen] = useState(false);

  const { data, loading, refreshing, error, lastUpdated, refetch } = useDashboardStats(scope);
  const {
    health,
    loading: healthLoading,
    error: healthError,
    refresh: refreshHealth,
  } = useHealthCheck();

  const firstName = user?.name?.trim().split(/\s+/)[0];
  const todayLabel = new Intl.DateTimeFormat('en', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
  }).format(new Date());

  const totals = data?.totals || {
    total: 0,
    open: 0,
    inProgress: 0,
    resolved: 0,
    closed: 0,
    resolvedThisWeek: 0,
    resolutionRate: 0,
  };

  const isHealthy = health?.status === 'ok';

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">{todayLabel}</p>
          <h2 className="mt-0.5 text-2xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
            {firstName ? `Welcome back, ${firstName}` : 'Welcome to DevTrack'}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ScopeToggle value={scope} onChange={setScope} />
          <Button
            variant="secondary"
            size="sm"
            loading={refreshing}
            onClick={refetch}
            aria-label="Refresh dashboard statistics"
          >
            {!refreshing && <RefreshCw className="h-3.5 w-3.5" />}
            {lastUpdated ? `Updated ${formatRelativeTime(lastUpdated)}` : 'Refresh'}
          </Button>
        </div>
      </div>

      {/* Main Content */}
      {loading && !data ? (
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <Card key={item} className="space-y-3 p-5">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-8 w-16" />
                <Skeleton className="h-3 w-32" />
              </Card>
            ))}
          </div>
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="h-56 p-5">
              <Skeleton className="h-full w-full" />
            </Card>
            <Card className="h-56 p-5">
              <Skeleton className="h-full w-full" />
            </Card>
          </div>
          <Card className="h-48 p-5">
            <Skeleton className="h-full w-full" />
          </Card>
        </div>
      ) : error && !data ? (
        <Card>
          <EmptyState
            icon={AlertTriangle}
            title="Unable to load dashboard statistics"
            description={error}
            action={<Button onClick={refetch}>Retry</Button>}
          />
        </Card>
      ) : totals.total === 0 ? (
        <Card>
          <EmptyState
            icon={Inbox}
            title="No issues yet, create your first one"
            description={
              scope === 'mine'
                ? 'You have not created any issues yet. Switch to All issues or report a new one.'
                : 'Track bugs and engineering tasks in one place to see live metrics and charts here.'
            }
            action={
              <div className="flex flex-wrap items-center justify-center gap-2">
                {scope === 'mine' && (
                  <Button variant="secondary" onClick={() => setScope('all')}>
                    View All Issues
                  </Button>
                )}
                <Link to={ROUTES.ISSUE_NEW}>
                  <Button>
                    <CirclePlus className="h-4 w-4" />
                    New Issue
                  </Button>
                </Link>
              </div>
            }
          />
        </Card>
      ) : (
        <>
          {/* Primary Stat Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              title="Total Issues"
              value={totals.total}
              caption={scope === 'mine' ? 'Created by you' : 'Across all contributors'}
              to={buildIssueLink('', scope)}
              icon={FolderKanban}
            />
            <StatCard
              title="Open"
              value={totals.open}
              caption={pctCaption(totals.open, totals.total)}
              to={buildIssueLink('open', scope)}
              icon={CircleDot}
              accentClass="from-indigo-500/20 to-indigo-500/5 text-indigo-600 dark:text-indigo-400"
            />
            <StatCard
              title="In Progress"
              value={totals.inProgress}
              caption={pctCaption(totals.inProgress, totals.total)}
              to={buildIssueLink('in_progress', scope)}
              icon={Timer}
              accentClass="from-amber-500/20 to-amber-500/5 text-amber-600 dark:text-amber-400"
            />
            <StatCard
              title="Resolved"
              value={totals.resolved}
              caption={pctCaption(totals.resolved, totals.total)}
              to={buildIssueLink('resolved', scope)}
              icon={CheckCircle2}
              accentClass="from-emerald-500/20 to-emerald-500/5 text-emerald-600 dark:text-emerald-400"
            />
          </div>

          {/* Secondary Metrics Row */}
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="flex items-center justify-between p-5">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">Closed</p>
                <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 dark:text-zinc-100">
                  {totals.closed}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
                  Archived &amp; verified
                </p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-400">
                <Archive className="h-5 w-5" />
              </span>
            </Card>

            <Card className="flex items-center justify-between p-5">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                  Resolved This Week
                </p>
                <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 dark:text-zinc-100">
                  {totals.resolvedThisWeek}
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">Last 7 days</p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
                <Clock className="h-5 w-5" />
              </span>
            </Card>

            <Card className="flex items-center justify-between p-5">
              <div>
                <p className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                  Resolution Rate
                </p>
                <p className="mt-2 font-mono text-2xl font-semibold text-slate-900 dark:text-zinc-100">
                  {totals.resolutionRate}%
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
                  Resolved + closed ratio
                </p>
              </div>
              <ProgressRing percentage={totals.resolutionRate} />
            </Card>
          </div>

          {/* Charts */}
          <div className="grid gap-6 lg:grid-cols-2">
            <DonutChart byStatus={data?.byStatus} total={totals.total} />
            <BarList byPriority={data?.byPriority} byType={data?.byType} total={totals.total} />
          </div>

          {/* Recent Issues */}
          <RecentIssues issues={data?.recentIssues} />
        </>
      )}

      {/* Compact collapsible System Status */}
      <Card className="overflow-hidden">
        <button
          type="button"
          onClick={() => setSystemOpen((prev) => !prev)}
          aria-expanded={systemOpen}
          className="flex w-full items-center justify-between px-5 py-3.5 text-left transition-colors hover:bg-slate-50/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:hover:bg-zinc-800/40"
        >
          <div className="flex items-center gap-2.5">
            <Activity className="h-4 w-4 text-slate-500 dark:text-zinc-400" />
            <span className="text-xs font-semibold text-slate-700 dark:text-zinc-300">
              System status
            </span>
            {!healthLoading && !healthError && (
              <Badge variant={isHealthy ? 'success' : 'warning'}>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${isHealthy ? 'bg-emerald-500' : 'bg-amber-500'}`}
                />
                {isHealthy ? 'Operational' : 'Degraded'}
              </Badge>
            )}
            {!healthLoading && healthError && (
              <Badge variant="danger">Unreachable</Badge>
            )}
          </div>
          <ChevronDown
            className={`h-4 w-4 text-slate-400 transition-transform duration-150 ${
              systemOpen ? 'rotate-180' : ''
            }`}
          />
        </button>

        {systemOpen && (
          <div className="border-t border-slate-100 px-5 py-4 dark:border-zinc-800">
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="flex flex-wrap gap-6">
                <div>
                  <span className="text-slate-500 dark:text-zinc-400">API: </span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-zinc-100">
                    {health?.status || '--'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-zinc-400">Database: </span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-zinc-100">
                    {health?.database || '--'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-zinc-400">Environment: </span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-zinc-100">
                    {health?.environment || '--'}
                  </span>
                </div>
                <div>
                  <span className="text-slate-500 dark:text-zinc-400">Uptime: </span>
                  <span className="font-mono font-semibold text-slate-900 dark:text-zinc-100">
                    {formatUptime(health?.uptimeSeconds)}
                  </span>
                </div>
              </div>
              <Button variant="ghost" size="sm" loading={healthLoading} onClick={refreshHealth}>
                <RefreshCw className="h-3.5 w-3.5" />
                Check now
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}
