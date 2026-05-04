import { Icons } from '../components/Icons';
import PageHeader from '../components/PageHeader';
import { useAuth } from '../lib/AuthContext';
import {
  BLUE, BLUE_SOFT, INK, INK_2, HAIR, GREEN, RED,
} from '../lib/theme';

export default function SettingsPage({ onNav }: { onNav: (k: string) => void }) {
  const { user, logout } = useAuth();
  const sections = [
    {
      title: 'Perfil',
      items: [
        { l: 'Usuario', v: user?.username ?? '-' },
        { l: 'Rol', v: user?.rol ?? '-' },
        { l: 'Cliente ID', v: user?.clienteId ?? 'N/A' },
      ],
    },
    {
      title: 'Seguridad',
      items: [
        { l: 'Contrase\u00f1a', v: 'Cambiar' },
        { l: 'Verificaci\u00f3n en dos pasos', v: 'No configurada' },
        { l: 'Dispositivos conectados', v: '1 activo' },
      ],
    },
    {
      title: 'Notificaciones',
      items: [
        { l: 'Alertas de pago', toggle: true },
        { l: 'Resumen semanal', toggle: true },
        { l: 'Novedades del banco', toggle: false },
        { l: 'Promociones', toggle: false },
      ],
    },
    {
      title: 'Preferencias',
      items: [
        { l: 'Idioma', v: 'Espa\u00f1ol' },
        { l: 'Moneda', v: 'ARS' },
        { l: 'Tema', v: 'Autom\u00e1tico' },
      ],
    },
  ];

  return (
    <>
      <PageHeader title="Ajustes" subtitle="Gestion\u00e1 tu cuenta, seguridad y preferencias." />
      <div style={{ display: 'grid', gridTemplateColumns: '260px 1fr', gap: 24 }}>
        <div style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 16, height: 'fit-content' }}>
          {sections.map((s, i) => (
            <div key={s.title} style={{
              padding: '10px 14px', borderRadius: 10,
              background: i === 0 ? BLUE_SOFT : 'transparent',
              color: i === 0 ? BLUE : INK_2,
              fontSize: 14, fontWeight: i === 0 ? 600 : 500, cursor: 'pointer',
            }}>{s.title}</div>
          ))}
          <div style={{ height: 1, background: HAIR, margin: '10px 14px' }} />
          <div
            onClick={() => logout()}
            style={{ padding: '10px 14px', borderRadius: 10, color: RED, fontSize: 14, fontWeight: 500, cursor: 'pointer' }}
          >
            Cerrar sesi\u00f3n
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {sections.map(s => (
            <div key={s.title} style={{ background: '#fff', borderRadius: 20, border: `1px solid ${HAIR}`, padding: 24 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: INK, marginBottom: 14, letterSpacing: -0.2 }}>{s.title}</div>
              {s.items.map((it, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', padding: '12px 0', borderTop: i === 0 ? 'none' : `0.5px solid ${HAIR}` }}>
                  <div style={{ flex: 1, fontSize: 13, color: INK, fontWeight: 500 }}>{it.l}</div>
                  {'toggle' in it ? (
                    <div style={{ width: 40, height: 24, borderRadius: 12, background: it.toggle ? BLUE : HAIR, padding: 2, display: 'flex', justifyContent: it.toggle ? 'flex-end' : 'flex-start' }}>
                      <div style={{ width: 20, height: 20, borderRadius: 10, background: '#fff', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
                    </div>
                  ) : (
                    <>
                      <div style={{ fontSize: 13, color: ('ok' in it && it.ok) ? GREEN : INK_2, fontWeight: ('ok' in it && it.ok) ? 600 : 500, marginRight: 10 }}>{it.v}</div>
                      {Icons.chev()}
                    </>
                  )}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
