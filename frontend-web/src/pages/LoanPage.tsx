import { useState } from 'react';
import PageHeader from '../components/PageHeader';
import {
  BLUE, BLUE_SOFT, ORANGE, INK, INK_2, INK_3,
  HAIR, BG, formatARS,
} from '../lib/theme';

export default function LoanPage({ onNav }: { onNav: (k: string) => void }) {
  const [amount, setAmount] = useState(1200000);
  const [months, setMonths] = useState(36);
  const rate = 0.069;
  const monthly = ((amount * rate / 12) / (1 - Math.pow(1 + rate / 12, -months)));
  const total = monthly * months;

  return (
    <>
      <PageHeader title="Pr\u00e9stamos" subtitle="Ped\u00ed hasta $6.000.000 con respuesta en minutos." />

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 20, marginBottom: 20 }}>
        <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 28 }}>
          <div style={{ fontSize: 17, fontWeight: 700, color: INK, letterSpacing: -0.3, marginBottom: 2 }}>Simulador</div>
          <div style={{ fontSize: 12, color: INK_3, marginBottom: 24 }}>Ajust\u00e1 importe y plazo para ver tu cuota.</div>

          <div style={{ marginBottom: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <div style={{ fontSize: 13, color: INK_2, fontWeight: 500 }}>Importe</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: INK, fontVariantNumeric: 'tabular-nums' }}>{formatARS(amount)}</div>
            </div>
            <input type="range" min="100000" max="6000000" step="50000" value={amount} onChange={e => setAmount(+e.target.value)} style={{ width: '100%', accentColor: BLUE }} />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: INK_3, marginTop: 4 }}>
              <span>{formatARS(100000)}</span><span>{formatARS(6000000)}</span>
            </div>
          </div>

          <div style={{ marginBottom: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
              <div style={{ fontSize: 13, color: INK_2, fontWeight: 500 }}>Plazo</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: INK }}>{months} meses</div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {[12, 24, 36, 48, 60, 72].map(m => (
                <div key={m} onClick={() => setMonths(m)} style={{
                  flex: 1, textAlign: 'center', padding: '10px 0', borderRadius: 10,
                  border: `1.5px solid ${months === m ? BLUE : HAIR}`,
                  background: months === m ? BLUE_SOFT : '#fff',
                  color: months === m ? BLUE : INK_2,
                  fontSize: 13, fontWeight: 600, cursor: 'pointer',
                }}>{m}</div>
              ))}
            </div>
          </div>

          <div style={{ fontSize: 11, fontWeight: 700, color: INK_3, textTransform: 'uppercase', letterSpacing: 0.4, marginBottom: 8 }}>\u00bfPara qu\u00e9 lo necesit\u00e1s?</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['Auto', 'Reforma', 'Estudios', 'Viaje', 'Consolidar deuda', 'Otro'].map((x, i) => (
              <div key={x} style={{
                padding: '8px 14px', borderRadius: 18,
                border: `1px solid ${i === 0 ? BLUE : HAIR}`,
                background: i === 0 ? BLUE_SOFT : '#fff',
                color: i === 0 ? BLUE : INK_2,
                fontSize: 13, fontWeight: 500,
              }}>{x}</div>
            ))}
          </div>
        </div>

        <div style={{ borderRadius: 20, padding: 28, color: '#fff', background: `linear-gradient(135deg, ${ORANGE} 0%, #E84A1C 100%)`, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -60, right: -60, width: 200, height: 200, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.15)' }} />
          <div style={{ position: 'absolute', bottom: -100, right: -60, width: 240, height: 240, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
          <div style={{ padding: '4px 10px', borderRadius: 10, background: 'rgba(255,255,255,0.22)', fontSize: 11, fontWeight: 700, letterSpacing: 0.4, textTransform: 'uppercase', display: 'inline-block', marginBottom: 16 }}>Preaprobado</div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.8)', marginBottom: 4 }}>Tu cuota mensual</div>
          <div style={{ fontSize: 48, fontWeight: 700, letterSpacing: -1.4, lineHeight: 1, fontVariantNumeric: 'tabular-nums', marginBottom: 18 }}>
            {formatARS(Math.round(monthly))}
          </div>
          <div style={{ display: 'flex', gap: 20, marginBottom: 24 }}>
            <div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>TNA</div>
              <div style={{ fontSize: 17, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>6,9 %</div>
            </div>
            <div style={{ width: 1, background: 'rgba(255,255,255,0.2)' }} />
            <div>
              <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)' }}>Total a devolver</div>
              <div style={{ fontSize: 17, fontWeight: 700, fontVariantNumeric: 'tabular-nums' }}>{formatARS(Math.round(total))}</div>
            </div>
          </div>
          <div onClick={() => onNav('loanconfirm')} style={{ padding: '14px 0', borderRadius: 12, background: '#fff', color: ORANGE, fontWeight: 700, textAlign: 'center', fontSize: 15, cursor: 'pointer' }}>Solicitar ahora</div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.7)', marginTop: 12, textAlign: 'center' }}>Respuesta en menos de 2 min &middot; sin comisi\u00f3n de apertura</div>
        </div>
      </div>

      <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 24 }}>
        <div style={{ fontSize: 17, fontWeight: 700, color: INK, marginBottom: 16, letterSpacing: -0.3 }}>Pr\u00e9stamos activos</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          {[
            { n: 'Auto \u2014 Pr\u00e9stamo Personal', left: 432000, total: 1200000, next: '15 may', cuota: 23800 },
            { n: 'Reforma cocina', left: 182000, total: 600000, next: '22 may', cuota: 16500 },
          ].map((l, i) => (
            <div key={i} style={{ padding: 18, borderRadius: 14, border: `1px solid ${HAIR}`, background: BG }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 14 }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: INK }}>{l.n}</div>
                  <div style={{ fontSize: 12, color: INK_3, marginTop: 2 }}>Siguiente cuota: {l.next} &middot; {formatARS(l.cuota)}</div>
                </div>
                <div style={{ fontSize: 14, fontWeight: 700, color: INK, fontVariantNumeric: 'tabular-nums' }}>{formatARS(l.left)}</div>
              </div>
              <div style={{ height: 8, borderRadius: 4, background: '#fff', overflow: 'hidden' }}>
                <div style={{ width: `${100 - (l.left / l.total) * 100}%`, height: '100%', background: `linear-gradient(90deg, ${BLUE}, ${ORANGE})` }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, color: INK_3, marginTop: 6 }}>
                <span>Pagado {Math.round(100 - (l.left / l.total) * 100)}%</span>
                <span>Total {formatARS(l.total)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
