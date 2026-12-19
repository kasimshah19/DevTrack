import { Link } from 'react-router-dom';
import { ArrowLeft, LayoutDashboard } from 'lucide-react';
import Button from '../components/ui/Button.jsx';
import { useAuth } from '../hooks/useAuth.js';
import { ROUTES } from '../utils/constants.js';

export default function NotFoundPage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center dark:bg-zinc-950">
      <p className="font-mono text-sm font-semibold text-indigo-600 dark:text-indigo-400">404</p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
        Page not found
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-600 dark:text-zinc-400">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link to={ROUTES.HOME}>
          <Button variant={isAuthenticated ? 'secondary' : 'primary'}>
            <ArrowLeft className="h-4 w-4" />
            Go to Home
          </Button>
        </Link>
        {isAuthenticated && (
          <Link to={ROUTES.DASHBOARD}>
            <Button>
              <LayoutDashboard className="h-4 w-4" />
              Back to Dashboard
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}
