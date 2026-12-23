import useFetch from '../../hooks/useFetch.js';

export default function Contacts({ claimId }) {
  const { data, error } = useFetch(`/claims/${claimId}/contact`);
  if (error) return <p role="alert">{error}</p>;
  if (!data) return <p>Loading contacts…</p>;
  return ['reporter', 'claimant'].map((who) => (
    <p key={who} className="break-words text-sm">
      <b className="capitalize">{who}:</b> {data[who].name}, {data[who].email} {data[who].phone}
    </p>
  ));
}
