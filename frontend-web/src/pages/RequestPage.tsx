import { useState } from 'react';
import { Icons } from '../components/Icons';
import PageHeader from '../components/PageHeader';
import Btn from '../components/Btn';
import StepBar from '../components/StepBar';
import BackLink from '../components/BackLink';
import FieldLabel from '../components/FieldLabel';
import TextInput from '../components/TextInput';
import {
  BLUE, ORANGE, INK, INK_2, INK_3,
  HAIR, BG, BLUE_SOFT, GREEN, formatARS,
} from '../lib/theme';

export default function RequestPage({ onNav }: { onNav: (k: string) => void }) {
  const [amount, setAmount] = useState(5000);
  const [from, setFrom] = useState('Sofía M.');
  const [concept, setConcept] = useState('Cena del viernes');
  const [method, setMethod] = useState('link');

  const contacts = [
    { n: 'Sofía M.', tag: 'Familia', c: ORANGE },
    { n: 'Javier R.', tag: 'Amigos', c: BLUE },
    { n: 'Laura P.', tag: 'Amigos', c: '#7C5CFF' },
    { n: 'Carlos D.', tag: 'Amigos', c: GREEN },
  ];

  return (
    <>
      <BackLink onNav={onNav} to="home" label="Volver al inicio" />
      <PageHeader title="Pedir dinero" subtitle="Enviá una solicitud por transferencia o compartí un enlace de cobro."
        actions={<><Btn onClick={() => onNav('home')}>Cancelar</Btn><Btn primary>{Icons.send('#fff')} Enviar solicitud</Btn></>} />

      <StepBar steps={['Importe', 'A quién', 'Revisar']} current={1} />

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 28 }}>
            <FieldLabel>Importe a solicitar</FieldLabel>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 14 }}>
              <div style={{ fontSize: 56, fontWeight: 700, color: INK, letterSpacing: -2, fontVariantNumeric: 'tabular-nums' }}>{formatARS(amount)}</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {[1000, 2500, 5000, 10000, 20000].map(v => (
                <div key={v} onClick={() => setAmount(v)} style={{ padding: '6px 12px', borderRadius: 10, fontSize: 12, fontWeight: 600, cursor: 'pointer', background: amount === v ? BLUE : BG, color: amount === v ? '#fff' : INK_2 }}>{formatARS(v)}</div>
              ))}
            </div>
          </div>

          <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: INK, letterSpacing: -0.2 }}>¿A quién se lo pedís?</div>
              <div onClick={() => onNav('newcontact')} style={{ fontSize: 12, color: BLUE, fontWeight: 600, cursor: 'pointer' }}>+ Nuevo contacto</div>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
              {contacts.map(c => (
                <div key={c.n} onClick={() => setFrom(c.n)} style={{
                  padding: 14, borderRadius: 14, cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                  border: `1.5px solid ${from === c.n ? BLUE : HAIR}`,
                  background: from === c.n ? BLUE_SOFT : '#fff',
                }}>
                  <div style={{ width: 44, height: 44, borderRadius: 22, background: c.c, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 15 }}>
                    {c.n.split(' ').map(w => w[0]).slice(0, 2).join('')}
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: INK, textAlign: 'center' }}>{c.n.split(' ')[0]}</div>
                  <div style={{ fontSize: 10, color: INK_3 }}>{c.tag}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 24 }}>
            <FieldLabel>Concepto</FieldLabel>
            <TextInput value={concept} onChange={setConcept} placeholder="¿Para qué es?" />
            <div style={{ fontSize: 11, color: INK_3, marginTop: 8 }}>Visible para la persona que reciba la solicitud.</div>
          </div>

          <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 24 }}>
            <FieldLabel>Cómo querés enviarlo</FieldLabel>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              {[
                { k: 'link', t: 'Enlace de cobro', d: 'Compartí por WhatsApp, mail o SMS', icon: Icons.share, c: BLUE },
                { k: 'transfer', t: 'Transferencia', d: 'Notificación en su app al instante', icon: Icons.send, c: ORANGE },
                { k: 'qr', t: 'Código QR', d: 'Para cobrar en persona', icon: Icons.card, c: '#7C5CFF' },
                { k: 'phone', t: 'Teléfono', d: 'Solo contactos con móvil', icon: (_c: string) => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M5 4h4l2 5-3 2a12 12 0 006 6l2-3 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" stroke={_c} strokeWidth="1.8" strokeLinejoin="round" /></svg>), c: GREEN },
              ].map(m => (
                <div key={m.k} onClick={() => setMethod(m.k)} style={{
                  padding: 16, borderRadius: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12,
                  border: `1.5px solid ${method === m.k ? BLUE : HAIR}`,
                  background: method === m.k ? BLUE_SOFT : '#fff',
                }}>
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: m.c, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {m.icon('#fff')}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: INK }}>{m.t}</div>
                    <div style={{ fontSize: 11, color: INK_3, marginTop: 1 }}>{m.d}</div>
                  </div>
                  <div style={{ width: 18, height: 18, borderRadius: 9, border: `2px solid ${method === m.k ? BLUE : HAIR}`, background: method === m.k ? BLUE : '#fff' }} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ background: INK, color: '#fff', borderRadius: 20, padding: 24, position: 'sticky', top: 0 }}>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>Resumen</div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 20 }}>Solicitud de cobro</div>
            <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1.5, fontVariantNumeric: 'tabular-nums', marginBottom: 4 }}>{formatARS(amount)}</div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 24 }}>{concept}</div>

            {[
              { l: 'Solicitar a', v: from },
              { l: 'Método', v: { link: 'Enlace', transfer: 'Transferencia', qr: 'QR', phone: 'Teléfono' }[method] ?? '' },
              { l: 'Caduca', v: 'En 7 días' },
              { l: 'Comisión', v: 'Gratis' },
              { l: 'Recordatorio', v: 'En 48 h' },
            ].map((r, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderTop: i === 0 ? '1px solid rgba(255,255,255,0.1)' : '0.5px solid rgba(255,255,255,0.08)', fontSize: 13 }}>
                <span style={{ color: 'rgba(255,255,255,0.6)' }}>{r.l}</span>
                <span style={{ fontWeight: 600 }}>{r.v}</span>
              </div>
            ))}

            <div style={{ marginTop: 20, padding: '14px 0', borderRadius: 12, background: ORANGE, textAlign: 'center', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
              Enviar solicitud →
            </div>
          </div>

          <div style={{ background: BLUE_SOFT, borderRadius: 16, padding: 18, display: 'flex', gap: 12 }}>
            <div style={{ fontSize: 22 }}>💡</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: BLUE, marginBottom: 4 }}>Consejo</div>
              <div style={{ fontSize: 12, color: INK_2, lineHeight: 1.5 }}>
                Con enlace de cobro también pueden pagar personas sin Tallone Bank, por tarjeta o transferencia.
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
