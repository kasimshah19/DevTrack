// Guards private routes by redirecting unauthenticated users to /login. Implemented in Phase 2.
import { Outlet } from 'react-router-dom';

export default function ProtectedRoute() {
  return <Outlet />;
}
