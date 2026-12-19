import { Activity, Clock, Database, RefreshCw, Server, WifiOff } from 'lucide-react';
import Badge from '../components/ui/Badge.jsx';
import Button from '../components/ui/Button.jsx';
import Card from '../components/ui/Card.jsx';
import Skeleton from '../components/ui/Skeleton.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { useHealthCheck } from '../hooks/useHealthCheck.js';

function formatUptime(seconds) {
  if (typeof seconds !== 'number' || Number.isNaN(seconds)) return '--';
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  if (hrs > 0) return `${hrs}h ${mins}m`;
  if (mins > 0) return `${mins}m ${secs}s`;
  return `${secs}s`;
}

const PLACEHOLDER_STATS = [
  { label: 'Total Issues', badgeVariant: 'neutral' },
  { label: 'Open', badgeVariant: 'open' },
  { label: 'In Progress', badgeVariant: 'in-progress' },
  { label: 'Resolved', badgeVariant: 'resolved' },
];

export default function DashboardPage() {
  const { user } = useAuth();
  const { health, loading, error, lastChecked, refresh } = useHealthCheck();

  const firstName = user?.name?.trim().split(/\s+/)[0];
  const isHealthy = health?.status === 'ok';
  const dbConnected = health?.database === 'connected';

  return (
    <div className="space-y-6">
      {/* Welcome header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
            {firstName ? `Welcome back, ${firstName}` : 'Welcome to DevTrack'}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-zinc-400">
            Monitor backend health and track your team&apos;s engineering issues in one workspace.
          </p>
        </div>
      </div>

      {/* System Status card */}
      <Card className="p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center dark:border-zinc-800">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h3 className="text-base font-semibold text-slate-900 dark:text-zinc-100">
                  System Status
                </h3>
                {!loading && !error && (
                  <Badge variant={isHealthy ? 'success' : 'warning'}>
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${isHealthy ? 'bg-emerald-500' : 'bg-amber-500'}`}
                    />
                    {isHealthy ? 'All Systems Operational' : 'Degraded'}
                  </Badge>
                )}
                {!loading && error && (
                  <Badge variant="danger">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                    Unreachable
                  </Badge>
                )}
              </div>
              <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
                {lastChecked
                  ? `Last checked at ${lastChecked.toLocaleTimeString()}`
                  : 'Checking backend connectivity...'}
              </p>
            </div>
          </div>

          <Button variant="secondary" size="sm" loading={loading} onClick={refresh}>
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </Button>
        </div>

        {loading && !health ? (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="space-y-2 rounded-lg border border-slate-100 p-4 dark:border-zinc-800/80"
              >
                <Skeleton className="h-3.5 w-20" />
                <Skeleton className="h-6 w-28" />
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="mt-5 flex flex-col items-start justify-between gap-4 rounded-lg border border-red-200 bg-red-50/70 p-4 sm:flex-row sm:items-center dark:border-red-900/60 dark:bg-red-950/30">
            <div className="flex items-start gap-3">
              <WifiOff className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
              <div>
                <p className="text-sm font-medium text-red-800 dark:text-red-200">
                  Cannot reach the server. Is the backend running?
                </p>
                <p className="mt-0.5 font-mono text-xs text-red-600 dark:text-red-400">{error}</p>
              </div>
            </div>
            <Button variant="danger" size="sm" onClick={refresh}>
              Retry
            </Button>
          </div>
        ) : (
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border border-slate-200/80 bg-slate-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-950/40">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-zinc-400">
                <Server className="h-3.5 w-3.5" />
                API Status
              </div>
              <div className="mt-2 flex items-center gap-2">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${isHealthy ? 'bg-emerald-500' : 'bg-red-500'}`}
                />
                <span className="font-mono text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  {health?.status || '--'}
                </span>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200/80 bg-slate-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-950/40">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-zinc-400">
                <Database className="h-3.5 w-3.5" />
                Database
              </div>
              <div className="mt-2 flex items-center gap-2">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${dbConnected ? 'bg-emerald-500' : 'bg-red-500'}`}
                />
                <span className="font-mono text-sm font-semibold text-slate-900 dark:text-zinc-100">
                  {health?.database || '--'}
                </span>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200/80 bg-slate-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-950/40">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-zinc-400">
                <Activity className="h-3.5 w-3.5" />
                Environment
              </div>
              <p className="mt-2 font-mono text-sm font-semibold text-slate-900 dark:text-zinc-100">
                {health?.environment || '--'}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200/80 bg-slate-50/60 p-4 dark:border-zinc-800 dark:bg-zinc-950/40">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-zinc-400">
                <Clock className="h-3.5 w-3.5" />
                Uptime
              </div>
              <p className="mt-2 font-mono text-sm font-semibold text-slate-900 dark:text-zinc-100">
                {formatUptime(health?.uptimeSeconds)}
              </p>
            </div>
          </div>
        )}
      </Card>

      {/* Placeholder stat cards */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
            Issue Overview
          </h3>
          <span className="text-xs text-slate-500 dark:text-zinc-400">
            Live statistics arrive in Phase 4
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PLACEHOLDER_STATS.map((stat) => (
            <Card key={stat.label} className="p-5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-slate-500 dark:text-zinc-400">
                  {stat.label}
                </span>
                <Badge variant={stat.badgeVariant}>Phase 4</Badge>
              </div>
              <p className="mt-3 font-mono text-2xl font-semibold text-slate-900 dark:text-zinc-100">
                --
              </p>
              <Skeleton className="mt-3 h-1.5 w-16" />
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
