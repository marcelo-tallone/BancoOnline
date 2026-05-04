import { useState } from 'react';
import { ejecutarTransferencia } from '../lib/transferenciasApi';
import Navbar from '../components/Navbar';

type Moneda = 'ARS' | 'USD';

export default function TransferenciasPage() {
  const [cuentaOrigen, setCuentaOrigen] = useState('');
  const [cuentaDestino, setCuentaDestino] = useState('');
  const [monto, setMonto] = useState('');
  const [moneda, setMoneda] = useState<Moneda>('ARS');
  const [descripcion, setDescripcion] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [resultado, setResultado] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setResultado(null);
    setError(null);

    try {
      const res = await ejecutarTransferencia({
        cuentaOrigen,
        cuentaDestino,
        monto: Number(monto),
        moneda,
        descripcion: descripcion || undefined,
      });
      setResultado(
        `Transferencia exitosa (ID: ${res.requestId}). ` +
        `${res.cuentaOrigen} → ${res.cuentaDestino}: $${res.monto} ${res.moneda}`,
      );
      setMonto('');
      setDescripcion('');
    } catch (e: unknown) {
      const msg =
        (e as { response?: { data?: { error?: { message?: string } } } })
          ?.response?.data?.error?.message ??
        (e instanceof Error ? e.message : 'Error desconocido');
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar title="Transferencias" />

      <main className="max-w-2xl mx-auto px-6 py-8 space-y-6">
        <section className="bg-white rounded-lg shadow p-6">
          <h2 className="font-semibold text-lg mb-1">Nueva transferencia</h2>
          <p className="text-xs text-slate-500 mb-4">
            Envía vía <code>orq-transferencias</code> → IBM MQ → ACE 12
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block text-sm">
                Cuenta origen
                <input
                  type="text"
                  placeholder="000-0001"
                  required
                  className="w-full border border-slate-300 rounded px-3 py-2 mt-1 font-mono"
                  value={cuentaOrigen}
                  onChange={(e) => setCuentaOrigen(e.target.value)}
                />
              </label>
              <label className="block text-sm">
                Cuenta destino
                <input
                  type="text"
                  placeholder="000-0004"
                  required
                  className="w-full border border-slate-300 rounded px-3 py-2 mt-1 font-mono"
                  value={cuentaDestino}
                  onChange={(e) => setCuentaDestino(e.target.value)}
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <label className="block text-sm">
                Monto
                <input
                  type="number"
                  min={0.01}
                  step="0.01"
                  required
                  placeholder="1000.00"
                  className="w-full border border-slate-300 rounded px-3 py-2 mt-1 font-mono"
                  value={monto}
                  onChange={(e) => setMonto(e.target.value)}
                />
              </label>
              <label className="block text-sm">
                Moneda
                <select
                  className="w-full border border-slate-300 rounded px-3 py-2 mt-1"
                  value={moneda}
                  onChange={(e) => setMoneda(e.target.value as Moneda)}
                >
                  <option value="ARS">ARS</option>
                  <option value="USD">USD</option>
                </select>
              </label>
              <label className="block text-sm">
                Descripcion
                <input
                  type="text"
                  placeholder="Concepto (opcional)"
                  className="w-full border border-slate-300 rounded px-3 py-2 mt-1"
                  value={descripcion}
                  onChange={(e) => setDescripcion(e.target.value)}
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="bg-slate-900 text-white rounded px-6 py-2 font-medium disabled:bg-slate-400"
            >
              {submitting ? 'Enviando a MQ…' : 'Transferir'}
            </button>
          </form>

          {resultado && (
            <div className="mt-4 bg-emerald-50 border border-emerald-200 rounded p-3 text-sm text-emerald-800">
              {resultado}
            </div>
          )}
          {error && (
            <div className="mt-4 bg-red-50 border border-red-200 rounded p-3 text-sm text-red-700">
              {error}
            </div>
          )}
        </section>

        <section className="bg-white rounded-lg shadow p-6">
          <h2 className="font-semibold mb-2">Cuentas disponibles para pruebas</h2>
          <p className="text-xs text-slate-500 mb-3">
            Referencia rápida de cuentas con saldo para probar transferencias.
          </p>
          <div className="overflow-x-auto">
            <table className="text-sm w-full">
              <thead className="bg-slate-100 text-left text-xs uppercase text-slate-600 tracking-wide">
                <tr>
                  <th className="px-3 py-2">N° Cuenta</th>
                  <th className="px-3 py-2">Cliente</th>
                  <th className="px-3 py-2">Moneda</th>
                  <th className="px-3 py-2 text-right">Saldo</th>
                </tr>
              </thead>
              <tbody className="text-slate-700">
                <tr className="border-t"><td className="px-3 py-1 font-mono">000-0001</td><td>Marcelo Tallone</td><td>ARS</td><td className="text-right font-mono">150.000,50</td></tr>
                <tr className="border-t"><td className="px-3 py-1 font-mono">000-0004</td><td>Ana Garcia</td><td>ARS</td><td className="text-right font-mono">45.200,10</td></tr>
                <tr className="border-t"><td className="px-3 py-1 font-mono">000-0005</td><td>Lucia Fernandez</td><td>ARS</td><td className="text-right font-mono">987.500,00</td></tr>
                <tr className="border-t"><td className="px-3 py-1 font-mono">000-0006</td><td>Lucia Fernandez</td><td>USD</td><td className="text-right font-mono">12.400,00</td></tr>
                <tr className="border-t"><td className="px-3 py-1 font-mono">000-0009</td><td>Roberto Gimenez</td><td>ARS</td><td className="text-right font-mono">320.000,00</td></tr>
                <tr className="border-t"><td className="px-3 py-1 font-mono">000-0019</td><td>Marcelo Tallone</td><td>USD</td><td className="text-right font-mono">1.000,00</td></tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
