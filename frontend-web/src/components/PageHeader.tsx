import { type ReactNode } from 'react';
import { INK, INK_2 } from '../lib/theme';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
}

export default function PageHeader({ title, subtitle, actions }: PageHeaderProps) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 20 }}>
      <div>
        <div style={{ fontSize: 28, fontWeight: 700, color: INK, letterSpacing: -0.7, lineHeight: 1.15 }}>{title}</div>
        {subtitle && <div style={{ fontSize: 14, color: INK_2, marginTop: 6 }}>{subtitle}</div>}
      </div>
      {actions && <div style={{ display: 'flex', gap: 10 }}>{actions}</div>}
    </div>
  );
}
