import { useState } from 'react';
import { errorMessage } from '../api/client.js';
import Button from '../components/ui/Button.jsx';
import Input from '../components/ui/Input.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Register() {
  const { register } = useAuth();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setBusy(true);
    try {
      await register(Object.fromEntries(new FormData(event.currentTarget)));
    } catch (err) {
      setError(errorMessage(err));
      setBusy(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-sm space-y-4">
      <h1 className="text-2xl font-bold">Create account</h1>
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <Input label="Name" name="name" autoComplete="name" minLength={2} maxLength={60} required />
      <Input label="Email" name="email" type="email" autoComplete="email" required />
      <Input label="Password (at least 8 characters)" name="password" type="password" autoComplete="new-password" minLength={8} required />
      <Input label="Phone (optional)" name="phone" type="tel" autoComplete="tel" />
      <Button disabled={busy} className="w-full">{busy ? 'Creating…' : 'Create account'}</Button>
    </form>
  );
}
