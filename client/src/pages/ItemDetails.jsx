import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router';
import api, { errorMessage } from '../api/client.js';
import Contacts from '../components/claims/Contacts.jsx';
import { TextArea } from '../components/items/Fields.jsx';
import ItemCard from '../components/items/ItemCard.jsx';
import Button from '../components/ui/Button.jsx';
import useFetch from '../hooks/useFetch.js';

export default function ItemDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const details = useFetch(`/items/${id}`);
  const owner = details.data?.isOwner;
  const claims = useFetch(owner ? `/items/${id}/claims` : null);
  const matches = useFetch(owner ? `/items/${id}/matches` : null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (details.error) return <p role="alert">{details.error}</p>;
  if (!details.data) return <p role="status">Loading…</p>;
  const { item, myClaim } = details.data;

  async function run(request, after) {
    setBusy(true);
    setError('');
    try {
      await request();
      if (after) after();
      else {
        details.reload();
        claims.reload();
        matches.reload();
      }
    } catch (e) {
      setError(errorMessage(e));
    }
    setBusy(false);
  }
  const setStatus = (status) => run(() => api.patch(`/items/${id}/status`, { status }));
  const remove = () =>
    window.confirm('Delete this report and its claims?') &&
    run(() => api.delete(`/items/${id}`), () => navigate('/my-reports'));
  const claim = (e) => {
    e.preventDefault();
    const proof = new FormData(e.currentTarget).get('proof');
    run(() => api.post(`/items/${id}/claims`, { proof }));
  };

  return (
    <div className="space-y-4 break-words">
      <p className="uppercase text-indigo-700">{item.type} · {item.status}</p>
      <h1 className="text-2xl font-bold">{item.name}</h1>
      <p>{item.category} · {item.location} {item.locationDetail} · {item.date.slice(0, 10)}</p>
      <p className="whitespace-pre-wrap">{item.description}</p>
      <p className="text-sm text-slate-600">Reported by {item.reportedBy?.name}</p>
      {error && <p role="alert" className="text-red-700">{error}</p>}

      {owner && (
        <>
          {item.hiddenDetail && <p><b>Your private detail:</b> {item.hiddenDetail}</p>}
          <div className="flex flex-wrap items-center gap-3">
            <Link to={`/items/${id}/edit`} className="underline">Edit</Link>
            {item.status !== 'returned' && <Button disabled={busy} onClick={() => setStatus('returned')}>Mark returned</Button>}
            {item.status !== 'open' && <Button disabled={busy} onClick={() => setStatus('open')}>Reopen</Button>}
            <Button disabled={busy} onClick={remove}>Delete</Button>
          </div>

          <h2 className="text-xl font-semibold">Claims</h2>
          {claims.error && <p role="alert">{claims.error}</p>}
          {claims.data?.claims.length === 0 && <p>No claims yet.</p>}
          {claims.data?.claims.map((c) => (
            <div key={c._id} className="space-y-2 rounded-lg border border-slate-200 p-4">
              <p><b>{c.claimant?.name}</b> · {c.status}</p>
              <p>{c.proof}</p>
              {c.status === 'pending' && ['approved', 'rejected'].map((status) => (
                <Button key={status} disabled={busy} className="mr-2" onClick={() => run(() => api.patch(`/claims/${c._id}`, { status }))}>
                  {status === 'approved' ? 'Approve' : 'Reject'}
                </Button>
              ))}
              {c.status === 'approved' && <Contacts claimId={c._id} />}
            </div>
          ))}

          <h2 className="text-xl font-semibold">Possible matches</h2>
          {matches.error && <p role="alert">{matches.error}</p>}
          {matches.data?.matches.length === 0 && <p>No matches right now.</p>}
          <div className="grid gap-3 sm:grid-cols-2">
            {matches.data?.matches.map((m) => (
              <ItemCard key={m.item._id} item={m.item} note={`${m.score >= 70 ? 'Strong' : 'Possible'} match (${m.score})`} />
            ))}
          </div>
        </>
      )}

      {!owner && myClaim && (
        <div>
          <p>Your claim is <b>{myClaim.status}</b>.</p>
          {myClaim.status === 'approved' && <Contacts claimId={myClaim._id} />}
        </div>
      )}
      {!owner && !myClaim && item.status === 'open' && (
        <form onSubmit={claim} className="max-w-lg space-y-3">
          <TextArea label={item.type === 'found' ? 'This is mine. Describe proof' : 'I found this. Describe what you have'} name="proof" minLength={10} maxLength={500} required />
          <Button disabled={busy}>Send claim</Button>
        </form>
      )}
    </div>
  );
}
