export const BLUE = '#0A5CFF';
export const BLUE_DARK = '#0745C4';
export const ORANGE = '#FF6B35';
export const ORANGE_SOFT = '#FFE4D6';
export const INK = '#0E1A2B';
export const INK_2 = '#4A5A6E';
export const INK_3 = '#8A96A8';
export const HAIR = '#E7EBF0';
export const BG = '#F7F5F1';
export const BLUE_SOFT = '#E8F0FF';
export const GREEN = '#1AA06D';
export const RED = '#D94C4C';

export function formatARS(n: number, signed = false): string {
  const s = Math.abs(n).toLocaleString('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const sign = signed ? (n >= 0 ? '+ ' : '– ') : (n < 0 ? '– ' : '');
  return `${sign}$ ${s}`;
}
