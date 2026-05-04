import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { listClientes } from '../lib/clientesApi';
import type { Cliente } from '../types/cliente';
import Navbar from '../components/Navbar';

export default function ClientesPage() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [total, setTotal] = useState(0);
  const [q, setQ] = useState('');
  const [soloActivos, setSoloActivos] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const ctrl = new AbortController();
    setLoading(true);
    setError(null);

    const timer = setTimeout(async () => {
      try {
        const res = await listClientes({
          q: q || undefined,
          activo: soloActivos ? true : undefined,
          pageSize: 50,
        });
        if (!ctrl.signal.aborted) {
          setClientes(res.items);
          setTotal(res.total);
        }
      } catch (e) {
        if (!ctrl.signal.aborted)
          setError(e instanceof Error ? e.message : 'Error desconocido');
      } finally {
        if (!ctrl.signal.aborted) setLoading(false);
      }
    }, 250); // debounce simple para el input

    return () => {
      ctrl.abort();
      clearTimeout(timer);
    };
  }, [q, soloActivos]);

  const headerText = useMemo(
    () => `${total} cliente${total === 1 ? '' : 's'}`,
    [total],
  );

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar title="Clientes" />

      <main className="max-w-6xl mx-auto px-6 py-6">
        <div className="flex flex-wrap items-center gap-4 mb-4">
          <input
            type="text"
            placeholder="Buscar por nombre, apellido, email o DNI…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            className="flex-1 min-w-[240px] border border-slate-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-slate-500"
          />
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={soloActivos}
              onChange={(e) => setSoloActivos(e.target.checked)}
            />
            Solo activos
          </label>
          <span className="text-sm text-slate-500 ml-auto">{headerText}</span>
        </div>

        {loading && (
          <p className="text-slate-500">Cargando…</p>
        )}
        {error && (
          <p className="text-red-600 bg-red-50 border border-red-200 rounded p-3">
            {error}
          </p>
        )}

        {!loading && !error && (
          <div className="overflow-x-auto bg-white rounded-lg shadow">
            <table className="min-w-full text-sm">
              <thead className="bg-slate-100 text-left text-slate-600 uppercase text-xs tracking-wide">
                <tr>
                  <th className="px-4 py-3">DNI</th>
                  <th className="px-4 py-3">Apellido y nombre</th>
                  <th className="px-4 py-3">Email</th>
                  <th className="px-4 py-3">Teléfono</th>
                  <th className="px-4 py-3">Nacimiento</th>
                  <th className="px-4 py-3">Estado</th>
                  <th className="px-4 py-3"></th>
                </tr>
              </thead>
              <tbody>
                {clientes.map((c) => (
                  <tr key={c.id} className="border-t hover:bg-slate-50">
                    <td className="px-4 py-3 font-mono">{c.dni}</td>
                    <td className="px-4 py-3">
                      <Link
                        to={`/clientes/${c.id}/cuentas`}
                        className="text-slate-900 hover:underline"
                      >
                        {c.apellido}, {c.nombre}
                      </Link>
                    </td>
                    <td className="px-4 py-3">{c.email}</td>
                    <td className="px-4 py-3">{c.telefono ?? '—'}</td>
                    <td className="px-4 py-3">
                      {c.fechaNacimiento
                        ? new Date(c.fechaNacimiento).toLocaleDateString('es-AR')
                        : '—'}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          c.activo
                            ? 'inline-block px-2 py-0.5 rounded-full text-xs bg-emerald-100 text-emerald-700'
                            : 'inline-block px-2 py-0.5 rounded-full text-xs bg-slate-200 text-slate-600'
                        }
                      >
                        {c.activo ? 'Activo' : 'Inactivo'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        to={`/clientes/${c.id}/cuentas`}
                        className="text-sm text-blue-700 hover:underline"
                      >
                        Ver cuentas →
                      </Link>
                    </td>
                  </tr>
                ))}
                {clientes.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                      No se encontraron clientes.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  );
}
