export function FieldLines() {
  return (
    <g
      className="field-lines"
      fill="none"
      stroke="var(--field-line)"
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    >
      <rect x="4" y="4" width="92" height="92" rx="1.5" />

      <line x1="4" y1="50" x2="96" y2="50" />
      <circle cx="50" cy="50" r="10" />
      <circle cx="50" cy="50" r="0.8" fill="var(--field-line)" stroke="none" />

      <rect x="22" y="4" width="56" height="18" />
      <rect x="34" y="4" width="32" height="8" />
      <circle cx="50" cy="17" r="0.8" fill="var(--field-line)" stroke="none" />
      <path d="M 41 22 A 11 11 0 0 0 59 22" />
      <path d="M 42 4 L 42 1.5 L 58 1.5 L 58 4" />

      <rect x="22" y="78" width="56" height="18" />
      <rect x="34" y="88" width="32" height="8" />
      <circle cx="50" cy="83" r="0.8" fill="var(--field-line)" stroke="none" />
      <path d="M 41 78 A 11 11 0 0 1 59 78" />
      <path d="M 42 96 L 42 98.5 L 58 98.5 L 58 96" />

      <line x1="0.5" y1="4" x2="0.5" y2="96" />
      <line x1="99.5" y1="4" x2="99.5" y2="96" />
    </g>
  )
}
