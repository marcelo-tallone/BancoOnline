import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getCliente } from '../lib/clientesApi';
import Navbar from '../components/Navbar';
import { altaCuenta, listCuentasDeCliente } from '../lib/cuentasApi';
import type { Cliente } from '../types/cliente';
import type { Cuenta } from '../types/cuenta';

type TipoCuenta = 'caja_ahorro' | 'cuenta_corriente';
type Moneda = 'ARS' | 'USD';

export default function ClienteCuentasPage() {
  const { id: clienteId } = useParams<{ id: string }>();
  const [cliente, setCliente] = useState<Cliente | null>(null);
  const [cuentas, setCuentas] = useState<Cuenta[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Form alta
  const [tipo, setTipo] = useState<TipoCuenta>('caja_ahorro');
  const [moneda, setMoneda] = useState<Moneda>('ARS');
  const [saldoInicial, setSaldoInicial] = useState<string>('0');
  const [submitting, setSubmitting] = useState(false);
  const [altaError, setAltaError] = useState<string | null>(null);

  async function refresh() {
    if (!clienteId) return;
    setLoading(true);
    setError(null);
    try {
      const [cli, list] = await Promise.all([
        getCliente(clienteId),
        listCuentasDeCliente(clienteId),
      ]);
      setCliente(cli);
      setCuentas(list.items);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Error desconocido');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    refresh();
  }, [clienteId]);

  async function handleAlta(e: React.FormEvent) {
    e.preventDefault();
    if (!clienteId) return;
    setSubmitting(true);
    setAltaError(null);
    try {
      await altaCuenta({
        clienteId,
        tipo,
        moneda,
        saldoInicial: Number(saldoInicial) || 0,
      });
      setSaldoInicial('0');
      await refresh();
    } catch (e: unknown) {
      const msg =
        (e as { response?: { data?: { error?: { message?: string } } } })
          ?.response?.data?.error?.message ??
        (e instanceof Error ? e.message : 'Error desconocido');
      setAltaError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar title={cliente ? `Cuentas de ${cliente.nombre} ${cliente.apellido}` : 'Cuentas'} />

      <main className="max-w-5xl mx-auto px-6 py-6 space-y-6">
        {loading && <p className="text-slate-500">Cargando…</p>}
        {error && (
          <p className="text-red-600 bg-red-50 border border-red-200 rounded p-3">
            {error}
          </p>
        )}

        {!loading && cliente && (
          <>
            <section className="bg-white rounded-lg shadow p-4 text-sm text-slate-700">
              <div>
                <strong>DNI:</strong> {cliente.dni} &nbsp;·&nbsp;
                <strong>Email:</strong> {cliente.email} &nbsp;·&nbsp;
                <strong>Estado:</strong>{' '}
                {cliente.activo ? 'Activo' : 'Inactivo'}
              </div>
            </section>

            <section className="bg-white rounded-lg shadow overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead className="bg-slate-100 text-left text-slate-600 uppercase text-xs tracking-wide">
                  <tr>
                    <th className="px-4 py-3">N° Cuenta</th>
                    <th className="px-4 py-3">Tipo</th>
                    <th className="px-4 py-3">Moneda</th>
                    <th className="px-4 py-3 text-right">Saldo</th>
                    <th className="px-4 py-3">Estado</th>
                    <th className="px-4 py-3">Creada</th>
                  </tr>
                </thead>
                <tbody>
                  {cuentas.map((c) => (
                    <tr key={c.id} className="border-t">
                      <td className="px-4 py-3 font-mono">{c.numeroCuenta}</td>
                      <td className="px-4 py-3">
                        {c.tipo === 'caja_ahorro'
                          ? 'Caja de ahorro'
                          : 'Cuenta corriente'}
                      </td>
                      <td className="px-4 py-3">{c.moneda}</td>
                      <td className="px-4 py-3 text-right font-mono">
                        {new Intl.NumberFormat('es-AR', {
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        }).format(Number(c.saldo))}
                      </td>
                      <td className="px-4 py-3">
                        {c.activo ? (
                          <span className="px-2 py-0.5 rounded-full text-xs bg-emerald-100 text-emerald-700">
                            Activa
                          </span>
                        ) : (
                          <span className="px-2 py-0.5 rounded-full text-xs bg-slate-200 text-slate-600">
                            Inactiva
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {new Date(c.createdAt).toLocaleDateString('es-AR')}
                      </td>
                    </tr>
                  ))}
                  {cuentas.length === 0 && (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-4 py-8 text-center text-slate-500"
                      >
                        Este cliente todavía no tiene cuentas.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </section>

            <section className="bg-white rounded-lg shadow p-4">
              <h2 className="font-semibold mb-3">Alta de cuenta</h2>
              <p className="text-xs text-slate-500 mb-3">
                Usa el orquestador <code>orq-alta-cuenta</code> vía Kong.
              </p>
              <form
                onSubmit={handleAlta}
                className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
              >
                <label className="block text-sm">
                  Tipo
                  <select
                    className="w-full border border-slate-300 rounded px-2 py-2 mt-1"
                    value={tipo}
                    onChange={(e) => setTipo(e.target.value as TipoCuenta)}
                  >
                    <option value="caja_ahorro">Caja de ahorro</option>
                    <option value="cuenta_corriente">Cuenta corriente</option>
                  </select>
                </label>
                <label className="block text-sm">
                  Moneda
                  <select
                    className="w-full border border-slate-300 rounded px-2 py-2 mt-1"
                    value={moneda}
                    onChange={(e) => setMoneda(e.target.value as Moneda)}
                  >
                    <option value="ARS">ARS</option>
                    <option value="USD">USD</option>
                  </select>
                </label>
                <label className="block text-sm">
                  Saldo inicial
                  <input
                    type="number"
                    min={0}
                    step="0.01"
                    className="w-full border border-slate-300 rounded px-2 py-2 mt-1"
                    value={saldoInicial}
                    onChange={(e) => setSaldoInicial(e.target.value)}
                  />
                </label>
                <button
                  type="submit"
                  disabled={submitting || !cliente.activo}
                  className="bg-slate-900 text-white rounded px-4 py-2 disabled:bg-slate-400"
                >
                  {submitting ? 'Creando…' : 'Crear cuenta'}
                </button>
              </form>
              {!cliente.activo && (
                <p className="text-xs text-amber-700 mt-2">
                  El cliente está inactivo: el orquestador rechazará el alta.
                </p>
              )}
              {altaError && (
                <p className="text-red-600 bg-red-50 border border-red-200 rounded p-2 mt-3 text-sm">
                  {altaError}
                </p>
              )}
            </section>
          </>
        )}
      </main>
    </div>
  );
}
