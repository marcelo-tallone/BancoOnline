import { useState, useEffect } from 'react';
import { Icons } from '../components/Icons';
import PageHeader from '../components/PageHeader';
import Btn from '../components/Btn';
import { useAuth } from '../lib/AuthContext';
import { listCuentasDeCliente } from '../lib/cuentasApi';
import type { Cuenta } from '../types/cuenta';
import {
  BLUE, BLUE_DARK, BLUE_SOFT, ORANGE, INK, INK_2, INK_3,
  HAIR, BG, GREEN, RED, formatARS,
} from '../lib/theme';

export default function AccountsPage({ onNav }: { onNav: (k: string) => void }) {
  const { user } = useAuth();
  const [cuentas, setCuentas] = useState<Cuenta[]>([]);
  const [sel, setSel] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (user?.clienteId) {
      listCuentasDeCliente(user.clienteId)
        .then(res => setCuentas(res.items))
        .catch(() => {});
    }
  }, [user?.clienteId]);

  const labelMap: Record<string, string> = { cuenta_corriente: 'Cuenta corriente', caja_ahorro: 'Caja de ahorro' };
  const colorMap: Record<string, string> = { cuenta_corriente: BLUE, caja_ahorro: ORANGE };
  const a = cuentas[sel];

  const copyCBU = () => {
    if (a) {
      try { navigator.clipboard?.writeText(a.numeroCuenta); } catch {}
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1400);
  };

  const mini = [52, 58, 55, 64, 60, 72, 68, 78, 75, 84, 80, 92];
  const maxMini = Math.max(...mini);

  const movements = [
    { d: '23 abr', h: '09:00', m: 'Ingreso', cat: 'Ingreso', method: 'Transferencia', ref: 'TRF-88214', a: 284000, icon: Icons.salary, bg: GREEN },
    { d: '23 abr', h: '14:22', m: 'Tienda Online', cat: 'Compras', method: 'Visa \u2022\u2022 4218', ref: 'AUT-41029', a: -6840, icon: Icons.cart, bg: '#7C5CFF' },
    { d: '22 abr', h: '08:12', m: 'Cafeter\u00eda', cat: 'Alimentaci\u00f3n', method: 'Visa \u2022\u2022 4218', ref: 'AUT-99821', a: -380, icon: Icons.coffee, bg: '#8B5E3C' },
    { d: '22 abr', h: '19:41', m: 'Transferencia enviada', cat: 'Enviado', method: 'Transferencia', ref: 'TRF-77302', a: -4000, icon: Icons.send, bg: BLUE },
    { d: '20 abr', h: '11:33', m: 'Supermercado', cat: 'Alimentaci\u00f3n', method: 'Visa \u2022\u2022 4218', ref: 'AUT-55201', a: -7230, icon: Icons.cart, bg: '#7C5CFF' },
    { d: '18 abr', h: '09:10', m: 'Netflix', cat: 'Suscripci\u00f3n', method: 'D\u00e9bito autom\u00e1tico', ref: 'DOM-30914', a: -1599, icon: Icons.netflix, bg: RED },
  ];

  const groups = movements.reduce<Record<string, typeof movements>>((acc, m) => {
    (acc[m.d] = acc[m.d] || []).push(m);
    return acc;
  }, {});
  const dayTotal = (day: string) => groups[day].reduce((s, m) => s + m.a, 0);

  return (
    <>
      <PageHeader title="Cuentas" subtitle="Tus cuentas Tallone Bank en un solo sitio."
        actions={<><Btn>Descargar extracto</Btn><Btn primary>{Icons.plus('#fff')} Nueva cuenta</Btn></>} />

      {cuentas.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(cuentas.length, 3)}, 1fr)`, gap: 16, marginBottom: 20 }}>
          {cuentas.map((x, i) => (
            <div key={x.id} onClick={() => setSel(i)} style={{
              borderRadius: 20, padding: 22, cursor: 'pointer', position: 'relative', overflow: 'hidden',
              border: sel === i ? `2px solid ${BLUE}` : `1px solid ${HAIR}`,
              background: sel === i ? `linear-gradient(135deg, ${BLUE} 0%, ${BLUE_DARK} 100%)` : '#fff',
              color: sel === i ? '#fff' : INK,
              boxShadow: sel === i ? '0 10px 24px rgba(10,92,255,0.22)' : 'none',
            }}>
              {sel === i && <div style={{ position: 'absolute', top: -80, right: -80, width: 180, height: 180, borderRadius: 90, background: 'rgba(255,107,53,0.25)' }} />}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, position: 'relative' }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: sel === i ? 'rgba(255,255,255,0.18)' : (colorMap[x.tipo] ?? INK_2), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {Icons.wallet('#fff')}
                </div>
                <div style={{ padding: '3px 10px', borderRadius: 8, background: sel === i ? 'rgba(255,255,255,0.18)' : BG, color: sel === i ? '#fff' : INK_2, fontSize: 11, fontWeight: 600 }}>{x.moneda}</div>
              </div>
              <div style={{ fontSize: 13, color: sel === i ? 'rgba(255,255,255,0.7)' : INK_3, marginBottom: 3, position: 'relative' }}>{labelMap[x.tipo] ?? x.tipo}</div>
              <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: -0.6, fontVariantNumeric: 'tabular-nums', position: 'relative' }}>{formatARS(parseFloat(x.saldo))}</div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ padding: 24, background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, marginBottom: 20, fontSize: 14, color: INK_3 }}>
          No hay cuentas registradas.
        </div>
      )}

      {a && (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 20 }}>
          <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, color: INK_3, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>{labelMap[a.tipo] ?? a.tipo}</div>
                <div style={{ fontSize: 22, fontWeight: 700, color: INK, letterSpacing: -0.4 }}>{labelMap[a.tipo] ?? a.tipo}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: 11, color: INK_3, textTransform: 'uppercase', letterSpacing: 0.5 }}>Saldo disponible</div>
                <div style={{ fontSize: 28, fontWeight: 700, color: INK, letterSpacing: -0.6, fontVariantNumeric: 'tabular-nums' }}>{formatARS(parseFloat(a.saldo))}</div>
              </div>
            </div>
            <div style={{ padding: 16, borderRadius: 14, background: BG, display: 'flex', alignItems: 'center', gap: 14 }}>
              <div>
                <div style={{ fontSize: 11, color: INK_3, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5 }}>N\u00famero de cuenta</div>
                <div style={{ fontFamily: '"SF Mono", Menlo, monospace', fontSize: 15, color: INK, marginTop: 3, letterSpacing: 0.4 }}>{a.numeroCuenta}</div>
              </div>
              <div style={{ flex: 1 }} />
              <div onClick={copyCBU} style={{ padding: '8px 12px', borderRadius: 10, background: copied ? GREEN : '#fff', border: `1px solid ${copied ? GREEN : HAIR}`, color: copied ? '#fff' : INK_2, fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                {copied ? '\u2713 Copiado' : <>{Icons.copy()} Copiar</>}
              </div>
              <div style={{ padding: '8px 12px', borderRadius: 10, background: '#fff', border: `1px solid ${HAIR}`, color: INK_2, fontSize: 12, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6, cursor: 'pointer' }}>
                {Icons.share()} Compartir
              </div>
            </div>
            <div style={{ marginTop: 18, display: 'flex', gap: 6, alignItems: 'flex-end', height: 70 }}>
              {mini.map((h, i) => (
                <div key={i} style={{ flex: 1, height: `${(h / maxMini) * 100}%`, background: i === mini.length - 1 ? ORANGE : BLUE_SOFT, borderRadius: 3 }} />
              ))}
            </div>
            <div style={{ fontSize: 11, color: INK_3, marginTop: 6 }}>Evoluci\u00f3n del saldo \u00b7 \u00faltimos 12 meses</div>
          </div>
          <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 20 }}>
            <div style={{ fontSize: 15, fontWeight: 700, color: INK, marginBottom: 14, letterSpacing: -0.2 }}>Acciones r\u00e1pidas</div>
            {[
              { l: 'Datos de la cuenta', d: 'Titular, n\u00famero, certificados', icon: Icons.info, c: BLUE },
              { l: 'Descargar extracto', d: 'PDF del \u00faltimo mes', icon: Icons.download, c: ORANGE },
              { l: 'Compartir datos', d: 'Para recibir una transferencia', icon: Icons.share, c: '#7C5CFF' },
              { l: 'Renombrar cuenta', d: `Actual: "${a.moneda}"`, icon: Icons.settings, c: INK_2 },
            ].map((x, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderTop: i === 0 ? 'none' : `0.5px solid ${HAIR}`, cursor: 'pointer' }}>
                <div style={{ width: 34, height: 34, borderRadius: 10, background: x.c, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {x.icon('#fff')}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: INK }}>{x.l}</div>
                  <div style={{ fontSize: 11, color: INK_3, marginTop: 1 }}>{x.d}</div>
                </div>
                {Icons.chev()}
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, overflow: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', borderBottom: `1px solid ${HAIR}` }}>
          <div>
            <div style={{ fontSize: 17, fontWeight: 700, color: INK, letterSpacing: -0.3 }}>Detalle de movimientos</div>
            <div style={{ fontSize: 12, color: INK_3, marginTop: 2 }}>{movements.length} operaciones</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {['Todo', 'Ingresos', 'Gastos', 'Transferencias'].map((t, i) => (
              <div key={t} style={{ padding: '6px 12px', borderRadius: 8, fontSize: 12, fontWeight: 600, background: i === 0 ? BLUE_SOFT : BG, color: i === 0 ? BLUE : INK_2, cursor: 'pointer' }}>{t}</div>
            ))}
          </div>
        </div>
        {Object.keys(groups).map(day => (
          <div key={day}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 24px', background: BG, fontSize: 11, fontWeight: 700, color: INK_3, textTransform: 'uppercase', letterSpacing: 0.4 }}>
              <span>{day} \u00b7 2026</span>
              <span style={{ fontVariantNumeric: 'tabular-nums', color: INK_2 }}>Neto del d\u00eda {formatARS(dayTotal(day), true)}</span>
            </div>
            {groups[day].map((r, i) => (
              <div key={i} style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr 1.2fr 1.2fr 1fr 32px', gap: 16, padding: '14px 24px', alignItems: 'center', borderTop: `0.5px solid ${HAIR}` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: r.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{r.icon('#fff')}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: INK }}>{r.m}</div>
                    <div style={{ fontSize: 11, color: INK_3, fontFamily: '"SF Mono", Menlo, monospace' }}>Ref \u00b7 {r.ref}</div>
                  </div>
                </div>
                <div style={{ fontSize: 12, color: INK_2, padding: '3px 10px', borderRadius: 8, background: BG, justifySelf: 'start' }}>{r.cat}</div>
                <div style={{ fontSize: 13, color: INK_2 }}>{r.h}</div>
                <div style={{ fontSize: 13, color: INK_2 }}>{r.method}</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: r.a >= 0 ? GREEN : INK, fontVariantNumeric: 'tabular-nums', textAlign: 'right' }}>{formatARS(r.a, true)}</div>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>{Icons.more()}</div>
              </div>
            ))}
          </div>
        ))}
        <div style={{ padding: '14px 24px', textAlign: 'center', fontSize: 13, color: BLUE, fontWeight: 500, borderTop: `0.5px solid ${HAIR}`, background: BG, cursor: 'pointer' }}>
          Cargar m\u00e1s movimientos \u2192
        </div>
      </div>
    </>
  );
}
