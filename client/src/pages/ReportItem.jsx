import { useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router';
import api, { errorMessage } from '../api/client.js';
import { Select, TextArea } from '../components/items/Fields.jsx';
import Button from '../components/ui/Button.jsx';
import Input from '../components/ui/Input.jsx';
import useFetch from '../hooks/useFetch.js';

export default function ReportItem() {
  const { id, type } = useParams();
  const meta = useFetch('/meta');
  const existing = useFetch(id && `/items/${id}`);
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const item = existing.data?.item;

  if (!id && !['lost', 'found'].includes(type)) return <Navigate to="/browse" replace />;
  if (meta.error || existing.error) return <p role="alert">{meta.error || existing.error}</p>;
  if (!meta.data || (id && !item)) return <p role="status">Loading…</p>;
  if (id && !existing.data.isOwner) return <Navigate to={`/items/${id}`} replace />;

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError('');
    const values = Object.fromEntries(new FormData(event.currentTarget));
    try {
      const { data } = id
        ? await api.patch(`/items/${id}`, values)
        : await api.post('/items', { ...values, type });
      navigate(`/items/${data.item._id}`);
    } catch (e) {
      setError(errorMessage(e));
      setBusy(false);
    }
  }

  const today = new Date().toLocaleDateString('en-CA');
  return (
    <form key={id || type} onSubmit={submit} className="mx-auto max-w-lg space-y-4">
      <h1 className="text-2xl font-bold">{id ? 'Edit report' : `Report ${type} item`}</h1>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <Input label="Item name" name="name" minLength={2} maxLength={80} required defaultValue={item?.name} />
      <Select label="Category" name="category" empty="Choose…" options={meta.data.categories} required defaultValue={item?.category} />
      <Select label="Location" name="location" empty="Choose…" options={meta.data.locations} required defaultValue={item?.location} />
      <Input label="Room or spot (optional)" name="locationDetail" maxLength={100} defaultValue={item?.locationDetail} />
      <Input label="Date lost or found" name="date" type="date" max={today} required defaultValue={item?.date.slice(0, 10)} />
      <TextArea label="Public description" name="description" minLength={10} maxLength={1000} required defaultValue={item?.description} />
      <TextArea label="Private detail (only you see this)" name="hiddenDetail" maxLength={500} defaultValue={item?.hiddenDetail} />
      <Button disabled={busy}>{busy ? 'Saving…' : 'Save report'}</Button>
    </form>
  );
}
