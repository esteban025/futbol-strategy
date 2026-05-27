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
      <rect x="4" y="4" width="92" height="142" rx="1.5" />

      <line x1="4" y1="75" x2="96" y2="75" />
      <circle cx="50" cy="75" r="12" />
      <circle cx="50" cy="75" r="0.8" fill="var(--field-line)" stroke="none" />

      <rect x="22" y="4" width="56" height="24" />
      <rect x="34" y="4" width="32" height="10" />
      <circle cx="50" cy="20" r="0.8" fill="var(--field-line)" stroke="none" />
      <path d="M 41 28 A 12 12 0 0 0 59 28" />
      <path d="M 42 4 L 42 1.5 L 58 1.5 L 58 4" />

      <rect x="22" y="122" width="56" height="24" />
      <rect x="34" y="136" width="32" height="10" />
      <circle cx="50" cy="130" r="0.8" fill="var(--field-line)" stroke="none" />
      <path d="M 41 122 A 12 12 0 0 1 59 122" />
      <path d="M 42 146 L 42 148.5 L 58 148.5 L 58 146" />

      <line x1="0.5" y1="4" x2="0.5" y2="146" />
      <line x1="99.5" y1="4" x2="99.5" y2="146" />
    </g>
  )
}
