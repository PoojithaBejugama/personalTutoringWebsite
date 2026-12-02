// Four-point star from the brand mark.
export default function Sparkle({ className = '', size = 24 }) {
  const R = 50, k = 0.2 * R;
  const d = `M50 ${50 - R} Q${50 + k} ${50 - k} ${50 + R} 50 Q${50 + k} ${50 + k} 50 ${50 + R} Q${50 - k} ${50 + k} ${50 - R} 50 Q${50 - k} ${50 - k} 50 ${50 - R}Z`;
  return (
    <svg viewBox="0 0 100 100" width={size} height={size} className={className} aria-hidden="true">
      <path d={d} fill="currentColor" />
    </svg>
  );
}
