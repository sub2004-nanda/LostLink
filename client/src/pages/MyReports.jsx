import ItemCard from '../components/items/ItemCard.jsx';
import useFetch from '../hooks/useFetch.js';

export default function MyReports() {
  const { data, error } = useFetch('/items/mine');
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">My reports</h1>
      <p className="text-slate-600">Open a report to edit, delete, or manage its claims.</p>
      {error && <p role="alert">{error}</p>}
      {data?.items.length === 0 && <p>You have no reports yet.</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        {data?.items.map((item) => <ItemCard key={item._id} item={item} />)}
      </div>
    </div>
  );
}
