/**
 * Inkblock Logo · Mark4 字构
 * 把"墨"字结构拆解为三段几何 — 上方框、中央竖线、下方实心块
 */
interface LogoProps {
  size?: number;
  color?: string;
}

export function Logo({ size = 28, color = 'currentColor' }: LogoProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 56 56" fill="none" aria-label="Inkblock">
      <rect
        x="14"
        y="8"
        width="28"
        height="13"
        rx="0.5"
        stroke={color}
        strokeWidth="1.5"
        fill="none"
      />
      <path d="M28 21 L28 35" stroke={color} strokeWidth="2" />
      <rect x="14" y="35" width="28" height="13" rx="0.5" fill={color} />
    </svg>
  );
}
