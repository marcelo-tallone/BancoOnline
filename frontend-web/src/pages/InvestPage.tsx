import { Icons } from '../components/Icons';
import PageHeader from '../components/PageHeader';
import Btn from '../components/Btn';
import {
  BLUE, BLUE_DARK, ORANGE, INK, INK_2, INK_3,
  HAIR, BG, GREEN, RED, formatARS,
} from '../lib/theme';

export default function InvestPage({ onNav }: { onNav: (k: string) => void }) {
  const positions = [
    { n: 'Cartera Global', t: 'ETF diversificado', v: 782040, d: 41230, pct: '+ 5,56 %', pos: true, color: BLUE },
    { n: 'Tecnolog\u00eda USA', t: 'Tem\u00e1tica', v: 234010, d: 18020, pct: '+ 8,34 %', pos: true, color: ORANGE },
    { n: 'Bonos Latam', t: 'Renta fija', v: 149000, d: -1240, pct: '\u2013 0,83 %', pos: false, color: INK_2 },
    { n: 'Oro f\u00edsico', t: 'Materias primas', v: 89025, d: 3210, pct: '+ 3,74 %', pos: true, color: '#C59545' },
  ];
  const ideas = [
    { t: 'Objetivo 2030', d: 'Plan automatizado a 4 a\u00f1os', r: '+ 7,2 % anual', c: BLUE },
    { t: 'Renovables', d: 'Empresas de energ\u00eda limpia', r: '+ 11 % anual', c: GREEN },
    { t: 'Dividendo Latam', d: 'Acciones de alto dividendo', r: '+ 4,8 % anual', c: ORANGE },
  ];
  const series = [42, 48, 44, 55, 52, 62, 58, 70, 66, 78, 74, 86, 82, 94, 88, 102, 108, 115, 112, 128];
  const totalCartera = positions.reduce((s, p) => s + p.v, 0);

  const spark = (points: number[], w = 400, h = 120, stroke = '#fff') => {
    const max = Math.max(...points), min = Math.min(...points);
    const sx = (i: number) => (i / (points.length - 1)) * w;
    const sy = (v: number) => h - ((v - min) / (max - min)) * h;
    const d = points.map((v, i) => `${i === 0 ? 'M' : 'L'} ${sx(i)} ${sy(v)}`).join(' ');
    const area = d + ` L ${w} ${h} L 0 ${h} Z`;
    return (
      <svg width="100%" height={h} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
        <defs>
          <linearGradient id="spark-grad" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor={ORANGE} stopOpacity={0.3} />
            <stop offset="100%" stopColor={ORANGE} stopOpacity={0} />
          </linearGradient>
        </defs>
        <path d={area} fill="url(#spark-grad)" />
        <path d={d} stroke={stroke} strokeWidth="2.5" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      </svg>
    );
  };

  return (
    <>
      <PageHeader title="Inversiones" subtitle="Tu cartera y oportunidades." actions={<><Btn>Depositar</Btn><Btn primary>Nueva inversi\u00f3n</Btn></>} />
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 20, marginBottom: 20 }}>
        <div style={{ borderRadius: 20, padding: 28, color: '#fff', background: `linear-gradient(135deg, ${BLUE} 0%, ${BLUE_DARK} 55%, #062878 100%)`, position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', top: -120, right: -120, width: 300, height: 300, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.08)' }} />
          <div style={{ position: 'absolute', bottom: -140, left: -80, width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,53,0.3), transparent 70%)' }} />
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', marginBottom: 6 }}>Valor de la cartera</div>
          <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: -1.4, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
            {formatARS(totalCartera)}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginTop: 10, fontSize: 13, color: 'rgba(255,255,255,0.8)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '3px 8px', borderRadius: 10, background: 'rgba(26,160,109,0.22)', color: '#9EEFCB', fontWeight: 600, fontSize: 12 }}>
              {Icons.arrUp('#9EEFCB')} + 5,13 %
            </div>
            <span>\u00faltimos 30 d\u00edas</span>
          </div>
          <div style={{ marginTop: 18 }}>{spark(series, 560, 120, '#fff')}</div>
        </div>

        <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 24 }}>
          <div style={{ fontSize: 17, fontWeight: 700, color: INK, marginBottom: 4, letterSpacing: -0.3 }}>Asignaci\u00f3n</div>
          <div style={{ fontSize: 12, color: INK_3, marginBottom: 14 }}>Por tipo de activo</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <svg width="140" height="140" viewBox="0 0 140 140">
              {(() => {
                const data = [{ c: BLUE, p: 55 }, { c: ORANGE, p: 25 }, { c: INK_2, p: 12 }, { c: '#C59545', p: 8 }];
                let a = 0; const r = 58, cx = 70, cy = 70, C = 2 * Math.PI * r;
                return data.map((d, i) => {
                  const dash = (d.p / 100) * C, gap = C - dash, off = -a;
                  a += dash + 2;
                  return <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={d.c} strokeWidth="14" strokeDasharray={`${dash - 2} ${gap + 2}`} strokeDashoffset={off} transform={`rotate(-90 ${cx} ${cy})`} />;
                });
              })()}
            </svg>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[{ c: BLUE, n: 'Acciones', p: 55 }, { c: ORANGE, n: 'Tem\u00e1ticos', p: 25 }, { c: INK_2, n: 'Bonos', p: 12 }, { c: '#C59545', n: 'Materias primas', p: 8 }].map(x => (
                <div key={x.n} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
                  <div style={{ width: 9, height: 9, borderRadius: 2, background: x.c }} />
                  <div style={{ flex: 1, color: INK, fontWeight: 500 }}>{x.n}</div>
                  <div style={{ color: INK_3, fontVariantNumeric: 'tabular-nums' }}>{x.p}%</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, overflow: 'hidden', marginBottom: 20 }}>
        <div style={{ padding: '20px 24px', borderBottom: `1px solid ${HAIR}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 17, fontWeight: 700, color: INK, letterSpacing: -0.3 }}>Posiciones</div>
          <div style={{ fontSize: 13, color: BLUE, fontWeight: 500 }}>Exportar &rarr;</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '2.5fr 1fr 1fr 1fr 0.8fr', padding: '10px 24px', fontSize: 11, fontWeight: 700, color: INK_3, textTransform: 'uppercase', letterSpacing: 0.4, background: BG }}>
          <div>Producto</div><div>Valor</div><div>Cambio</div><div>Rentab.</div><div />
        </div>
        {positions.map((p, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '2.5fr 1fr 1fr 1fr 0.8fr', padding: '14px 24px', alignItems: 'center', borderTop: `0.5px solid ${HAIR}` }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: p.color }} />
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, color: INK }}>{p.n}</div>
                <div style={{ fontSize: 12, color: INK_3 }}>{p.t}</div>
              </div>
            </div>
            <div style={{ fontSize: 14, fontWeight: 600, color: INK, fontVariantNumeric: 'tabular-nums' }}>{formatARS(p.v)}</div>
            <div style={{ fontSize: 13, color: p.pos ? GREEN : RED, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{formatARS(p.d, true)}</div>
            <div style={{ fontSize: 13, color: p.pos ? GREEN : RED, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{p.pct}</div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}><Btn>Gestionar</Btn></div>
          </div>
        ))}
      </div>

      <div>
        <div style={{ fontSize: 17, fontWeight: 700, color: INK, marginBottom: 12, letterSpacing: -0.3 }}>Ideas para vos</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
          {ideas.map((x, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 20, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: -30, right: -30, width: 90, height: 90, borderRadius: 45, background: x.c, opacity: 0.12 }} />
              <div style={{ width: 36, height: 36, borderRadius: 10, background: x.c, marginBottom: 14 }} />
              <div style={{ fontSize: 15, fontWeight: 700, color: INK, letterSpacing: -0.2 }}>{x.t}</div>
              <div style={{ fontSize: 12, color: INK_3, marginTop: 3, marginBottom: 14 }}>{x.d}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: 12, color: GREEN, fontWeight: 600 }}>{x.r}</div>
                <div style={{ fontSize: 12, color: BLUE, fontWeight: 600 }}>Explorar &rarr;</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
