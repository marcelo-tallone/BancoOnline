import { Icons } from './Icons';
import { BLUE, BLUE_SOFT, INK, INK_2, INK_3, ORANGE, HAIR } from '../lib/theme';

interface SidebarProps {
  active: string;
  onNav: (key: string) => void;
}

const primary = [
  { k: 'home', label: 'Inicio', icon: Icons.home },
  { k: 'accounts', label: 'Cuentas', icon: Icons.wallet },
  { k: 'transfers', label: 'Transferencias', icon: Icons.swap },
  { k: 'cards', label: 'Tarjetas', icon: Icons.card },
  { k: 'send', label: 'Enviar dinero', icon: Icons.send },
  { k: 'invest', label: 'Inversiones', icon: Icons.invest },
  { k: 'loan', label: 'Pr\u00e9stamos', icon: Icons.loan },
];

const secondary = [
  { k: 'settings', label: 'Ajustes', icon: Icons.settings },
  { k: 'help', label: 'Ayuda', icon: Icons.help },
];

function Row({ item, active, onNav }: { item: typeof primary[0]; active: boolean; onNav: (k: string) => void }) {
  const c = active ? BLUE : INK_2;
  return (
    <div
      onClick={() => onNav(item.k)}
      style={{
        display: 'flex', alignItems: 'center', gap: 12,
        padding: '10px 14px', borderRadius: 12,
        background: active ? BLUE_SOFT : 'transparent',
        color: c, fontSize: 14, fontWeight: active ? 600 : 500,
        cursor: 'pointer',
      }}
    >
      {item.icon(c)}
      <span style={{ flex: 1 }}>{item.label}</span>
    </div>
  );
}

export default function Sidebar({ active, onNav }: SidebarProps) {
  return (
    <aside style={{
      width: 248, minWidth: 248, background: '#fff', borderRight: `1px solid ${HAIR}`,
      display: 'flex', flexDirection: 'column', padding: '24px 16px',
    }}>
      <div onClick={() => onNav('home')} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '0 10px', marginBottom: 28, cursor: 'pointer' }}>
        <div style={{ width: 34, height: 34, borderRadius: 10, background: ORANGE, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {Icons.logo(18)}
        </div>
        <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: -0.4, color: INK }}>Tallone Bank</div>
      </div>

      <div style={{ fontSize: 11, fontWeight: 700, color: INK_3, textTransform: 'uppercase', letterSpacing: 0.6, padding: '0 14px 8px' }}>General</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {primary.map(i => <Row key={i.k} item={i} active={active === i.k} onNav={onNav} />)}
      </div>

      <div style={{ fontSize: 11, fontWeight: 700, color: INK_3, textTransform: 'uppercase', letterSpacing: 0.6, padding: '24px 14px 8px' }}>Cuenta</div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {secondary.map(i => <Row key={i.k} item={i} active={active === i.k} onNav={onNav} />)}
      </div>

      <div style={{
        marginTop: 'auto', padding: 16, borderRadius: 16,
        background: `linear-gradient(135deg, ${ORANGE} 0%, #E84A1C 100%)`,
        color: '#fff', position: 'relative', overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: 40, background: 'rgba(255,255,255,0.12)' }} />
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>Invierte sin comisiones</div>
        <div style={{ fontSize: 11, color: 'rgba(255,255,255,0.85)', lineHeight: 1.4, marginBottom: 12 }}>Empez\u00e1 con $10.000 y diversific\u00e1 en minutos.</div>
        <div style={{ padding: '6px 12px', background: '#fff', color: ORANGE, borderRadius: 8, fontSize: 12, fontWeight: 600, display: 'inline-block' }}>Empezar &rarr;</div>
      </div>
    </aside>
  );
}
