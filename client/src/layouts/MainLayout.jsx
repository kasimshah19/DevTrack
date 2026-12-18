import { Link, Outlet } from 'react-router-dom';

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <Link to="/" className="text-lg font-semibold tracking-tight text-slate-900">
            DevTrack
          </Link>
          <div className="flex items-center gap-4 text-sm font-medium text-slate-600">
            <Link to="/" className="hover:text-slate-900">
              Dashboard
            </Link>
            <Link to="/issues" className="hover:text-slate-900">
              Issues
            </Link>
            <Link to="/issues/new" className="hover:text-slate-900">
              New Issue
            </Link>
            <Link to="/login" className="hover:text-slate-900">
              Login
            </Link>
          </div>
        </nav>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
}
