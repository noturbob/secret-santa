type P = { className?: string };

const o = { stroke: "#000", strokeWidth: 3, strokeLinejoin: "round", strokeLinecap: "round" } as const;
const thin = { ...o, strokeWidth: 2.5 } as const;

export function StarSticker({ className }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden focusable="false">
      <polygon
        points="50,8 61.2,36.6 91.9,38.4 68.1,57.9 75.9,87.6 50,71 24.1,87.6 31.9,57.9 8.2,38.4 38.8,36.6"
        fill="#ffd731"
        {...o}
      />
    </svg>
  );
}

export function GiftSticker({ className }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden focusable="false">
      <rect x="14" y="46" width="72" height="44" rx="6" fill="#ee3347" {...o} />
      <rect x="8" y="32" width="84" height="18" rx="6" fill="#ee3347" {...o} />
      <rect x="43" y="32" width="14" height="58" fill="#ffd731" {...o} />
      <ellipse cx="36" cy="22" rx="15" ry="9" fill="#ffd731" transform="rotate(-18 36 22)" {...o} />
      <ellipse cx="64" cy="22" rx="15" ry="9" fill="#ffd731" transform="rotate(18 64 22)" {...o} />
      <circle cx="50" cy="28" r="6" fill="#ffd731" {...o} />
    </svg>
  );
}

export function TreeSticker({ className }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden focusable="false">
      <rect x="42" y="84" width="16" height="12" rx="2" fill="#5c4ade" {...o} />
      <polygon points="50,48 10,86 90,86" fill="#55db9c" {...o} />
      <polygon points="50,28 16,64 84,64" fill="#55db9c" {...o} />
      <polygon points="50,8 24,42 76,42" fill="#55db9c" {...o} />
      <circle cx="40" cy="76" r="4" fill="#ee3347" {...thin} />
      <circle cx="62" cy="78" r="4" fill="#ffd731" {...thin} />
      <circle cx="50" cy="56" r="3.5" fill="#4da2ff" {...thin} />
      <circle cx="58" cy="34" r="3" fill="#ee3347" {...thin} />
      <circle cx="42" cy="52" r="3" fill="#e9ccff" {...thin} />
    </svg>
  );
}

export function BaubleSticker({ className }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden focusable="false">
      <rect x="42" y="6" width="16" height="12" rx="3" fill="#ffd731" {...o} />
      <circle cx="50" cy="58" r="34" fill="#ee3347" {...o} />
      <path d="M20 64 Q50 80 80 64" fill="none" stroke="#ffd731" strokeWidth="7" strokeLinecap="round" />
      <path d="M28 44 Q34 34 44 31" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" />
    </svg>
  );
}

export function CandyCaneSticker({ className }: P) {
  const d = "M64 86 V38 A20 20 0 0 0 24 38 V48";
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden focusable="false">
      <path d={d} fill="none" stroke="#000" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#fff" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke="#ee3347" strokeWidth="16" strokeDasharray="9 9" />
    </svg>
  );
}

export function SnowflakeSticker({ className }: P) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden focusable="false">
      <circle cx="50" cy="50" r="44" fill="#4da2ff" {...o} />
      <g stroke="#fff" strokeWidth="6" strokeLinecap="round">
        <path d="M50 22V78" />
        <path d="M50 22V78" transform="rotate(60 50 50)" />
        <path d="M50 22V78" transform="rotate(120 50 50)" />
      </g>
    </svg>
  );
}