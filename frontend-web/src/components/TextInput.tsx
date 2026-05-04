import { HAIR, INK, INK_3 } from '../lib/theme';

interface TextInputProps {
  value?: string;
  placeholder?: string;
  onChange?: (v: string) => void;
  mono?: boolean;
  suffix?: string;
}

export default function TextInput({ value, placeholder, onChange, mono, suffix }: TextInputProps) {
  return (
    <div style={{ position: 'relative' }}>
      <input
        value={value || ''} onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%', padding: '12px 14px', paddingRight: suffix ? 48 : 14,
          borderRadius: 12, border: `1px solid ${HAIR}`, fontSize: 14,
          fontFamily: mono ? '"SF Mono", Menlo, monospace' : 'inherit',
          color: INK, background: '#fff', outline: 'none', boxSizing: 'border-box',
        }}
      />
      {suffix && <div style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', color: INK_3, fontSize: 13, fontWeight: 600 }}>{suffix}</div>}
    </div>
  );
}
