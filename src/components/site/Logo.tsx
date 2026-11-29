export function LogoMark({ className = "size-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="mg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--primary)" />
          <stop offset="1" stopColor="var(--primary-glow)" />
        </linearGradient>
      </defs>
      <ellipse cx="16" cy="16" rx="14" ry="7" fill="none" stroke="url(#mg)" strokeWidth="2" transform="rotate(-30 16 16)" />
      <circle cx="16" cy="16" r="5" fill="url(#mg)" />
      <circle cx="27" cy="9.5" r="2" fill="var(--primary-glow)" />
    </svg>
  );
}
