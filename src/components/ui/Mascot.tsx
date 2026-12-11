/** "ฮูกกี้" the owl — original SVG mascot (decorative). */
export function Mascot({
  mood = 'happy',
  className,
}: {
  mood?: 'happy' | 'thinking';
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true" focusable="false">
      <ellipse cx="60" cy="112" rx="34" ry="5" fill="#243047" opacity="0.08" />
      <path d="M22 44 L30 18 L46 34 Z" fill="#7c5cff" />
      <path d="M98 44 L90 18 L74 34 Z" fill="#7c5cff" />
      <ellipse cx="60" cy="66" rx="40" ry="44" fill="#8b5cf6" />
      <ellipse cx="60" cy="78" rx="26" ry="28" fill="#ede9fe" />
      <circle cx="43" cy="52" r="15" fill="#fff" />
      <circle cx="77" cy="52" r="15" fill="#fff" />
      {mood === 'happy' ? (
        <>
          <circle cx="45" cy="53" r="7" fill="#243047" />
          <circle cx="75" cy="53" r="7" fill="#243047" />
          <circle cx="47" cy="50" r="2.2" fill="#fff" />
          <circle cx="77" cy="50" r="2.2" fill="#fff" />
        </>
      ) : (
        <>
          <path
            d="M37 54 q6 -6 12 0"
            stroke="#243047"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="77" cy="51" r="7" fill="#243047" />
        </>
      )}
      <path d="M54 64 L66 64 L60 73 Z" fill="#f59e0b" />
      <circle cx="32" cy="70" r="5" fill="#f9a8d4" opacity="0.7" />
      <circle cx="88" cy="70" r="5" fill="#f9a8d4" opacity="0.7" />
      <path
        d="M48 108 v-6 M56 108 v-6 M64 108 v-6 M72 108 v-6"
        stroke="#f59e0b"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </svg>
  );
}
