import { type ReactNode } from 'react';
import { BLUE, HAIR, INK_2 } from '../lib/theme';

interface BtnProps {
  children: ReactNode;
  primary?: boolean;
  onClick?: () => void;
}

export default function Btn({ children, primary, onClick }: BtnProps) {
  return (
    <div
      onClick={onClick}
      style={{
        padding: '10px 16px', borderRadius: 12,
        background: primary ? BLUE : '#fff',
        border: primary ? 'none' : `1px solid ${HAIR}`,
        color: primary ? '#fff' : INK_2,
        fontSize: 13, fontWeight: 600, display: 'flex', alignItems: 'center', gap: 8,
        boxShadow: primary ? '0 6px 14px rgba(10,92,255,0.25)' : 'none',
        cursor: 'pointer',
      }}
    >
      {children}
    </div>
  );
}
