
export default function VineArt({ className = '' }) {
  return <svg viewBox="0 0 360 300" aria-hidden="true" fill="none" stroke="currentColor"
    strokeLinecap="round" className={className}>
    <g strokeWidth="3">
      <path pathLength="1" className="loader-line" d="M0 210C90 200 70 90 160 78s110 70 62 100-82-22-44-48 62 8 38 22" />
      <path pathLength="1" className="loader-line" d="M0 250C130 236 90 130 180 116M240 0c-6 60 30 92 100 66" />
      <path pathLength="1" className="loader-line" d="M265 110q30 12 38 40q-32-7-38-40M300 150q24 30 0 60q-24-30 0-60" />
    </g>
    <g fill="currentColor" stroke="none" className="loader-dots">
      <circle cx="262" cy="108" r="6" /><circle cx="286" cy="120" r="4" />
    </g>
  </svg>;
}
