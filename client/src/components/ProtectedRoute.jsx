import { Navigate, Outlet, useLocation } from 'react-router-dom';
import Spinner from './ui/Spinner.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { ROUTES } from '../utils/constants.js';

export default function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-slate-50 text-slate-600 dark:bg-zinc-950 dark:text-zinc-400">
        <Spinner size="lg" className="text-indigo-600 dark:text-indigo-400" />
        <p className="text-sm">Restoring your session...</p>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to={ROUTES.LOGIN} state={{ from: location }} replace />;
  }

  return <Outlet />;
}
