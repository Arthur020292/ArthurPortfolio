// Overlap A: two leaning legs, design (accent) and build (accent-2), overlapping at the top.
// Drawn on a 32px grid so it renders crisply at 32px. On hover, crop marks frame it like a
// selection in a design tool.
export function LogoMark({ className = '' }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      overflow="visible"
      shapeRendering="geometricPrecision"
      viewBox="0 0 32 32"
    >
      <path d="M4 27 12.6 5h5.6L9.6 27H4Z" style={{ fill: 'var(--accent)' }} />
      <path d="M28 27 19.4 5h-5.6l8.6 22H28Z" style={{ fill: 'var(--accent-2)' }} />
      <path
        d="M13.8 5h4.4L16 10.6 13.8 5Z"
        style={{ fill: 'color-mix(in oklab, color-mix(in oklab, var(--accent), var(--accent-2)) 75%, black)' }}
      />
      <rect fill="currentColor" height="4" rx="1" width="10" x="11" y="18" />
      <path
        className="logo-crop"
        d="M-3 3v-6h6M29-3h6v6M35 29v6h-6M3 35h-6v-6"
        stroke="var(--accent)"
        strokeLinecap="round"
        strokeWidth="2"
      />
    </svg>
  );
}
