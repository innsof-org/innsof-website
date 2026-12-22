type Stop = [offset: number, className: string];

function Blend({
  id,
  from,
  to,
  stops,
}: {
  id: string;
  from: [number, number];
  to: [number, number];
  stops: Stop[];
}) {
  return (
    <linearGradient id={id} x1={from[0]} y1={from[1]} x2={to[0]} y2={to[1]}>
      {stops.map(([offset, className]) => (
        <stop key={offset} offset={offset} className={className} />
      ))}
    </linearGradient>
  );
}

/** Arcs in the logo's colours. Blue and orange only ever meet at an edge. `id` must be unique on the page. */
export function ColourField({ id, closing = false }: { id: string; closing?: boolean }) {
  return (
    <svg
      className={closing ? 'field is-closing' : 'field'}
      viewBox="0 0 1600 800"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <Blend
          id={`${id}-cyan`}
          from={[0, 1]}
          to={[1, 0]}
          stops={[
            [0, 'stop-azure'],
            [0.6, 'stop-cyan'],
            [1, 'stop-cyan'],
          ]}
        />
        <Blend
          id={`${id}-blue`}
          from={[0, 0]}
          to={[1, 0.6]}
          stops={[
            [0, 'stop-blue'],
            [1, 'stop-azure'],
          ]}
        />
        <Blend
          id={`${id}-orange`}
          from={[0, 1]}
          to={[1, 0]}
          stops={[
            [0, 'stop-orange'],
            [1, 'stop-amber'],
          ]}
        />
        <Blend
          id={`${id}-amber`}
          from={[0, 0]}
          to={[1, 1]}
          stops={[
            [0, 'stop-amber'],
            [0.7, 'stop-orange'],
          ]}
        />
      </defs>
      <rect width="1600" height="800" fill={`url(#${id}-cyan)`} />
      <path d="M-80 800C120 300 620 40 1700-60V-200H-80Z" fill={`url(#${id}-blue)`} />
      <path d="M260 900C420 420 900 170 1700 120V900Z" fill={`url(#${id}-orange)`} />
      <path d="M820 900C930 610 1220 420 1700 380V900Z" fill={`url(#${id}-amber)`} />
    </svg>
  );
}
