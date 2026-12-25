/** The mark: kenaz, the torch rune and the K of Kylver, on a dark mirror tile. Decoration beside the name. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="logo-tile" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2a2c3c" />
          <stop offset="0.5" stopColor="#0d0e15" />
          <stop offset="1" stopColor="#1b1c28" />
        </linearGradient>
        <linearGradient id="logo-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3e2a4" />
          <stop offset="1" stopColor="#b8943a" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#logo-tile)" stroke="#c9a84a" strokeWidth="2" />
      <path d="M4 20 C 20 8, 44 6, 60 12 L 60 6 Q 60 4 56 4 L 8 4 Q 4 4 4 8 Z" fill="#ffffff" opacity="0.12" />
      <polyline points="42,16 22,32 42,48" fill="none" stroke="url(#logo-gold)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
