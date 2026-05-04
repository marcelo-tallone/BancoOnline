import { useState, useEffect } from 'react';
import { Icons } from '../components/Icons';
import PageHeader from '../components/PageHeader';
import Btn from '../components/Btn';
import { useAuth } from '../lib/AuthContext';
import { listCuentasDeCliente } from '../lib/cuentasApi';
import { ejecutarTransferencia } from '../lib/transferenciasApi';
import type { Cuenta } from '../types/cuenta';
import {
  BLUE, BLUE_SOFT, INK, INK_2, INK_3,
  HAIR, BG, GREEN, formatARS,
} from '../lib/theme';

export default function SendPage({ onNav }: { onNav: (k: string) => void }) {
  const { user } = useAuth();
  const [cuentas, setCuentas] = useState<Cuenta[]>([]);
  const [cuentaOrigenIdx, setCuentaOrigenIdx] = useState(0);
  const [monto, setMonto] = useState('');
  const [cuentaDestino, setCuentaDestino] = useState('');
  const [concepto, setConcepto] = useState('');
  const [enviando, setEnviando] = useState(false);
  const [resultado, setResultado] = useState<string | null>(null);

  useEffect(() => {
    if (user?.clienteId) {
      listCuentasDeCliente(user.clienteId)
        .then(res => setCuentas(res.items))
        .catch(() => {});
    }
  }, [user?.clienteId]);

  const cuentaOrigen = cuentas[cuentaOrigenIdx];
  const montoNum = parseFloat(monto) || 0;

  const handleEnviar = async () => {
    if (!cuentaOrigen || !cuentaDestino || montoNum <= 0) return;
    setEnviando(true);
    setResultado(null);
    try {
      await ejecutarTransferencia({
        cuentaOrigen: cuentaOrigen.numeroCuenta,
        cuentaDestino,
        monto: montoNum,
        moneda: cuentaOrigen.moneda,
        descripcion: concepto || undefined,
      });
      setResultado('Transferencia realizada con \u00e9xito');
      setMonto('');
      setCuentaDestino('');
      setConcepto('');
      if (user?.clienteId) {
        listCuentasDeCliente(user.clienteId)
          .then(res => setCuentas(res.items))
          .catch(() => {});
      }
    } catch {
      setResultado('Error al realizar la transferencia');
    } finally {
      setEnviando(false);
    }
  };

  const quickAmounts = [1000, 5000, 10000, 20000, 50000];

  const scheduled = [
    { who: 'Alquiler', to: 'Inmobiliaria', when: 'Cada 1 del mes', amt: -89000 },
    { who: 'Gimnasio', to: 'FitPass', when: 'Cada 15', amt: -3990 },
    { who: 'Ahorro autom\u00e1tico', to: 'Caja de ahorro', when: 'Cada viernes', amt: -5000 },
  ];

  return (
    <>
      <PageHeader title="Enviar dinero" subtitle="Transferencias instant\u00e1neas entre tus contactos y cuentas." />
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 20 }}>
        <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 28 }}>
          <div style={{ textAlign: 'center', padding: '20px 0 28px', borderBottom: `1px solid ${HAIR}`, marginBottom: 20 }}>
            <div style={{ fontSize: 11, fontWeight: 700, color: INK_3, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 6 }}>Importe</div>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'center', gap: 4 }}>
              <span style={{ fontSize: 24, fontWeight: 500, color: INK_3 }}>$</span>
              <input
                type="number"
                value={monto}
                onChange={e => setMonto(e.target.value)}
                placeholder="0"
                style={{
                  fontSize: 64, fontWeight: 700, letterSpacing: -2, color: INK,
                  fontVariantNumeric: 'tabular-nums', border: 'none', outline: 'none',
                  background: 'transparent', width: 200, textAlign: 'center',
                }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 14 }}>
              {quickAmounts.map(q => (
                <div key={q} onClick={() => setMonto(String(q))} style={{
                  padding: '6px 14px', borderRadius: 16,
                  border: `1px solid ${montoNum === q ? BLUE : HAIR}`,
                  background: montoNum === q ? BLUE_SOFT : '#fff',
                  color: montoNum === q ? BLUE : INK_2,
                  fontSize: 12, fontWeight: 600, cursor: 'pointer',
                }}>{formatARS(q)}</div>
              ))}
            </div>
          </div>

          <div style={{ fontSize: 11, fontWeight: 700, color: INK_3, textTransform: 'uppercase', letterSpacing: 0.4, marginBottom: 8 }}>Desde</div>
          {cuentas.length > 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginBottom: 18 }}>
              {cuentas.map((c, i) => (
                <div key={c.id} onClick={() => setCuentaOrigenIdx(i)} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px', borderRadius: 12,
                  border: `1.5px solid ${cuentaOrigenIdx === i ? BLUE : HAIR}`,
                  background: cuentaOrigenIdx === i ? BLUE_SOFT : '#fff', cursor: 'pointer',
                }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, background: BLUE }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: INK }}>{c.tipo === 'cuenta_corriente' ? 'Cuenta corriente' : 'Caja de ahorro'}</div>
                    <div style={{ fontSize: 12, color: INK_3, fontFamily: '"SF Mono", Menlo, monospace' }}>{c.numeroCuenta} &middot; {formatARS(parseFloat(c.saldo))}</div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ padding: '12px 14px', borderRadius: 12, border: `1.5px solid ${HAIR}`, marginBottom: 18, fontSize: 13, color: INK_3 }}>
              No hay cuentas disponibles
            </div>
          )}

          <div style={{ fontSize: 11, fontWeight: 700, color: INK_3, textTransform: 'uppercase', letterSpacing: 0.4, marginBottom: 8 }}>Cuenta destino</div>
          <input
            value={cuentaDestino}
            onChange={e => setCuentaDestino(e.target.value)}
            placeholder="N\u00famero de cuenta destino"
            style={{
              width: '100%', padding: '14px 16px', borderRadius: 12,
              border: `1.5px solid ${HAIR}`, fontSize: 14, color: INK,
              outline: 'none', background: '#fff', marginBottom: 18, boxSizing: 'border-box',
            }}
          />

          <div style={{ fontSize: 11, fontWeight: 700, color: INK_3, textTransform: 'uppercase', letterSpacing: 0.4, marginBottom: 8 }}>Concepto</div>
          <input
            value={concepto}
            onChange={e => setConcepto(e.target.value)}
            placeholder="Opcional"
            style={{
              width: '100%', padding: '14px 16px', borderRadius: 12,
              border: `1.5px solid ${HAIR}`, fontSize: 14, color: INK,
              outline: 'none', background: '#fff', marginBottom: 20, boxSizing: 'border-box',
            }}
          />

          {resultado && (
            <div style={{
              padding: '10px 14px', borderRadius: 10, marginBottom: 14, fontSize: 13, fontWeight: 600,
              background: resultado.includes('xito') ? 'rgba(26,160,109,0.1)' : 'rgba(217,76,76,0.08)',
              color: resultado.includes('xito') ? GREEN : '#D94C4C',
            }}>{resultado}</div>
          )}

          <div style={{ display: 'flex', gap: 10 }}>
            <div style={{ flex: 1 }} />
            <Btn primary onClick={handleEnviar}>
              {Icons.send('#fff')} {enviando ? 'Enviando...' : `Enviar ${montoNum > 0 ? formatARS(montoNum) : ''}`}
            </Btn>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 20 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: INK, marginBottom: 14 }}>Resumen</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: 13 }}>
              <div style={{ color: INK_2 }}>Importe</div>
              <div style={{ color: INK, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{montoNum > 0 ? formatARS(montoNum) : '-'}</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: 13 }}>
              <div style={{ color: INK_2 }}>Comisi\u00f3n</div>
              <div style={{ color: GREEN, fontWeight: 600 }}>Gratis</div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', fontSize: 13 }}>
              <div style={{ color: INK_2 }}>Cuenta origen</div>
              <div style={{ color: INK, fontWeight: 600, fontSize: 12 }}>{cuentaOrigen?.numeroCuenta ?? '-'}</div>
            </div>
            <div style={{ borderTop: `0.5px solid ${HAIR}`, padding: '12px 0 0', display: 'flex', justifyContent: 'space-between', fontSize: 15, marginTop: 6 }}>
              <div style={{ color: INK, fontWeight: 700 }}>Total</div>
              <div style={{ color: INK, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{montoNum > 0 ? formatARS(montoNum) : '-'}</div>
            </div>
          </div>

          <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: INK }}>Transferencias programadas</div>
              <div style={{ fontSize: 12, color: BLUE, fontWeight: 500 }}>Ver todas</div>
            </div>
            {scheduled.map((s, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 0', borderTop: i === 0 ? 'none' : `0.5px solid ${HAIR}` }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: BG, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9" stroke={INK_2} strokeWidth="1.8" /><path d="M12 7v5l3 2" stroke={INK_2} strokeWidth="1.8" strokeLinecap="round" /></svg>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: INK }}>{s.who}</div>
                  <div style={{ fontSize: 11, color: INK_3 }}>{s.to} &middot; {s.when}</div>
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: INK, fontVariantNumeric: 'tabular-nums' }}>{formatARS(s.amt, true)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
