import { useSearchParams } from 'react-router';
import { Select } from '../components/items/Fields.jsx';
import ItemCard from '../components/items/ItemCard.jsx';
import Button from '../components/ui/Button.jsx';
import Input from '../components/ui/Input.jsx';
import useFetch from '../hooks/useFetch.js';

export default function Browse() {
  const [params, setParams] = useSearchParams();
  const meta = useFetch('/meta').data;
  const { data, error } = useFetch(`/items?${params}`);
  const page = Number(params.get('page')) || 1;

  const change = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== 'page') next.delete('page');
    setParams(next, { replace: true });
  };
  const bind = (key) => ({ value: params.get(key) || '', onChange: (e) => change(key, e.target.value) });

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Browse items</h1>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <Input label="Search" maxLength={80} {...bind('q')} />
        <Select label="Type" empty="All" options={['lost', 'found']} {...bind('type')} />
        <Select label="Status" empty="All" options={['open', 'claimed', 'returned']} {...bind('status')} />
        <Select label="Category" empty="All" options={meta?.categories} {...bind('category')} />
        <Select label="Location" empty="All" options={meta?.locations} {...bind('location')} />
      </div>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      {!data && !error && <p role="status">Loading…</p>}
      {data?.items.length === 0 && <p>No items found.</p>}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {data?.items.map((item) => <ItemCard key={item._id} item={item} />)}
      </div>
      {data && (
        <div className="flex items-center gap-3">
          <Button disabled={page <= 1} onClick={() => change('page', String(page - 1))}>Previous</Button>
          <span>Page {page} of {data.pages}</span>
          <Button disabled={page >= data.pages} onClick={() => change('page', String(page + 1))}>Next</Button>
        </div>
      )}
    </div>
  );
}
