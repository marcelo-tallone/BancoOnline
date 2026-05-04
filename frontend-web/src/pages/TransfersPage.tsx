import { useState } from 'react';
import { Icons } from '../components/Icons';
import PageHeader from '../components/PageHeader';
import Btn from '../components/Btn';
import {
  BLUE, BLUE_SOFT, ORANGE, ORANGE_SOFT, INK, INK_2, INK_3,
  HAIR, BG, GREEN, formatARS,
} from '../lib/theme';

export default function TransfersPage({ onNav }: { onNav: (k: string) => void }) {
  const contacts = [
    { n: 'Sof\u00eda M.', iban: '\u2022\u2022 2201', tag: 'Familia', color: ORANGE, fav: true },
    { n: 'Javier R.', iban: '\u2022\u2022 4470', tag: 'Amigos', color: BLUE, fav: true },
    { n: 'Laura P.', iban: '\u2022\u2022 9912', tag: 'Amigos', color: '#7C5CFF' },
    { n: 'Acme SA', iban: '\u2022\u2022 0088', tag: 'Trabajo', color: INK_2 },
    { n: 'Carlos D.', iban: '\u2022\u2022 5533', tag: 'Amigos', color: GREEN },
    { n: 'Inmob. Centro', iban: '\u2022\u2022 7070', tag: 'Servicios', color: '#C59545' },
    { n: 'Marta G.', iban: '\u2022\u2022 1124', tag: 'Familia', color: '#D94C77' },
    { n: 'FitPass', iban: '\u2022\u2022 3456', tag: 'Servicios', color: '#1AA0C2' },
  ];
  const transfers = [
    { who: 'Alquiler', to: 'Inmob. Centro', dir: 'out', date: 'Hoy \u00b7 09:02', status: 'Completada', method: 'Transferencia', ref: 'TRF-90211', a: -89000 },
    { who: 'Cena viernes', to: 'Sof\u00eda M.', dir: 'out', date: 'Hoy \u00b7 21:44', status: 'En curso', method: 'Transferencia', ref: 'TRF-90244', a: -4000 },
    { who: 'Ingreso', to: 'Acme SA', dir: 'in', date: 'Ayer \u00b7 09:00', status: 'Completada', method: 'Transferencia', ref: 'TRF-90190', a: 284000 },
    { who: 'Devoluci\u00f3n', to: 'Laura P.', dir: 'out', date: '19 abr', status: 'Completada', method: 'Transferencia', ref: 'TRF-90091', a: -12000 },
    { who: 'Gimnasio abril', to: 'FitPass', dir: 'out', date: '15 abr', status: 'Completada', method: 'D\u00e9bito autom\u00e1tico', ref: 'DOM-30008', a: -3990 },
  ];
  const tags = ['Todos', 'Favoritos', 'Familia', 'Amigos', 'Trabajo', 'Servicios'];
  const [tag, setTag] = useState('Todos');
  const filtered = contacts.filter(c => tag === 'Todos' || (tag === 'Favoritos' ? c.fav : c.tag === tag));

  return (
    <>
      <PageHeader title="Transferencias" subtitle="Contactos, movimientos y env\u00edos programados."
        actions={<><Btn>Importar contactos</Btn><Btn primary onClick={() => onNav('newtransfer')}>{Icons.send('#fff')} Nueva transferencia</Btn></>} />

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 20 }}>
        {[
          { l: 'Este mes', v: formatARS(294010), d: '18 env\u00edos', c: BLUE },
          { l: 'Recibido', v: formatARS(288500), d: '2 ingresos', c: GREEN },
          { l: 'Ahorro en comisiones', v: formatARS(1240), d: 'vs. otros bancos', c: ORANGE },
          { l: 'Contactos', v: String(contacts.length), d: '2 favoritos', c: INK },
        ].map((s, i) => (
          <div key={i} style={{ background: '#fff', borderRadius: 16, border: `1px solid ${HAIR}`, padding: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
              <div style={{ width: 8, height: 8, borderRadius: 4, background: s.c }} />
              <div style={{ fontSize: 12, color: INK_3, fontWeight: 600 }}>{s.l}</div>
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: INK, letterSpacing: -0.4, fontVariantNumeric: 'tabular-nums' }}>{s.v}</div>
            <div style={{ fontSize: 11, color: INK_3, marginTop: 2 }}>{s.d}</div>
          </div>
        ))}
      </div>

      <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, overflow: 'hidden', marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', borderBottom: `1px solid ${HAIR}` }}>
          <div>
            <div style={{ fontSize: 17, fontWeight: 700, color: INK, letterSpacing: -0.3 }}>Todas las transferencias</div>
            <div style={{ fontSize: 12, color: INK_3, marginTop: 2 }}>Historial completo</div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            {['Todas', 'Enviadas', 'Recibidas', 'Programadas'].map((t, i) => (
              <div key={t} style={{ padding: '6px 12px', borderRadius: 8, fontSize: 12, fontWeight: 600, background: i === 0 ? BLUE_SOFT : BG, color: i === 0 ? BLUE : INK_2, cursor: 'pointer' }}>{t}</div>
            ))}
          </div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr 1fr 1.2fr 1fr 32px', gap: 16, padding: '10px 24px', fontSize: 11, fontWeight: 700, color: INK_3, textTransform: 'uppercase', letterSpacing: 0.4, background: BG }}>
          <div>Concepto</div><div>Estado</div><div>Fecha</div><div>M\u00e9todo</div><div style={{ textAlign: 'right' }}>Importe</div><div />
        </div>
        {transfers.map((r, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '2.2fr 1fr 1fr 1.2fr 1fr 32px', gap: 16, padding: '14px 24px', alignItems: 'center', borderTop: `0.5px solid ${HAIR}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: r.dir === 'in' ? GREEN : BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {r.dir === 'in' ? Icons.arrDown('#fff') : Icons.send('#fff')}
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: INK }}>{r.who}</div>
                <div style={{ fontSize: 11, color: INK_3 }}>{r.dir === 'in' ? 'De: ' : 'A: '}{r.to}</div>
              </div>
            </div>
            <div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '3px 10px', borderRadius: 8, background: r.status === 'Completada' ? 'rgba(26,160,109,0.12)' : ORANGE_SOFT, color: r.status === 'Completada' ? GREEN : ORANGE, fontSize: 11, fontWeight: 600 }}>
                <div style={{ width: 6, height: 6, borderRadius: 3, background: r.status === 'Completada' ? GREEN : ORANGE }} />
                {r.status}
              </div>
            </div>
            <div style={{ fontSize: 13, color: INK_2 }}>{r.date}</div>
            <div>
              <div style={{ fontSize: 13, color: INK_2 }}>{r.method}</div>
              <div style={{ fontSize: 11, color: INK_3, fontFamily: '"SF Mono", Menlo, monospace' }}>{r.ref}</div>
            </div>
            <div style={{ fontSize: 15, fontWeight: 600, color: r.a >= 0 ? GREEN : INK, fontVariantNumeric: 'tabular-nums', textAlign: 'right' }}>{formatARS(r.a, true)}</div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>{Icons.more()}</div>
          </div>
        ))}
        <div style={{ padding: '14px 24px', textAlign: 'center', fontSize: 13, color: BLUE, fontWeight: 500, borderTop: `0.5px solid ${HAIR}`, background: BG, cursor: 'pointer' }}>
          Ver historial completo \u2192
        </div>
      </div>

      <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 24, marginBottom: 20 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 17, fontWeight: 700, color: INK, letterSpacing: -0.3 }}>Contactos</div>
            <div style={{ fontSize: 12, color: INK_3, marginTop: 2 }}>Envi\u00e1 dinero con un clic</div>
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <Btn primary onClick={() => onNav('newcontact')}>{Icons.plus('#fff')} A\u00f1adir contacto</Btn>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
          {tags.map(t => (
            <div key={t} onClick={() => setTag(t)} style={{
              padding: '6px 12px', borderRadius: 16, fontSize: 12, fontWeight: 600, cursor: 'pointer',
              border: `1px solid ${tag === t ? BLUE : HAIR}`,
              background: tag === t ? BLUE_SOFT : '#fff',
              color: tag === t ? BLUE : INK_2,
            }}>{t}</div>
          ))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 12 }}>
          <div onClick={() => onNav('newcontact')} style={{ padding: 16, borderRadius: 14, border: `1.5px dashed ${HAIR}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer', background: BG, minHeight: 128 }}>
            <div style={{ width: 44, height: 44, borderRadius: 22, background: BLUE_SOFT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {Icons.plus(BLUE)}
            </div>
            <div style={{ fontSize: 13, fontWeight: 600, color: BLUE }}>A\u00f1adir contacto</div>
          </div>
          {filtered.map((c, i) => (
            <div key={i} style={{ padding: 16, borderRadius: 14, border: `1px solid ${HAIR}`, background: '#fff', position: 'relative', cursor: 'pointer' }}>
              {c.fav && (
                <div style={{ position: 'absolute', top: 10, right: 10 }}>
                  <svg width="14" height="14" viewBox="0 0 24 24"><path d="M12 3l2.8 6 6.2.6-4.7 4.3 1.4 6.1L12 17l-5.7 3 1.4-6.1L3 9.6 9.2 9z" fill={ORANGE} /></svg>
                </div>
              )}
              <div style={{ width: 48, height: 48, borderRadius: 24, background: c.color, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 16, marginBottom: 10 }}>
                {c.n.split(' ').map(w => w[0]).slice(0, 2).join('')}
              </div>
              <div style={{ fontSize: 14, fontWeight: 600, color: INK, letterSpacing: -0.1 }}>{c.n}</div>
              <div style={{ fontSize: 11, color: INK_3, fontFamily: '"SF Mono", Menlo, monospace', marginTop: 2 }}>{c.iban}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
                <div style={{ padding: '3px 8px', borderRadius: 6, background: BG, fontSize: 10, color: INK_2, fontWeight: 600 }}>{c.tag}</div>
                <div onClick={(e) => { e.stopPropagation(); onNav('send'); }} style={{ padding: '4px 10px', borderRadius: 8, background: BLUE, color: '#fff', fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>Enviar</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
