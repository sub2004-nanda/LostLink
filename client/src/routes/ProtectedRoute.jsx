import { Navigate, Outlet, useLocation } from 'react-router';
import { useAuth } from '../context/AuthContext.jsx';

export default function ProtectedRoute() {
  const { user, loading, offline } = useAuth();
  const location = useLocation();

  if (loading) return <p role="status">Loading…</p>;
  if (!user && offline) {
    return <p role="alert">Cannot reach the server. Reload to try again.</p>;
  }
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  return <Outlet />;
}

// Login and register are only for signed-out visitors.
export function GuestRoute() {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) return <p role="status">Loading…</p>;
  if (user) return <Navigate to={location.state?.from || '/dashboard'} replace />;
  return <Outlet />;
}
