import { INK_3 } from '../lib/theme';

export default function FieldLabel({ children }: { children: React.ReactNode }) {
  return <div style={{ fontSize: 11, fontWeight: 700, color: INK_3, textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: 8 }}>{children}</div>;
}
