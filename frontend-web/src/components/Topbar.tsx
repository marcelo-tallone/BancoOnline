import { Icons } from './Icons';
import { useAuth } from '../lib/AuthContext';
import { BG, HAIR, INK, INK_2, INK_3, ORANGE } from '../lib/theme';

export default function Topbar() {
  const { user } = useAuth();
  const initial = user?.username?.charAt(0).toUpperCase() ?? 'U';
  const displayName = user?.username ?? 'Usuario';

  return (
    <div style={{
      height: 68, padding: '0 32px', display: 'flex', alignItems: 'center',
      gap: 16, borderBottom: `1px solid ${HAIR}`, background: '#fff',
    }}>
      <div style={{ flex: 1, maxWidth: 420, height: 40, borderRadius: 12, background: BG, display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px' }}>
        {Icons.search()}
        <div style={{ fontSize: 14, color: INK_3 }}>Buscar movimientos, beneficiarios...</div>
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
        <div style={{ width: 40, height: 40, borderRadius: 20, background: BG, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          {Icons.bell(INK_2)}
          <div style={{ position: 'absolute', top: 9, right: 10, width: 8, height: 8, borderRadius: 4, background: ORANGE, border: '2px solid #fff' }} />
        </div>
        <div style={{ width: 1, height: 24, background: HAIR }} />
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, borderRadius: 18, background: ORANGE, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 600, fontSize: 14 }}>
            {initial}
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: INK, lineHeight: 1.2 }}>{displayName}</div>
            <div style={{ fontSize: 11, color: INK_3 }}>Cliente</div>
          </div>
        </div>
      </div>
    </div>
  );
}
