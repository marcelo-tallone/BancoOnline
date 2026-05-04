import { BLUE, BLUE_SOFT, HAIR, INK_2 } from '../lib/theme';

type Option = string | { value: string; label: string };

export default function ChipGroup({ options, value, onChange }: { options: Option[]; value: string; onChange: (v: string) => void }) {
  return (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {options.map(o => {
        const val = typeof o === 'string' ? o : o.value;
        const label = typeof o === 'string' ? o : o.label;
        return (
          <div key={val} onClick={() => onChange(val)} style={{
            padding: '8px 14px', borderRadius: 12, fontSize: 13, fontWeight: 600, cursor: 'pointer',
            border: `1.5px solid ${value === val ? BLUE : HAIR}`,
            background: value === val ? BLUE_SOFT : '#fff',
            color: value === val ? BLUE : INK_2,
          }}>{label}</div>
        );
      })}
    </div>
  );
}
