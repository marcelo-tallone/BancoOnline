import { Icons } from '../components/Icons';
import PageHeader from '../components/PageHeader';
import {
  BLUE, BLUE_DARK, ORANGE, INK, INK_2, INK_3,
  HAIR, GREEN,
} from '../lib/theme';

export default function HelpPage({ onNav }: { onNav: (k: string) => void }) {
  const topics = [
    { t: 'Tarjetas', d: '14 art\u00edculos', c: BLUE, icon: Icons.card },
    { t: 'Transferencias', d: '22 art\u00edculos', c: ORANGE, icon: Icons.send },
    { t: 'Seguridad', d: '9 art\u00edculos', c: INK, icon: Icons.settings },
    { t: 'Inversiones', d: '18 art\u00edculos', c: GREEN, icon: Icons.invest },
    { t: 'Pr\u00e9stamos', d: '11 art\u00edculos', c: '#7C5CFF', icon: Icons.loan },
    { t: 'Mi cuenta', d: '7 art\u00edculos', c: '#C59545', icon: Icons.home },
  ];
  const faqs = [
    '\u00bfC\u00f3mo bloqueo una tarjeta perdida?',
    '\u00bfCu\u00e1nto tarda una transferencia?',
    '\u00bfPuedo cambiar el CBU de mi cuenta desde la app?',
    '\u00bfC\u00f3mo activo Apple Pay?',
    '\u00bfQu\u00e9 pasa si me equivoco de destinatario?',
  ];

  return (
    <>
      <PageHeader title="\u00bfEn qu\u00e9 podemos ayudarte?" subtitle="Respuestas r\u00e1pidas, chat con un agente y atenci\u00f3n 24/7." />

      <div style={{
        borderRadius: 20, padding: 32, marginBottom: 20, color: '#fff',
        background: `linear-gradient(135deg, ${BLUE} 0%, ${BLUE_DARK} 100%)`,
        position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -60, right: -60, width: 200, height: 200, borderRadius: '50%', border: '1px solid rgba(255,255,255,0.1)' }} />
        <div style={{ position: 'absolute', bottom: -120, right: -80, width: 280, height: 280, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,107,53,0.3), transparent 70%)' }} />
        <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: -0.6, marginBottom: 16, maxWidth: 540 }}>Busc\u00e1 en nuestra base de ayuda</div>
        <div style={{ maxWidth: 600, height: 54, borderRadius: 14, background: '#fff', display: 'flex', alignItems: 'center', gap: 12, padding: '0 18px' }}>
          {Icons.search(INK_2)}
          <div style={{ flex: 1, fontSize: 15, color: INK_3 }}>Ej: "cambiar tarjeta perdida"</div>
          <div style={{ padding: '8px 14px', borderRadius: 10, background: BLUE, color: '#fff', fontSize: 13, fontWeight: 600 }}>Buscar</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginBottom: 24 }}>
        {[
          {
            t: 'Chat', d: 'Respuesta en ~1 min', c: BLUE,
            icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M3 10c0-4 4-7 9-7s9 3 9 7-4 7-9 7c-1 0-2-.1-3-.3L4 19l1.5-4C4.5 14 3 12.2 3 10z" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" /></svg>,
          },
          {
            t: 'Tel\u00e9fono 24/7', d: '0800 123 456 \u00b7 gratis', c: ORANGE,
            icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M5 3h4l2 5-3 2c1 2 3 4 5 5l2-3 5 2v4c0 1-1 2-2 2C9 20 4 15 4 5c0-1 1-2 1-2z" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" /></svg>,
          },
          {
            t: 'Sucursales', d: 'Busc\u00e1 tu sucursal m\u00e1s cercana', c: INK,
            icon: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><path d="M12 22s8-7 8-13a8 8 0 10-16 0c0 6 8 13 8 13z" stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" /><circle cx="12" cy="9" r="3" stroke="#fff" strokeWidth="1.8" /></svg>,
          },
        ].map((c, i) => (
          <div key={i} style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 20, display: 'flex', alignItems: 'center', gap: 14, cursor: 'pointer' }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: c.c, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{c.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: INK, letterSpacing: -0.2 }}>{c.t}</div>
              <div style={{ fontSize: 12, color: INK_3 }}>{c.d}</div>
            </div>
            {Icons.chev()}
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 20 }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 700, color: INK, marginBottom: 12, letterSpacing: -0.2 }}>Temas populares</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {topics.map(t => (
              <div key={t.t} style={{ background: '#fff', borderRadius: 16, border: `1px solid ${HAIR}`, padding: 18, cursor: 'pointer' }}>
                <div style={{ width: 36, height: 36, borderRadius: 10, background: t.c, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>{t.icon('#fff')}</div>
                <div style={{ fontSize: 14, fontWeight: 700, color: INK }}>{t.t}</div>
                <div style={{ fontSize: 12, color: INK_3, marginTop: 2 }}>{t.d}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 20 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: INK, marginBottom: 12, letterSpacing: -0.2 }}>Preguntas frecuentes</div>
          {faqs.map((q, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', padding: '12px 0', borderTop: i === 0 ? 'none' : `0.5px solid ${HAIR}`, cursor: 'pointer' }}>
              <div style={{ flex: 1, fontSize: 13, color: INK, fontWeight: 500 }}>{q}</div>
              {Icons.chev()}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
