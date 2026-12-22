/** Arcs in the logo's two blues, behind the white text of the closing section. */
export function ColourField() {
  return (
    <svg className="field" viewBox="0 0 1600 800" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="field-top" x1="0" y1="0" x2="1" y2="0.6">
          <stop offset="0" className="stop-blue" />
          <stop offset="1" className="stop-azure" />
        </linearGradient>
        <linearGradient id="field-middle" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" className="stop-blue" />
          <stop offset="1" className="stop-azure" />
        </linearGradient>
        <linearGradient id="field-corner" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" className="stop-azure" />
          <stop offset="0.7" className="stop-blue" />
        </linearGradient>
      </defs>
      <rect width="1600" height="800" className="field-base" />
      <path d="M-80 800C120 300 620 40 1700-60V-200H-80Z" fill="url(#field-top)" />
      <path d="M260 900C420 420 900 170 1700 120V900Z" fill="url(#field-middle)" />
      <path d="M820 900C930 610 1220 420 1700 380V900Z" fill="url(#field-corner)" />
    </svg>
  );
}
