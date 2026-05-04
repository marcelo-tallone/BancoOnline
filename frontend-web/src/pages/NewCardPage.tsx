import { useState } from 'react';
import { Icons } from '../components/Icons';
import PageHeader from '../components/PageHeader';
import Btn from '../components/Btn';
import StepBar from '../components/StepBar';
import BackLink from '../components/BackLink';
import FieldLabel from '../components/FieldLabel';
import TextInput from '../components/TextInput';
import ChipGroup from '../components/ChipGroup';
import {
  BLUE, ORANGE, INK, INK_3,
  HAIR, BLUE_SOFT, GREEN, formatARS,
} from '../lib/theme';

export default function NewCardPage({ onNav }: { onNav: (k: string) => void }) {
  const [type, setType] = useState('virtual');
  const [design, setDesign] = useState('blue');
  const [name, setName] = useState('Viajes');
  const [limit, setLimit] = useState(150000);
  const [currency, setCurrency] = useState('ARS');

  const designs: Record<string, string> = {
    blue: BLUE,
    orange: ORANGE,
    dark: INK,
    purple: '#7C5CFF',
    green: GREEN,
  };

  return (
    <>
      <BackLink onNav={onNav} to="cards" label="Volver a tarjetas" />
      <PageHeader title="Nueva tarjeta" subtitle="Creá una tarjeta virtual al instante o solicitá una física."
        actions={<><Btn onClick={() => onNav('cards')}>Cancelar</Btn><Btn primary>{Icons.plus('#fff')} Crear tarjeta</Btn></>} />

      <StepBar steps={['Tipo', 'Diseño', 'Límites', 'Confirmar']} current={2} />

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 24 }}>
            <FieldLabel>Tipo de tarjeta</FieldLabel>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
              {[
                { k: 'virtual', t: 'Virtual', d: 'Lista en segundos · gratis', c: BLUE, tag: 'Inmediata' },
                { k: 'physical', t: 'Física', d: 'Entrega en 3-5 días · $ 4.900', c: ORANGE, tag: '1 gratis al año' },
                { k: 'disposable', t: 'De un solo uso', d: 'Se destruye tras usarse · gratis', c: '#7C5CFF', tag: 'Máx. seguridad' },
                { k: 'kids', t: 'Para menores', d: 'Supervisada por un titular', c: GREEN, tag: 'Nuevo' },
              ].map(t => (
                <div key={t.k} onClick={() => setType(t.k)} style={{
                  padding: 16, borderRadius: 14, cursor: 'pointer', position: 'relative',
                  border: `1.5px solid ${type === t.k ? BLUE : HAIR}`,
                  background: type === t.k ? BLUE_SOFT : '#fff',
                }}>
                  <div style={{ position: 'absolute', top: 12, right: 12, fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 6, background: t.c, color: '#fff' }}>{t.tag}</div>
                  <div style={{ width: 48, height: 32, borderRadius: 6, background: t.c, marginBottom: 12 }} />
                  <div style={{ fontSize: 15, fontWeight: 700, color: INK, letterSpacing: -0.2 }}>{t.t}</div>
                  <div style={{ fontSize: 12, color: INK_3, marginTop: 2 }}>{t.d}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 24 }}>
            <FieldLabel>Diseño</FieldLabel>
            <div style={{ display: 'flex', gap: 12 }}>
              {Object.entries(designs).map(([k, c]) => (
                <div key={k} onClick={() => setDesign(k)} style={{
                  width: 92, height: 58, borderRadius: 8, background: c, cursor: 'pointer',
                  border: design === k ? `3px solid ${INK}` : '3px solid transparent',
                  boxShadow: design === k ? '0 4px 12px rgba(0,0,0,0.15)' : 'none',
                }} />
              ))}
            </div>
          </div>

          <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 24 }}>
            <div style={{ marginBottom: 18 }}>
              <FieldLabel>Nombre de la tarjeta</FieldLabel>
              <TextInput value={name} onChange={setName} placeholder="p. ej. Viajes, Suscripciones" />
            </div>
            <div style={{ marginBottom: 18 }}>
              <FieldLabel>Divisa</FieldLabel>
              <ChipGroup value={currency} onChange={setCurrency} options={['ARS', 'USD', 'EUR']} />
            </div>
            <div>
              <FieldLabel>Límite mensual: {formatARS(limit)}</FieldLabel>
              <input type="range" min={10000} max={1000000} step={10000} value={limit} onChange={(e) => setLimit(+e.target.value)}
                style={{ width: '100%', accentColor: BLUE }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: INK_3, marginTop: 6 }}>
                <span>{formatARS(10000)}</span><span>{formatARS(1000000)}</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 24 }}>
            <FieldLabel>Vista previa</FieldLabel>
            <div style={{
              aspectRatio: '1.586', background: designs[design], borderRadius: 18, padding: 22,
              display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
              color: '#fff', position: 'relative', overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(0,0,0,0.12)',
            }}>
              <div style={{ position: 'absolute', top: -40, right: -40, width: 160, height: 160, borderRadius: 80, background: 'rgba(255,255,255,0.08)' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative' }}>
                <div>
                  <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, opacity: 0.7 }}>TALLONE BANK</div>
                  <div style={{ fontSize: 15, fontWeight: 700, marginTop: 4 }}>{name}</div>
                </div>
                <div style={{ fontSize: 10, fontWeight: 600, padding: '3px 8px', borderRadius: 5, background: 'rgba(255,255,255,0.18)', textTransform: 'uppercase' }}>
                  {{ virtual: 'Virtual', physical: 'Física', disposable: 'Single', kids: 'Kids' }[type]}
                </div>
              </div>
              <div>
                <div style={{ fontFamily: '"SF Mono", Menlo, monospace', fontSize: 17, letterSpacing: 2, opacity: 0.95 }}>•••• •••• •••• 0000</div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontSize: 11, opacity: 0.7 }}>
                  <span>MARCELO TALLONE</span>
                  <span>00/00</span>
                </div>
              </div>
            </div>
          </div>

          <div style={{ background: INK, color: '#fff', borderRadius: 20, padding: 22 }}>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 12 }}>Resumen</div>
            {[
              { l: 'Tipo', v: { virtual: 'Virtual', physical: 'Física', disposable: 'Un uso', kids: 'Menores' }[type] ?? '' },
              { l: 'Diseño', v: design[0].toUpperCase() + design.slice(1) },
              { l: 'Divisa', v: currency },
              { l: 'Límite', v: `${formatARS(limit)}/mes` },
              { l: 'Coste', v: type === 'physical' ? '$ 4.900' : 'Gratis' },
            ].map((r, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderTop: i === 0 ? '1px solid rgba(255,255,255,0.1)' : '0.5px solid rgba(255,255,255,0.08)', fontSize: 13 }}>
                <span style={{ color: 'rgba(255,255,255,0.6)' }}>{r.l}</span>
                <span style={{ fontWeight: 600 }}>{r.v}</span>
              </div>
            ))}
            <div style={{ marginTop: 16, padding: '12px 0', borderRadius: 12, background: ORANGE, textAlign: 'center', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
              Crear tarjeta →
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
