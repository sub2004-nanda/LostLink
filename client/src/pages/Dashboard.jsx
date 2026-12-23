import useFetch from '../hooks/useFetch.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function Dashboard() {
  const { user } = useAuth();
  const { data, error } = useFetch('/stats');

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Hello, {user.name}</h1>
      {error && <p role="alert">{error}</p>}
      {data && [['Your reports', data.mine], ['All campus reports', data.all]].map(([title, counts]) => (
        <section key={title}>
          <h2 className="mb-2 font-semibold">{title}</h2>
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {Object.entries(counts).map(([label, value]) => (
              <div key={label} className="rounded-lg border border-slate-200 p-4">
                <dt className="capitalize text-slate-600">{label}</dt>
                <dd className="text-2xl font-bold">{value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ))}
    </div>
  );
}
