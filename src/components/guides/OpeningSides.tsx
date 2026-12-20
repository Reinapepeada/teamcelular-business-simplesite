type Side = { opens: boolean; label: string; status?: string };

/**
 * Frente y dorso de un teléfono genérico: el lado que se abre aparece levantado,
 * con la batería a la vista. Es un dibujo en SVG, no una foto; el texto de abajo
 * dice lo mismo para quien no ve el dibujo.
 */
export default function OpeningSides({ screen, back }: { screen: Side; back: Side }) {
  return (
    <div className="grid grid-cols-2 gap-3">
      <SideFigure side={screen} face="screen" />
      <SideFigure side={back} face="back" />
    </div>
  );
}

function SideFigure({ side, face }: { side: Side; face: "screen" | "back" }) {
  return (
    <div className="rounded-2xl bg-tc-canvas p-3 text-center">
      <svg aria-hidden viewBox="-8 -26 164 228" className="mx-auto h-28 w-auto">
        <rect x="22" y="12" width="76" height="176" rx="14" className="fill-tc-smoke stroke-tc-steel" strokeWidth="2" />
        {side.opens ? (
          <g className="fill-tc-success/20 stroke-tc-success" strokeWidth="2">
            <rect x="36" y="70" width="48" height="96" rx="5" />
            <path d="M52 62h16v8H52z" />
          </g>
        ) : null}
        <g transform={side.opens ? "translate(30 -12) rotate(11 60 100)" : undefined}>
          <rect
            x="22" y="12" width="76" height="176" rx="14"
            className={`${face === "screen" ? "fill-tc-canvas" : "fill-tc-graphite"} ${side.opens ? "stroke-tc-link" : "stroke-tc-steel"}`}
            strokeWidth={side.opens ? 3 : 2}
            fillOpacity={side.opens ? 0.92 : 1}
          />
          {face === "screen" ? (
            <circle cx="60" cy="25" r="3.5" className="fill-tc-smoke" />
          ) : (
            <g>
              <rect x="22" y="40" width="76" height="22" className="fill-tc-canvas" />
              <circle cx="41" cy="51" r="6" className="fill-tc-smoke stroke-tc-steel" />
              <circle cx="59" cy="51" r="6" className="fill-tc-smoke stroke-tc-steel" />
              <circle cx="81" cy="51" r="2.5" className="fill-tc-warning" />
            </g>
          )}
        </g>
      </svg>
      <p className="mt-2 text-sm font-semibold text-tc-silk">{side.label}</p>
      <p className={`mt-1 text-xs ${side.opens ? "font-semibold text-tc-link" : "text-tc-ash"}`}>{side.status ?? (side.opens ? "Se abre" : "No se toca")}</p>
    </div>
  );
}
