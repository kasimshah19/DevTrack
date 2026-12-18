import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <div className="py-12 text-center">
      <h1 className="text-3xl font-semibold">404 - Page Not Found</h1>
      <p className="mt-2 text-sm text-slate-600">The page you requested does not exist.</p>
      <Link to="/" className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline">
        Back to Dashboard
      </Link>
    </div>
  );
}
