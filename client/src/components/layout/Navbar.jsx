import { Link } from 'react-router';
import { useAuth } from '../../context/AuthContext.jsx';
import Button from '../ui/Button.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <header className="border-b border-slate-200">
      <nav className="mx-auto flex max-w-4xl flex-wrap items-center gap-4 px-6 py-3">
        <Link to="/" className="mr-auto text-lg font-bold text-slate-900">LostLink</Link>
        {user ? (
          <>
            <Link to="/dashboard">Dashboard</Link>
            <Button type="button" onClick={logout}>Log out</Button>
          </>
        ) : (
          <>
            <Link to="/login">Log in</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </nav>
    </header>
  );
}
