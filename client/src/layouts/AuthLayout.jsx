import { Link, Outlet } from 'react-router-dom';
import { Bug } from 'lucide-react';
import ThemeToggle from '../components/ui/ThemeToggle.jsx';
import { ROUTES } from '../utils/constants.js';

export default function AuthLayout() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-indigo-50/40 to-slate-100 px-4 py-12 dark:from-zinc-950 dark:via-indigo-950/20 dark:to-zinc-950">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>

      <Link to={ROUTES.DASHBOARD} className="mb-6 flex items-center gap-2.5">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm">
          <Bug className="h-5 w-5" />
        </div>
        <span className="text-xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          DevTrack
        </span>
      </Link>

      <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-7 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <Outlet />
      </div>
    </div>
  );
}
