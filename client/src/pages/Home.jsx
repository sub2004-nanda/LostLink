import { useEffect, useState } from 'react';
import api from '../api/client.js';

export default function Home() {
  const [status, setStatus] = useState('Checking the server…');

  useEffect(() => {
    api
      .get('/health')
      .then(() => setStatus('Server and database are connected.'))
      .catch(() => setStatus('Cannot reach the server or database.'));
  }, []);

  return (
    <>
      <h1 className="text-3xl font-bold text-slate-900">Campus lost and found</h1>
      <p role="status" className="mt-4 text-slate-600">{status}</p>
    </>
  );
}
