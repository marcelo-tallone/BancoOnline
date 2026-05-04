import { useState } from 'react';
import { Icons } from '../components/Icons';
import PageHeader from '../components/PageHeader';
import Btn from '../components/Btn';
import {
  BLUE, BLUE_DARK, BLUE_SOFT, ORANGE, INK, INK_2, INK_3,
  HAIR, BG, RED, GREEN, formatARS,
} from '../lib/theme';

function BigCard({ variant = 'blue', num = '4218', name = 'TITULAR', frozen = false, type = 'Visa D\u00e9bito' }: {
  variant?: string; num?: string; name?: string; frozen?: boolean; type?: string;
}) {
  const grad = variant === 'blue'
    ? `linear-gradient(135deg, ${BLUE} 0%, ${BLUE_DARK} 60%, #062878 100%)`
    : variant === 'orange'
    ? `linear-gradient(135deg, ${ORANGE} 0%, #E84A1C 100%)`
    : `linear-gradient(135deg, #1E2433 0%, #0E1A2B 100%)`;
  const shadow = variant === 'blue' ? 'rgba(10,92,255,0.25)' : variant === 'orange' ? 'rgba(255,107,53,0.25)' : 'rgba(0,0,0,0.25)';

  return (
    <div style={{
      height: 220, borderRadius: 20, padding: 22, color: '#fff',
      background: grad, position: 'relative', overflow: 'hidden',
      boxShadow: `0 20px 40px ${shadow}`,
      filter: frozen ? 'saturate(0.4) brightness(1.05)' : 'none',
    }}>
      <div style={{ position: 'absolute', top: -80, right: -80, width: 220, height: 220, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.12)' }} />
      <div style={{ position: 'absolute', bottom: -100, right: -40, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.15), transparent 70%)' }} />
      {frozen && (
        <div style={{ position: 'absolute', top: 16, right: 16, padding: '4px 10px', borderRadius: 10, background: 'rgba(255,255,255,0.2)', fontSize: 11, fontWeight: 700, letterSpacing: 0.4, textTransform: 'uppercase', backdropFilter: 'blur(4px)' }}>Congelada</div>
      )}
      <div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.65)' }}>{type}</div>
        <div style={{ fontSize: 15, fontWeight: 600 }}>Banco Online</div>
      </div>
      <div style={{ position: 'absolute', bottom: 22, left: 22, right: 22 }}>
        <div style={{ fontFamily: '"SF Mono", Menlo, monospace', fontSize: 18, letterSpacing: 2, marginBottom: 14 }}>&bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; &bull;&bull;&bull;&bull; {num}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.55)', textTransform: 'uppercase', letterSpacing: 0.8 }}>Titular</div>
            <div style={{ fontSize: 13, fontWeight: 500 }}>{name}</div>
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, fontStyle: 'italic', letterSpacing: -0.5 }}>VISA</div>
        </div>
      </div>
    </div>
  );
}

export default function CardsPage({ onNav }: { onNav: (k: string) => void }) {
  const [sel, setSel] = useState(0);
  const cards = [
    { variant: 'blue', num: '4218', type: 'Visa D\u00e9bito', name: 'D\u00e9bito', status: 'Activa' },
    { variant: 'orange', num: '9021', type: 'Visa Cr\u00e9dito', name: 'Cr\u00e9dito', status: 'Activa' },
    { variant: 'dark', num: '7744', type: 'Virtual', name: 'Tarjeta virtual', status: 'Congelada', frozen: true },
  ];
  const cur = cards[sel];
  const toggles = [
    { label: 'Compras online', desc: 'Permitir pagos por internet', on: true },
    { label: 'Pago sin contacto', desc: 'Permitir contactless y Apple Pay', on: true },
    { label: 'Pagos en el extranjero', desc: 'Fuera del pa\u00eds', on: false },
    { label: 'Sacar dinero en cajero', desc: 'Permitir extracciones ATM', on: true },
    { label: 'Pagos recurrentes', desc: 'Suscripciones y d\u00e9bitos autom\u00e1ticos', on: true },
  ];
  const recent = [
    { m: 'Tienda Online', cat: 'Compras', d: 'Hoy \u00b7 14:22', a: -6840, icon: Icons.cart, bg: '#7C5CFF' },
    { m: 'Cafeter\u00eda Central', cat: 'Alimentaci\u00f3n', d: 'Ayer \u00b7 08:12', a: -380, icon: Icons.coffee, bg: '#8B5E3C' },
    { m: 'Netflix', cat: 'Suscripci\u00f3n', d: '16 abr', a: -1599, icon: Icons.netflix, bg: RED },
    { m: 'Supermercado', cat: 'Alimentaci\u00f3n', d: '15 abr', a: -7230, icon: Icons.cart, bg: '#7C5CFF' },
  ];

  return (
    <>
      <PageHeader title="Tarjetas" subtitle="Gestion\u00e1 tus tarjetas f\u00edsicas y virtuales."
        actions={<><Btn onClick={() => onNav('activatecard')}>Activar tarjeta</Btn><Btn primary onClick={() => onNav('newcard')}>{Icons.plus('#fff')} Nueva tarjeta</Btn></>} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 20 }}>
        <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 24 }}>
          <div style={{ fontSize: 17, fontWeight: 700, color: INK, marginBottom: 16, letterSpacing: -0.3 }}>Tus tarjetas ({cards.length})</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {cards.map((c, i) => (
              <div key={i} onClick={() => setSel(i)} style={{
                padding: 12, borderRadius: 14, display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer',
                border: `1.5px solid ${sel === i ? BLUE : HAIR}`,
                background: sel === i ? BLUE_SOFT : '#fff',
              }}>
                <div style={{ width: 52, height: 36, borderRadius: 6, background: c.variant === 'blue' ? BLUE : c.variant === 'orange' ? ORANGE : INK, filter: c.frozen ? 'saturate(0.3)' : 'none' }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600, color: INK, letterSpacing: -0.2 }}>{c.name}</div>
                  <div style={{ fontSize: 12, color: INK_3, fontFamily: '"SF Mono", Menlo, monospace' }}>&bull;&bull;&bull;&bull; {c.num}</div>
                </div>
                <div style={{ padding: '3px 9px', borderRadius: 8, background: c.frozen ? '#E8EBF0' : 'rgba(26,160,109,0.12)', color: c.frozen ? INK_2 : GREEN, fontSize: 11, fontWeight: 600 }}>{c.status}</div>
              </div>
            ))}
          </div>
        </div>
        <div><BigCard {...cur} /></div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20, marginBottom: 20 }}>
        <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, overflow: 'hidden' }}>
          <div style={{ padding: '20px 24px', borderBottom: `1px solid ${HAIR}` }}>
            <div style={{ fontSize: 17, fontWeight: 700, color: INK, letterSpacing: -0.3 }}>Movimientos &middot; &bull;&bull;&bull;&bull; {cur.num}</div>
            <div style={{ fontSize: 12, color: INK_3, marginTop: 2 }}>&Uacute;ltimas operaciones con esta tarjeta</div>
          </div>
          {recent.map((r, i) => (
            <div key={i} style={{
              display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 16,
              padding: '14px 24px', alignItems: 'center', borderTop: i === 0 ? 'none' : `0.5px solid ${HAIR}`,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: r.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{r.icon('#fff')}</div>
                <div style={{ fontSize: 14, fontWeight: 600, color: INK }}>{r.m}</div>
              </div>
              <div style={{ fontSize: 12, color: INK_2, padding: '3px 10px', borderRadius: 8, background: BG, justifySelf: 'start' }}>{r.cat}</div>
              <div style={{ fontSize: 13, color: INK_2 }}>{r.d}</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: INK, textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{formatARS(r.a, true)}</div>
            </div>
          ))}
        </div>

        <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 20 }}>
          <div style={{ fontSize: 17, fontWeight: 700, color: INK, marginBottom: 4, letterSpacing: -0.3 }}>Controles</div>
          <div style={{ fontSize: 12, color: INK_3, marginBottom: 16 }}>Ajust\u00e1 los permisos de esta tarjeta</div>
          {toggles.map((t, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderTop: i === 0 ? 'none' : `0.5px solid ${HAIR}` }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: INK }}>{t.label}</div>
                <div style={{ fontSize: 11, color: INK_3, marginTop: 1 }}>{t.desc}</div>
              </div>
              <div style={{ width: 40, height: 24, borderRadius: 12, background: t.on ? BLUE : HAIR, padding: 2, display: 'flex', justifyContent: t.on ? 'flex-end' : 'flex-start' }}>
                <div style={{ width: 20, height: 20, borderRadius: 10, background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
              </div>
            </div>
          ))}
          <div style={{ marginTop: 16, padding: '10px 12px', borderRadius: 10, background: 'rgba(217,76,76,0.08)', color: RED, fontSize: 13, fontWeight: 600, textAlign: 'center', cursor: 'pointer' }}>Congelar tarjeta</div>
        </div>
      </div>
    </>
  );
}
