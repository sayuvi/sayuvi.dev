export function Torii({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 100" fill="currentColor" aria-hidden className={className}>
      <path d="M2 20 Q60 4 118 20 L114 30 Q60 17 6 30 Z" />
      <rect x="12" y="32" width="96" height="6" />
      <rect x="22" y="46" width="76" height="7" />
      <rect x="55" y="38" width="10" height="8" />
      <rect x="28" y="30" width="9" height="68" />
      <rect x="83" y="30" width="9" height="68" />
    </svg>
  );
}
