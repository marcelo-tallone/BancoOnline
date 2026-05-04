import { BLUE, HAIR, INK, INK_3 } from '../lib/theme';

export default function StepBar({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div style={{ display: 'flex', gap: 8, marginBottom: 24 }}>
      {steps.map((s, i) => (
        <div key={i} style={{ flex: 1 }}>
          <div style={{ height: 4, borderRadius: 2, background: i <= current ? BLUE : HAIR, marginBottom: 8 }} />
          <div style={{ fontSize: 11, fontWeight: 600, color: i <= current ? INK : INK_3, letterSpacing: 0.2, textTransform: 'uppercase' }}>
            0{i + 1} · {s}
          </div>
        </div>
      ))}
    </div>
  );
}
