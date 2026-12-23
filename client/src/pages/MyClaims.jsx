import { Link } from 'react-router';
import useFetch from '../hooks/useFetch.js';

export default function MyClaims() {
  const { data, error } = useFetch('/claims/mine');
  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-bold">My claims</h1>
      {error && <p role="alert">{error}</p>}
      {data?.claims.length === 0 && <p>You have not sent any claims.</p>}
      {data?.claims.map((c) => c.item && (
        <Link key={c._id} to={`/items/${c.item._id}`} className="block break-words rounded-lg border border-slate-200 p-4">
          <b>{c.item.name}</b> · {c.status}
        </Link>
      ))}
    </div>
  );
}
