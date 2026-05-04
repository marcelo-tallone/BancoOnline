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
  BLUE, ORANGE, INK, INK_2, INK_3,
  HAIR, BG, BLUE_SOFT, GREEN, formatARS,
} from '../lib/theme';

export default function NewTransferPage({ onNav }: { onNav: (k: string) => void }) {
  const [from, setFrom] = useState('Cuenta corriente · ARS');
  const [toMode, setToMode] = useState('contact');
  const [recipient, setRecipient] = useState('Sofía M.');
  const [amount, setAmount] = useState('12000');
  const [concept, setConcept] = useState('Reembolso alquiler');
  const [when, setWhen] = useState('now');
  const [speed, setSpeed] = useState('instant');

  const accounts = [
    { n: 'Cuenta corriente · ARS', bal: 843217, c: BLUE },
    { n: 'Caja ahorro · ARS', bal: 1250000, c: ORANGE },
    { n: 'Pagos · ARS', bal: 34020, c: INK_2 },
  ];
  const contacts = [
    { n: 'Sofía M.', iban: '•• 2201', c: ORANGE },
    { n: 'Javier R.', iban: '•• 4470', c: BLUE },
    { n: 'Laura P.', iban: '•• 9912', c: '#7C5CFF' },
    { n: 'Inmob. Centro', iban: '•• 7070', c: '#C59545' },
    { n: 'Marta G.', iban: '•• 1124', c: '#D94C77' },
    { n: 'Carlos D.', iban: '•• 5533', c: GREEN },
  ];

  const amountNum = parseFloat(amount.replace(/\s/g, '')) || 0;
  const commission = speed === 'swift' ? 900 : 0;
  const total = amountNum + commission;

  return (
    <>
      <BackLink onNav={onNav} to="transfers" label="Volver a transferencias" />
      <PageHeader title="Nueva transferencia" subtitle="Enviá dinero a contactos, CBU o entre tus cuentas."
        actions={<><Btn onClick={() => onNav('transfers')}>Cancelar</Btn><Btn primary>{Icons.send('#fff')} Confirmar envío</Btn></>} />

      <StepBar steps={['Desde', 'Destinatario', 'Importe', 'Confirmar']} current={2} />

      <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 1fr', gap: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 24 }}>
            <FieldLabel>Desde la cuenta</FieldLabel>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
              {accounts.map(a => (
                <div key={a.n} onClick={() => setFrom(a.n)} style={{
                  padding: 14, borderRadius: 14, cursor: 'pointer',
                  border: `1.5px solid ${from === a.n ? BLUE : HAIR}`,
                  background: from === a.n ? BLUE_SOFT : '#fff',
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                    <div style={{ width: 30, height: 20, borderRadius: 4, background: a.c }} />
                    <div style={{ fontSize: 11, color: INK_3, fontWeight: 600 }}>•••• 4218</div>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: INK }}>{a.n}</div>
                  <div style={{ fontSize: 12, color: INK_2, fontVariantNumeric: 'tabular-nums', marginTop: 2 }}>{formatARS(a.bal)}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <FieldLabel>Destinatario</FieldLabel>
            </div>
            <div style={{ display: 'flex', gap: 6, marginBottom: 16, background: BG, padding: 4, borderRadius: 12, width: 'fit-content' }}>
              {[
                { k: 'contact', l: 'Contacto' },
                { k: 'cbu', l: 'CBU / CVU' },
                { k: 'own', l: 'Entre mis cuentas' },
              ].map(t => (
                <div key={t.k} onClick={() => setToMode(t.k)} style={{
                  padding: '6px 14px', borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: 'pointer',
                  background: toMode === t.k ? '#fff' : 'transparent',
                  color: toMode === t.k ? INK : INK_3,
                  boxShadow: toMode === t.k ? '0 1px 2px rgba(0,0,0,0.04)' : 'none',
                }}>{t.l}</div>
              ))}
            </div>

            {toMode === 'contact' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                {contacts.map(c => (
                  <div key={c.n} onClick={() => setRecipient(c.n)} style={{
                    padding: 12, borderRadius: 12, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 10,
                    border: `1.5px solid ${recipient === c.n ? BLUE : HAIR}`,
                    background: recipient === c.n ? BLUE_SOFT : '#fff',
                  }}>
                    <div style={{ width: 36, height: 36, borderRadius: 18, background: c.c, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 12 }}>
                      {c.n.split(' ').map(w => w[0]).slice(0, 2).join('')}
                    </div>
                    <div>
                      <div style={{ fontSize: 12, fontWeight: 600, color: INK }}>{c.n}</div>
                      <div style={{ fontSize: 10, color: INK_3, fontFamily: '"SF Mono", Menlo, monospace' }}>{c.iban}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {toMode === 'cbu' && (
              <div style={{ display: 'grid', gap: 12 }}>
                <div>
                  <FieldLabel>Titular</FieldLabel>
                  <TextInput placeholder="Nombre y apellido" />
                </div>
                <div>
                  <FieldLabel>CBU / CVU / Alias</FieldLabel>
                  <TextInput placeholder="0000000000000000000000" mono />
                </div>
                <label style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, color: INK_2, marginTop: 4 }}>
                  <input type="checkbox" style={{ accentColor: BLUE }} /> Guardar como contacto
                </label>
              </div>
            )}

            {toMode === 'own' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                {accounts.filter(a => a.n !== from).map(a => (
                  <div key={a.n} style={{ padding: 14, borderRadius: 14, border: `1.5px solid ${BLUE}`, background: BLUE_SOFT, cursor: 'pointer' }}>
                    <div style={{ width: 30, height: 20, borderRadius: 4, background: a.c, marginBottom: 8 }} />
                    <div style={{ fontSize: 13, fontWeight: 600, color: INK }}>{a.n}</div>
                    <div style={{ fontSize: 11, color: INK_3, marginTop: 2 }}>Destino</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 24 }}>
            <FieldLabel>Importe</FieldLabel>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 14 }}>
              <span style={{ fontSize: 28, fontWeight: 500, color: INK_3 }}>$</span>
              <input value={amount} onChange={(e) => setAmount(e.target.value)}
                style={{ border: 'none', outline: 'none', fontSize: 48, fontWeight: 700, color: INK, letterSpacing: -1.5, fontVariantNumeric: 'tabular-nums', width: 220, background: 'transparent' }} />
            </div>
            <div style={{ marginBottom: 18 }}>
              <FieldLabel>Concepto</FieldLabel>
              <TextInput value={concept} onChange={setConcept} placeholder="Para el destinatario" />
            </div>
            <div style={{ marginBottom: 18 }}>
              <FieldLabel>Velocidad</FieldLabel>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
                {[
                  { k: 'instant', l: 'Instantánea', d: 'Segundos · gratis', c: ORANGE },
                  { k: 'standard', l: 'Estándar', d: '1 día hábil · gratis', c: BLUE },
                  { k: 'swift', l: 'Internacional', d: '2-3 días · $ 900', c: '#7C5CFF' },
                ].map(m => (
                  <div key={m.k} onClick={() => setSpeed(m.k)} style={{
                    padding: 12, borderRadius: 12, cursor: 'pointer',
                    border: `1.5px solid ${speed === m.k ? BLUE : HAIR}`,
                    background: speed === m.k ? BLUE_SOFT : '#fff',
                  }}>
                    <div style={{ width: 8, height: 8, borderRadius: 4, background: m.c, marginBottom: 8 }} />
                    <div style={{ fontSize: 13, fontWeight: 600, color: INK }}>{m.l}</div>
                    <div style={{ fontSize: 11, color: INK_3, marginTop: 2 }}>{m.d}</div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <FieldLabel>Cuándo</FieldLabel>
              <ChipGroup value={when} onChange={setWhen} options={[
                { value: 'now', label: 'Ahora' },
                { value: 'schedule', label: 'Programar' },
                { value: 'recurring', label: 'Recurrente' },
              ]} />
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ background: INK, color: '#fff', borderRadius: 20, padding: 24 }}>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 4 }}>A transferir</div>
            <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1.5, fontVariantNumeric: 'tabular-nums', marginBottom: 20 }}>{formatARS(amountNum)}</div>

            {[
              { l: 'Desde', v: from },
              { l: 'A', v: toMode === 'cbu' ? 'Nuevo CBU' : recipient },
              { l: 'Concepto', v: concept },
              { l: 'Velocidad', v: { instant: 'Instantánea', standard: 'Estándar', swift: 'Internacional' }[speed] ?? '' },
              { l: 'Comisión', v: commission === 0 ? 'Gratis' : formatARS(commission) },
              { l: 'Total cargado', v: formatARS(total), bold: true },
            ].map((r, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderTop: i === 0 ? '1px solid rgba(255,255,255,0.1)' : '0.5px solid rgba(255,255,255,0.08)', fontSize: 13 }}>
                <span style={{ color: 'rgba(255,255,255,0.6)' }}>{r.l}</span>
                <span style={{ fontWeight: 'bold' in r && r.bold ? 700 : 500, fontSize: 'bold' in r && r.bold ? 15 : 13 }}>{r.v}</span>
              </div>
            ))}

            <div style={{ marginTop: 20, padding: '14px 0', borderRadius: 12, background: ORANGE, textAlign: 'center', fontSize: 14, fontWeight: 700, cursor: 'pointer' }}>
              Confirmar y enviar →
            </div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.5)', marginTop: 10, textAlign: 'center' }}>
              Verificaremos con Face ID al confirmar
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
