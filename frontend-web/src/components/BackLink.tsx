import { INK_3 } from '../lib/theme';

export default function BackLink({ onNav, to = 'home', label = 'Volver' }: { onNav: (k: string) => void; to?: string; label?: string }) {
  return (
    <div onClick={() => onNav(to)} style={{
      display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, color: INK_3, fontWeight: 500,
      cursor: 'pointer', marginBottom: 12,
    }}>
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none"><path d="M15 18l-6-6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      {label}
    </div>
  );
}
