import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';

export default function Navbar({ title }: { title: string }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate('/login', { replace: true });
  }

  return (
    <header className="bg-slate-900 text-white px-6 py-4 shadow flex items-center gap-4">
      <nav className="flex items-center gap-3 flex-1">
        <Link to="/clientes" className="text-slate-300 hover:text-white text-sm">Clientes</Link>
        <Link to="/transferencias" className="text-slate-300 hover:text-white text-sm">Transferencias</Link>
        <span className="text-slate-500 text-sm">|</span>
        <h1 className="text-xl font-semibold">{title}</h1>
      </nav>
      {user && (
        <div className="flex items-center gap-3">
          <span className="text-sm text-slate-300">{user.username} ({user.rol})</span>
          <button
            onClick={handleLogout}
            className="text-sm text-slate-400 hover:text-white border border-slate-600 rounded px-2 py-1"
          >
            Salir
          </button>
        </div>
      )}
    </header>
  );
}
