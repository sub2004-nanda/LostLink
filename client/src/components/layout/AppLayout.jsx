import { Outlet } from 'react-router';
import Navbar from './Navbar.jsx';

export default function AppLayout() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-10">
        <Outlet />
      </main>
    </>
  );
}
