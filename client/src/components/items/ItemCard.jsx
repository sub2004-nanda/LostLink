import { Link } from 'react-router';

export default function ItemCard({ item, note }) {
  return (
    <Link to={`/items/${item._id}`} className="block min-w-0 break-words rounded-lg border border-slate-200 p-4 hover:border-indigo-500">
      <p className="text-sm uppercase text-indigo-700">{item.type} · {item.status}</p>
      <h2 className="font-semibold">{item.name}</h2>
      <p className="text-sm text-slate-600">{item.category} · {item.location} · {item.date.slice(0, 10)}</p>
      {note && <p className="text-sm font-medium text-emerald-700">{note}</p>}
    </Link>
  );
}
