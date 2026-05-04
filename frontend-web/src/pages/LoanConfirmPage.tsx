import PageHeader from '../components/PageHeader';
import Btn from '../components/Btn';
import BackLink from '../components/BackLink';
import FieldLabel from '../components/FieldLabel';
import {
  BLUE, ORANGE, ORANGE_SOFT, INK, INK_2, INK_3,
  HAIR, BG, BLUE_SOFT, GREEN, formatARS,
} from '../lib/theme';

export default function LoanConfirmPage({ onNav }: { onNav: (k: string) => void }) {
  const steps = [
    { t: 'Solicitud enviada', d: 'Hace 2 min', done: true, active: false },
    { t: 'Verificación automática', d: 'En proceso · 30 s', done: true, active: false },
    { t: 'Firma digital', d: 'Pendiente de ti', done: false, active: true },
    { t: 'Ingreso en tu cuenta', d: 'En menos de 2 min', done: false, active: false },
  ];

  return (
    <>
      <BackLink onNav={onNav} to="loan" label="Volver a préstamos" />
      <PageHeader title="Solicitud de préstamo" subtitle="Última firma y el dinero estará en tu cuenta." />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: 20 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 28 }}>
            <FieldLabel>Progreso</FieldLabel>
            <div style={{ position: 'relative', paddingLeft: 28, marginTop: 8 }}>
              <div style={{ position: 'absolute', left: 11, top: 8, bottom: 8, width: 2, background: HAIR }} />
              {steps.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 16, padding: '10px 0', position: 'relative' }}>
                  <div style={{
                    position: 'absolute', left: -28, top: 10,
                    width: 24, height: 24, borderRadius: 12,
                    background: s.done ? GREEN : s.active ? ORANGE : '#fff',
                    border: `2px solid ${s.done ? GREEN : s.active ? ORANGE : HAIR}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}>
                    {s.done && <svg width="12" height="12" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5L20 7" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>}
                    {s.active && <div style={{ width: 8, height: 8, borderRadius: 4, background: ORANGE }} />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: s.done || s.active ? INK : INK_3, letterSpacing: -0.2 }}>{s.t}</div>
                    <div style={{ fontSize: 12, color: INK_3, marginTop: 2 }}>{s.d}</div>
                  </div>
                  {s.active && <div style={{ padding: '4px 10px', borderRadius: 8, background: ORANGE_SOFT, color: ORANGE, fontSize: 11, fontWeight: 600 }}>Acción requerida</div>}
                </div>
              ))}
            </div>
          </div>

          <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 28 }}>
            <FieldLabel>Documento a firmar</FieldLabel>
            <div style={{ padding: 20, borderRadius: 14, border: `1px solid ${HAIR}`, background: BG, display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: 48, height: 60, borderRadius: 6, background: '#fff', border: `1px solid ${HAIR}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: INK_3 }}>PDF</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: INK }}>Contrato de préstamo personal</div>
                <div style={{ fontSize: 12, color: INK_3, marginTop: 2 }}>12 páginas · actualizado hoy</div>
                <div style={{ fontSize: 11, color: BLUE, marginTop: 6, fontWeight: 500, cursor: 'pointer' }}>Leer documento completo →</div>
              </div>
            </div>
            <label style={{ display: 'flex', alignItems: 'flex-start', gap: 10, fontSize: 13, color: INK_2, marginTop: 16, cursor: 'pointer' }}>
              <input type="checkbox" style={{ accentColor: BLUE, marginTop: 2 }} />
              <span>He leído y acepto las <span style={{ color: BLUE, fontWeight: 600 }}>condiciones del contrato</span> y la política de protección de datos.</span>
            </label>

            <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
              <Btn onClick={() => onNav('loan')}>Cancelar solicitud</Btn>
              <div style={{ flex: 1 }} />
              <div style={{ padding: '12px 20px', borderRadius: 12, background: INK, color: '#fff', fontSize: 14, fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 8 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 11c2 0 4-1.8 4-4s-2-4-4-4-4 1.8-4 4 2 4 4 4zm0 2c-3 0-9 1.5-9 5v3h18v-3c0-3.5-6-5-9-5z" fill="#fff" /></svg>
                Firmar con Face ID
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ background: ORANGE, color: '#fff', borderRadius: 20, padding: 24 }}>
            <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.5, opacity: 0.7, marginBottom: 4 }}>Tu préstamo</div>
            <div style={{ fontSize: 42, fontWeight: 700, letterSpacing: -1.2, fontVariantNumeric: 'tabular-nums', marginBottom: 20 }}>{formatARS(1200000)}</div>
            {[
              { l: 'Plazo', v: '36 meses' },
              { l: 'TNA', v: '6,9 %' },
              { l: 'Cuota mensual', v: formatARS(36912) },
              { l: 'Total a devolver', v: formatARS(1328832) },
              { l: 'Primer cobro', v: '1 de mayo' },
            ].map((r, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderTop: i === 0 ? '1px solid rgba(255,255,255,0.18)' : '0.5px solid rgba(255,255,255,0.12)', fontSize: 13 }}>
                <span style={{ opacity: 0.75 }}>{r.l}</span>
                <span style={{ fontWeight: 600 }}>{r.v}</span>
              </div>
            ))}
          </div>

          <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 20 }}>
            <FieldLabel>Ingreso en</FieldLabel>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: 12, borderRadius: 12, background: BG }}>
              <div style={{ width: 30, height: 20, borderRadius: 4, background: BLUE }} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: INK }}>Cuenta corriente · ARS</div>
                <div style={{ fontSize: 11, color: INK_3, fontFamily: '"SF Mono", Menlo, monospace' }}>•• 4218</div>
              </div>
              <div style={{ fontSize: 12, color: BLUE, fontWeight: 600, cursor: 'pointer' }}>Cambiar</div>
            </div>
          </div>

          <div style={{ background: BLUE_SOFT, borderRadius: 16, padding: 16, display: 'flex', gap: 10 }}>
            <div style={{ fontSize: 20 }}>🛡️</div>
            <div style={{ fontSize: 12, color: INK_2, lineHeight: 1.5 }}>
              Podés cancelar este préstamo sin penalización durante los primeros 14 días naturales.
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
