import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';

export default function LoginPage() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    try {
      await login(username, password);
      navigate('/clientes', { replace: true });
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { error?: { message?: string } } } })
          ?.response?.data?.error?.message ??
        (err instanceof Error ? err.message : 'Error de autenticación');
      setError(msg);
    }
  }

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <h1 className="text-3xl font-bold text-white text-center mb-2">Tallone Bank</h1>
        <p className="text-slate-400 text-center text-sm mb-8">Iniciá sesión para continuar</p>

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-6 space-y-4">
          <label className="block text-sm font-medium text-slate-700">
            Usuario
            <input
              type="text"
              autoComplete="username"
              required
              className="w-full border border-slate-300 rounded px-3 py-2 mt-1"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </label>

          <label className="block text-sm font-medium text-slate-700">
            Contraseña
            <input
              type="password"
              autoComplete="current-password"
              required
              className="w-full border border-slate-300 rounded px-3 py-2 mt-1"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded p-3 text-sm text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-slate-900 text-white rounded px-4 py-2 font-medium disabled:bg-slate-400"
          >
            {loading ? 'Ingresando…' : 'Ingresar'}
          </button>

          <p className="text-xs text-slate-400 text-center mt-2">
            Prueba: <code>mtallone</code> / <code>password123</code>
          </p>
        </form>
      </div>
    </div>
  );
}
