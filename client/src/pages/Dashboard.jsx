import { useAuth } from '../context/AuthContext.jsx';

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <>
      <h1 className="text-2xl font-bold">Hello, {user.name}</h1>
      <p className="mt-2 text-slate-600">You are logged in as {user.email}.</p>
    </>
  );
}
