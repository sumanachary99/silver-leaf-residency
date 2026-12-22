import { HOTEL } from '../config/site';

/** The sprig from the hotel's signboard, redrawn so it stays sharp at any size. */
export function LeafMark(props) {
  const leaf = 'M0 0C-11-9-10-29 0-42 10-29 11-9 0 0Z';
  const leaves = [
    { x: 63, y: 30, r: 34, s: 1.25 },
    { x: 49, y: 50, r: -18, s: 0.95 },
    { x: 52, y: 47, r: 88, s: 0.9 },
    { x: 37, y: 69, r: -30, s: 0.8 },
    { x: 40, y: 66, r: 96, s: 0.72 },
  ];
  return (
    <svg viewBox="13 -20 89 118" aria-hidden="true" {...props}>
      <path d="M22 96 64 30" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
      {leaves.map((l) => (
        <g key={`${l.x}-${l.r}`} transform={`translate(${l.x} ${l.y}) rotate(${l.r}) scale(${l.s})`}>
          <path d={leaf} fill="currentColor" />
          <path
            d="M0-2V-34"
            fill="none"
            stroke="var(--leaf-vein, #fff)"
            strokeWidth="1"
            strokeLinecap="round"
            opacity="0.55"
          />
        </g>
      ))}
    </svg>
  );
}

export default function Brand({ className = '' }) {
  return (
    <span className={`brand-mark ${className}`}>
      <LeafMark className="brand-leaf" />
      <span className="brand-words">
        <span className="brand-name">{HOTEL.nameShort}</span>{' '}
        <span className="brand-sub">{HOTEL.nameSub}</span>
      </span>
    </span>
  );
}
