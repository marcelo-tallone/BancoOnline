import { useState } from 'react';
import { Icons } from '../components/Icons';
import PageHeader from '../components/PageHeader';
import Btn from '../components/Btn';
import StepBar from '../components/StepBar';
import BackLink from '../components/BackLink';
import FieldLabel from '../components/FieldLabel';
import {
  BLUE, ORANGE, ORANGE_SOFT, INK, INK_3,
  HAIR, BLUE_SOFT, GREEN,
} from '../lib/theme';

export default function ActivateCardPage({ onNav }: { onNav: (k: string) => void }) {
  const [step, setStep] = useState(1);
  const [digits, setDigits] = useState(['', '', '', '']);
  const [pin, setPin] = useState(['', '', '', '']);

  const renderBoxes = (arr: string[], mask: boolean) => (
    <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
      {arr.map((v, i) => (
        <div key={i} style={{
          width: 58, height: 68, borderRadius: 12, border: `1.5px solid ${v ? BLUE : HAIR}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 26, fontWeight: 700, color: INK, fontFamily: '"SF Mono", Menlo, monospace',
          background: v ? BLUE_SOFT : '#fff',
        }}>{v ? (mask ? '•' : v) : ''}</div>
      ))}
    </div>
  );

  const fillRandom = (setter: (v: string[]) => void) => {
    setter(Array.from({ length: 4 }, () => String(Math.floor(Math.random() * 10))));
  };

  return (
    <>
      <BackLink onNav={onNav} to="cards" label="Volver a tarjetas" />
      <PageHeader title="Activar tarjeta" subtitle="Introducí los últimos dígitos y creá tu PIN." />

      <StepBar steps={['Últimos 4 dígitos', 'Crear PIN', 'Listo']} current={step - 1} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: 20 }}>
        <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 48, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
          {step === 1 && (
            <>
              <div style={{ width: 72, height: 72, borderRadius: 36, background: BLUE_SOFT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {Icons.card(BLUE)}
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: INK, letterSpacing: -0.4 }}>Últimos 4 dígitos</div>
                <div style={{ fontSize: 13, color: INK_3, marginTop: 6 }}>Los encontrarás impresos en el anverso de la tarjeta.</div>
              </div>
              {renderBoxes(digits, false)}
              <Btn onClick={() => fillRandom(setDigits)}>Simular lectura</Btn>
              <div onClick={() => setStep(2)} style={{ padding: '12px 32px', borderRadius: 12, background: BLUE, color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Continuar →</div>
            </>
          )}

          {step === 2 && (
            <>
              <div style={{ width: 72, height: 72, borderRadius: 36, background: ORANGE_SOFT, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none"><rect x="5" y="11" width="14" height="10" rx="2" stroke={ORANGE} strokeWidth="2" /><path d="M8 11V7a4 4 0 118 0v4" stroke={ORANGE} strokeWidth="2" strokeLinecap="round" /></svg>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: INK, letterSpacing: -0.4 }}>Creá tu PIN</div>
                <div style={{ fontSize: 13, color: INK_3, marginTop: 6 }}>4 dígitos que usarás para pagar y retirar efectivo.</div>
              </div>
              {renderBoxes(pin, true)}
              <Btn onClick={() => fillRandom(setPin)}>Generar PIN seguro</Btn>
              <div onClick={() => setStep(3)} style={{ padding: '12px 32px', borderRadius: 12, background: BLUE, color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Confirmar PIN →</div>
              <div style={{ fontSize: 11, color: INK_3, textAlign: 'center', maxWidth: 320 }}>Evitá fechas, secuencias (1234) o repeticiones. Nunca lo compartas con nadie.</div>
            </>
          )}

          {step === 3 && (
            <>
              <div style={{ width: 80, height: 80, borderRadius: 40, background: GREEN, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L20 7" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: INK, letterSpacing: -0.4 }}>Tarjeta activada</div>
                <div style={{ fontSize: 14, color: INK_3, marginTop: 8, maxWidth: 360 }}>Ya podés usarla para pagos en tiendas, web y extracciones en cajero.</div>
              </div>
              <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
                <Btn onClick={() => onNav('cards')}>Ir a tarjetas</Btn>
                <div onClick={() => onNav('home')} style={{ padding: '12px 24px', borderRadius: 12, background: BLUE, color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer' }}>Volver al inicio</div>
              </div>
            </>
          )}
        </div>

        <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 24 }}>
          <FieldLabel>Tarjeta a activar</FieldLabel>
          <div style={{ aspectRatio: '1.586', background: BLUE, borderRadius: 16, padding: 20, color: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: '0 16px 32px rgba(43,98,217,0.25)' }}>
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: 1, opacity: 0.7 }}>TALLONE BANK</div>
              <div style={{ fontSize: 15, fontWeight: 700, marginTop: 4 }}>Viajes · Física</div>
            </div>
            <div>
              <div style={{ fontFamily: '"SF Mono", Menlo, monospace', fontSize: 16, letterSpacing: 2 }}>•••• •••• •••• {digits.join('') || '0000'}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, fontSize: 11, opacity: 0.7 }}>
                <span>MARCELO TALLONE</span><span>04/29</span>
              </div>
            </div>
          </div>

          <div style={{ marginTop: 20 }}>
            <FieldLabel>¿No encontrás tu tarjeta?</FieldLabel>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13 }}>
              <div style={{ color: BLUE, cursor: 'pointer', fontWeight: 500 }}>Solicitar reposición</div>
              <div style={{ color: BLUE, cursor: 'pointer', fontWeight: 500 }}>Declarar como robada</div>
              <div style={{ color: BLUE, cursor: 'pointer', fontWeight: 500 }}>Hablar con un agente</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
