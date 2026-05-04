import { useEffect, useState } from 'react';
import { useAuth } from '../lib/AuthContext';
import { Icons } from '../components/Icons';
import PageHeader from '../components/PageHeader';
import Btn from '../components/Btn';
import {
  BLUE, BLUE_DARK, BLUE_SOFT, ORANGE, ORANGE_SOFT, INK, INK_2, INK_3,
  HAIR, BG, GREEN, RED, formatARS,
} from '../lib/theme';
import { listCuentasDeCliente } from '../lib/cuentasApi';
import type { Cuenta } from '../types/cuenta';

function BalanceHero({ saldoTotal }: { saldoTotal: number }) {
  const bars = [55, 68, 52, 78, 62, 85, 72, 90, 78, 95, 82, 100];
  const months = ['May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic', 'Ene', 'Feb', 'Mar', 'Abr'];

  return (
    <div style={{
      borderRadius: 20, padding: 28, color: '#fff',
      background: `linear-gradient(135deg, ${BLUE} 0%, ${BLUE_DARK} 55%, #062878 100%)`,
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', top: -120, right: -120, width: 320, height: 320, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.08)' }} />
      <div style={{ position: 'absolute', top: -60, right: -60, width: 200, height: 200, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.12)' }} />
      <div style={{ position: 'absolute', bottom: -120, left: -80, width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,53,0.3), transparent 70%)' }} />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8, fontSize: 13, color: 'rgba(255,255,255,0.7)' }}>
            Saldo total {Icons.eye('rgba(255,255,255,0.7)')}
          </div>
          <div style={{ fontSize: 48, fontWeight: 700, letterSpacing: -1.5, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
            {formatARS(saldoTotal)}
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['1S', '1M', '3M', '1A'].map((t, i) => (
            <div key={t} style={{
              padding: '6px 12px', borderRadius: 10, fontSize: 12, fontWeight: 600,
              background: i === 1 ? '#fff' : 'rgba(255,255,255,0.12)',
              color: i === 1 ? INK : '#fff',
            }}>{t}</div>
          ))}
        </div>
      </div>

      <div style={{ marginTop: 28, display: 'flex', flexDirection: 'column', gap: 6, position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, height: 90 }}>
          {bars.map((h, i) => (
            <div key={i} style={{
              flex: 1, height: `${h}%`,
              background: i === 11 ? ORANGE : 'rgba(255,255,255,0.35)',
              borderRadius: 4, position: 'relative',
            }}>
              {i === 11 && (
                <div style={{ position: 'absolute', bottom: 'calc(100% + 8px)', left: '50%', transform: 'translateX(-50%)', background: '#fff', color: INK, fontSize: 11, fontWeight: 600, padding: '4px 8px', borderRadius: 6, whiteSpace: 'nowrap', fontVariantNumeric: 'tabular-nums' }}>
                  {formatARS(saldoTotal)}
                </div>
              )}
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          {months.map(m => (
            <div key={m} style={{ flex: 1, textAlign: 'center', fontSize: 10, color: 'rgba(255,255,255,0.55)' }}>{m}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AccountsCard({ cuentas, onNav }: { cuentas: Cuenta[]; onNav: (k: string) => void }) {
  const colorMap: Record<string, string> = { cuenta_corriente: BLUE, caja_ahorro: ORANGE };
  const labelMap: Record<string, string> = { cuenta_corriente: 'Cuenta corriente', caja_ahorro: 'Caja de ahorro' };

  return (
    <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 17, fontWeight: 700, color: INK, letterSpacing: -0.3 }}>Tus cuentas</div>
        <div onClick={() => onNav('accounts')} style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 10px', background: BLUE_SOFT, borderRadius: 10, color: BLUE, fontSize: 12, fontWeight: 600, cursor: 'pointer' }}>
          Ir a Cuentas →
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {cuentas.map((a, i) => (
          <div key={a.id} style={{ padding: '14px 0', display: 'flex', alignItems: 'center', gap: 14, borderTop: i === 0 ? 'none' : `0.5px solid ${HAIR}` }}>
            <div style={{ width: 40, height: 40, borderRadius: 12, background: colorMap[a.tipo] ?? INK_2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M3 10l9-6 9 6v10H3V10z" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" /><path d="M3 14h18" stroke="#fff" strokeWidth="1.8" /></svg>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: INK, letterSpacing: -0.2 }}>{labelMap[a.tipo] ?? a.tipo}</div>
              <div style={{ fontSize: 12, color: INK_3, fontFamily: '"SF Mono", Menlo, monospace' }}>{a.numeroCuenta} &middot; {a.moneda}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: INK, fontVariantNumeric: 'tabular-nums', letterSpacing: -0.2 }}>
                {formatARS(parseFloat(a.saldo))}
              </div>
            </div>
          </div>
        ))}
        {cuentas.length === 0 && <div style={{ fontSize: 13, color: INK_3, padding: '14px 0' }}>No hay cuentas registradas.</div>}
      </div>
    </div>
  );
}

function CardsCard() {
  return (
    <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 17, fontWeight: 700, color: INK, letterSpacing: -0.3 }}>Tarjetas</div>
        <div style={{ fontSize: 13, color: BLUE, fontWeight: 500 }}>Gestionar &rarr;</div>
      </div>
      <div style={{ position: 'relative', marginBottom: 16 }}>
        <div style={{
          position: 'absolute', top: 14, left: 14, right: 14, height: 150,
          borderRadius: 16,
          background: `linear-gradient(135deg, ${ORANGE} 0%, #E84A1C 100%)`,
          opacity: 0.9,
        }} />
        <div style={{
          position: 'relative', height: 170, borderRadius: 16, padding: 18, color: '#fff',
          background: `linear-gradient(135deg, ${BLUE} 0%, ${BLUE_DARK} 60%, #062878 100%)`,
          overflow: 'hidden', boxShadow: '0 20px 40px rgba(10,92,255,0.25)',
        }}>
          <div style={{ position: 'absolute', top: -50, right: -50, width: 160, height: 160, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.12)' }} />
          <div style={{ position: 'absolute', bottom: -80, right: -40, width: 160, height: 160, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,53,0.3), transparent 70%)' }} />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.65)' }}>Visa D&eacute;bito</div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>Banco Online</div>
            </div>
            <div style={{ width: 32, height: 24, borderRadius: 4, background: 'linear-gradient(135deg, #FFD27A, #C59545)' }} />
          </div>
          <div style={{ position: 'absolute', bottom: 18, left: 18, right: 18 }}>
            <div style={{ fontFamily: '"SF Mono", Menlo, monospace', fontSize: 15, letterSpacing: 2, marginBottom: 10 }}>&bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; 4218</div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
              <div style={{ fontSize: 12, fontWeight: 500 }}>TITULAR</div>
              <div style={{ fontSize: 18, fontWeight: 700, fontStyle: 'italic', letterSpacing: -0.3 }}>VISA</div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginBottom: 16 }}>
        <div style={{ width: 20, height: 6, borderRadius: 3, background: BLUE }} />
        <div style={{ width: 6, height: 6, borderRadius: 3, background: HAIR }} />
      </div>
      <div style={{ padding: 14, borderRadius: 12, background: BG }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <div>
            <div style={{ fontSize: 12, color: INK_3 }}>Gasto este mes</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: INK, letterSpacing: -0.4, fontVariantNumeric: 'tabular-nums' }}>{formatARS(124830)}</div>
          </div>
          <div style={{ padding: '3px 8px', borderRadius: 8, background: ORANGE_SOFT, color: ORANGE, fontSize: 11, fontWeight: 600 }}>62% del l&iacute;mite</div>
        </div>
        <div style={{ height: 6, borderRadius: 3, background: HAIR, overflow: 'hidden' }}>
          <div style={{ width: '62%', height: '100%', background: `linear-gradient(90deg, ${BLUE}, ${ORANGE})` }} />
        </div>
      </div>
    </div>
  );
}

function QuickActions({ onNav }: { onNav: (k: string) => void }) {
  const actions = [
    { label: 'Enviar', desc: 'Transferencia', icon: Icons.send, bg: BLUE, go: 'send' },
    { label: 'Pedir', desc: 'Solicitar dinero', icon: Icons.plus, bg: INK, go: 'request' },
    { label: 'Invertir', desc: 'Nueva cartera', icon: Icons.invest, bg: ORANGE, go: 'invest' },
  ];
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
      {actions.map((a, i) => (
        <div key={i} onClick={() => onNav(a.go)} style={{ background: '#fff', borderRadius: 16, border: `1px solid ${HAIR}`, padding: 16, display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer' }}>
          <div style={{ width: 40, height: 40, borderRadius: 10, background: a.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {a.icon('#fff')}
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: INK, letterSpacing: -0.2 }}>{a.label}</div>
            <div style={{ fontSize: 11, color: INK_3 }}>{a.desc}</div>
          </div>
          {Icons.chev()}
        </div>
      ))}
    </div>
  );
}

function SpendBreakdown() {
  const cats = [
    { name: 'Alimentaci\u00f3n', pct: 32, amt: 39950, color: '#7C5CFF' },
    { name: 'Suscripciones', pct: 22, amt: 27460, color: ORANGE },
    { name: 'Transporte', pct: 18, amt: 22470, color: BLUE },
    { name: 'Ocio', pct: 16, amt: 19970, color: GREEN },
    { name: 'Otros', pct: 12, amt: 14980, color: INK_3 },
  ];
  const total = cats.reduce((s, c) => s + c.amt, 0);

  return (
    <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
        <div>
          <div style={{ fontSize: 17, fontWeight: 700, color: INK, letterSpacing: -0.3 }}>En qu\u00e9 gast\u00e1s</div>
          <div style={{ fontSize: 12, color: INK_3, marginTop: 2 }}>Abril 2026</div>
        </div>
        <div style={{ fontSize: 13, color: BLUE, fontWeight: 500 }}>Detalle &rarr;</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20, position: 'relative' }}>
        <svg width="160" height="160" viewBox="0 0 160 160">
          {(() => {
            let acc = 0;
            const r = 68, cx = 80, cy = 80, C = 2 * Math.PI * r;
            return cats.map((c, i) => {
              const dash = (c.pct / 100) * C;
              const gap = C - dash;
              const offset = -acc;
              acc += dash + 2;
              return (
                <circle key={i} cx={cx} cy={cy} r={r} fill="none"
                  stroke={c.color} strokeWidth="16"
                  strokeDasharray={`${dash - 2} ${gap + 2}`}
                  strokeDashoffset={offset}
                  transform={`rotate(-90 ${cx} ${cy})`}
                />
              );
            });
          })()}
        </svg>
        <div style={{ position: 'absolute', textAlign: 'center' }}>
          <div style={{ fontSize: 11, color: INK_3 }}>Total</div>
          <div style={{ fontSize: 20, fontWeight: 700, color: INK, letterSpacing: -0.4, fontVariantNumeric: 'tabular-nums' }}>{formatARS(total)}</div>
        </div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {cats.map(c => (
          <div key={c.name} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 10, height: 10, borderRadius: 3, background: c.color }} />
            <div style={{ flex: 1, fontSize: 13, color: INK, fontWeight: 500 }}>{c.name}</div>
            <div style={{ fontSize: 12, color: INK_3, fontVariantNumeric: 'tabular-nums' }}>{c.pct}%</div>
            <div style={{ width: 90, textAlign: 'right', fontSize: 13, color: INK, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{formatARS(c.amt)}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TransactionsCard() {
  const rows = [
    { m: 'N\u00f3mina', cat: 'Ingreso', date: 'Hoy \u00b7 09:00', method: 'Transferencia', a: 284000, icon: Icons.salary, bg: GREEN },
    { m: 'Tienda Online', cat: 'Compras', date: 'Hoy \u00b7 14:22', method: 'Visa \u2022\u2022 4218', a: -6840, icon: Icons.cart, bg: '#7C5CFF' },
    { m: 'Subte', cat: 'Transporte', date: 'Hoy \u00b7 18:05', method: 'Apple Pay', a: -150, icon: Icons.transit, bg: '#1AA0C2' },
    { m: 'Cafeter\u00eda Central', cat: 'Alimentaci\u00f3n', date: 'Ayer \u00b7 08:12', method: 'Visa \u2022\u2022 4218', a: -380, icon: Icons.coffee, bg: '#8B5E3C' },
    { m: 'Netflix', cat: 'Suscripci\u00f3n', date: '16 abr', method: 'D\u00e9bito autom\u00e1tico', a: -1599, icon: Icons.netflix, bg: RED },
    { m: 'Supermercado', cat: 'Alimentaci\u00f3n', date: '17 abr', method: 'Visa \u2022\u2022 4218', a: -7230, icon: Icons.cart, bg: '#7C5CFF' },
  ];

  return (
    <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', borderBottom: `1px solid ${HAIR}` }}>
        <div>
          <div style={{ fontSize: 17, fontWeight: 700, color: INK, letterSpacing: -0.3 }}>Movimientos recientes</div>
          <div style={{ fontSize: 12, color: INK_3, marginTop: 2 }}>&Uacute;ltimos 7 d&iacute;as &middot; {rows.length} operaciones</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          {['Todo', 'Ingresos', 'Gastos'].map((t, i) => (
            <div key={t} style={{
              padding: '6px 12px', borderRadius: 8, fontSize: 12, fontWeight: 600,
              background: i === 0 ? BLUE_SOFT : BG, color: i === 0 ? BLUE : INK_2,
            }}>{t}</div>
          ))}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1.2fr 1.2fr 1fr 32px', gap: 16, padding: '10px 24px', fontSize: 11, fontWeight: 700, color: INK_3, textTransform: 'uppercase', letterSpacing: 0.4, background: BG }}>
        <div>Concepto</div><div>Categor&iacute;a</div><div>Fecha</div><div>M&eacute;todo</div><div style={{ textAlign: 'right' }}>Importe</div><div />
      </div>
      {rows.map((r, i) => (
        <div key={i} style={{
          display: 'grid', gridTemplateColumns: '2fr 1fr 1.2fr 1.2fr 1fr 32px',
          gap: 16, padding: '14px 24px', alignItems: 'center', borderTop: `0.5px solid ${HAIR}`,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: r.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {r.icon('#fff')}
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: INK, letterSpacing: -0.1 }}>{r.m}</div>
          </div>
          <div style={{ fontSize: 12, color: INK_2, padding: '3px 10px', borderRadius: 8, background: BG, display: 'inline-block', justifySelf: 'start' }}>{r.cat}</div>
          <div style={{ fontSize: 13, color: INK_2 }}>{r.date}</div>
          <div style={{ fontSize: 13, color: INK_2 }}>{r.method}</div>
          <div style={{ fontSize: 15, fontWeight: 600, color: r.a >= 0 ? GREEN : INK, fontVariantNumeric: 'tabular-nums', textAlign: 'right' }}>
            {formatARS(r.a, true)}
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>{Icons.more()}</div>
        </div>
      ))}
      <div style={{ padding: '14px 24px', textAlign: 'center', fontSize: 13, color: BLUE, fontWeight: 500, borderTop: `0.5px solid ${HAIR}`, background: BG, cursor: 'pointer' }}>
        Ver todos los movimientos &rarr;
      </div>
    </div>
  );
}

export default function HomePage({ onNav }: { onNav: (k: string) => void }) {
  const { user } = useAuth();
  const [cuentas, setCuentas] = useState<Cuenta[]>([]);
  const nombre = user?.username ?? 'Usuario';

  useEffect(() => {
    if (user?.clienteId) {
      listCuentasDeCliente(user.clienteId)
        .then(res => setCuentas(res.items))
        .catch(() => {});
    }
  }, [user?.clienteId]);

  const saldoTotal = cuentas.reduce((s, c) => s + parseFloat(c.saldo || '0'), 0);

  return (
    <>
      <PageHeader
        title={`Buenos d\u00edas, ${nombre}`}
        subtitle="Esto es lo que pasa en tus cuentas hoy."
        actions={<><Btn>Exportar</Btn><Btn primary onClick={() => onNav('send')}>{Icons.send('#fff')} Enviar dinero</Btn></>}
      />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, marginBottom: 20 }}>
        <div style={{ gridColumn: 'span 2' }}><BalanceHero saldoTotal={saldoTotal} /></div>
        <CardsCard />
      </div>
      <div style={{ marginBottom: 20 }}><QuickActions onNav={onNav} /></div>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 20 }}>
        <AccountsCard cuentas={cuentas} onNav={onNav} />
        <div style={{ gridRow: 'span 2' }}><SpendBreakdown /></div>
        <TransactionsCard />
      </div>
    </>
  );
}
