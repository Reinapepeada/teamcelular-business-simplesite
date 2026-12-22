import { OUTER, T } from "@/components/brand/isotipoPaths";

// Isotipo de Team Celular en SVG, animado en globals.css. Es SVG y no WebGL para que se vea igual en cualquier equipo.
// Al aparecer se traza el contorno y se llena de azul; la corriente llega por las pistas y enciende cada pin,
// y dos luces con estela dan vueltas por el borde. Sin movimiento queda el isotipo completo y quieto, con las pistas tenues.

// Cada pin del circuito (centro y radio interno) con su pista hacia afuera, del pin al borde.
const PADS = [
  { cx: 1191.32, cy: 371.0, r: 24.2, trace: "M1191 326V170l110-110V-260" },
  { cx: 1058.08, cy: 251.99, r: 31.86, trace: "M1058 193V80L948-30V-260" },
  { cx: 398.37, cy: 643.72, r: 28.5, trace: "M343 644H170L60 534H-300" },
  { cx: 440.42, cy: 1251.96, r: 21.71, trace: "M398 1252H210l-110 110H-300" },
  { cx: 1324.56, cy: 1759.31, r: 24.64, trace: "M1324 1807v133l110 110v210" },
] as const;

// El primer tramo del marco es el borde de afuera; los demás son los agujeros de los pines.
const EDGE = `${OUTER.split("Z")[0]}Z`;

// Capas de la luz que da vueltas. El largo es la parte del borde que ocupa cada una y el retraso hace que
// todas terminen en el mismo punto: las largas y finas se suman en una estela, las cortas y anchas en un punto que brilla.
const LAP = 7;
const DOT = 0.001;
const COMET = [
  { length: 0.17, width: 7, color: "#8fb2ff", opacity: 0.35 },
  { length: 0.13, width: 9, color: "#a9c4ff", opacity: 0.35 },
  { length: 0.09, width: 11, color: "#c4d7ff", opacity: 0.4 },
  { length: 0.055, width: 13, color: "#dfe9ff", opacity: 0.5 },
  { length: 0.025, width: 15, color: "#ffffff", opacity: 0.8 },
  { length: DOT, width: 150, color: "#6f9dff", opacity: 0.09 },
  { length: DOT, width: 118, color: "#6f9dff", opacity: 0.12 },
  { length: DOT, width: 88, color: "#8fb2ff", opacity: 0.17 },
  { length: DOT, width: 62, color: "#b5ccff", opacity: 0.28 },
  { length: DOT, width: 40, color: "#e3ecff", opacity: 0.55 },
  { length: DOT, width: 24, color: "#ffffff", opacity: 1 },
] as const;

export default function AnimatedIsotipo() {
  return (
    <div aria-hidden className="relative">
      {/* Halo azul detrás del isotipo: brillo sin filtros que repinten en cada cuadro. */}
      <div className="tc-halo absolute -inset-1/4 rounded-full bg-[radial-gradient(closest-side,rgb(47_107_255/0.5),transparent)]" />
      <svg viewBox="320 170 1360 1660" className="tc-mark relative h-auto w-full">
        <defs>
          {/* Un solo degradé para el marco y la T: a igual altura, el mismo azul. */}
          <linearGradient id="tc-mark-blue" gradientUnits="userSpaceOnUse" x1="0" y1="336" x2="0" y2="1664">
            <stop offset="0" stopColor="#5a8cff" />
            <stop offset="1" stopColor="#1c49ff" />
          </linearGradient>
          <linearGradient id="tc-mark-edge" gradientUnits="userSpaceOnUse" x1="0" y1="336" x2="0" y2="1664">
            <stop offset="0" stopColor="#d3e0ff" />
            <stop offset="1" stopColor="#6f9dff" />
          </linearGradient>
          {/* Las pistas y sus chispas se apagan a medida que se alejan del isotipo. */}
          <radialGradient id="tc-mark-fade-grad" gradientUnits="userSpaceOnUse" cx="1000" cy="1000" r="1350">
            <stop offset="0.5" stopColor="#ffffff" />
            <stop offset="1" stopColor="#000000" />
          </radialGradient>
          <mask id="tc-mark-fade" maskUnits="userSpaceOnUse" x="-700" y="-700" width="3400" height="3400">
            <rect x="-700" y="-700" width="3400" height="3400" fill="url(#tc-mark-fade-grad)" />
          </mask>
          <linearGradient id="tc-mark-sheen" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.4" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <clipPath id="tc-mark-clip"><path d={OUTER + T} /></clipPath>
        </defs>

        <g mask="url(#tc-mark-fade)" fill="none" stroke="#7aa2ff" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round">
          {PADS.map(({ trace }) => <path key={trace} d={trace} className="tc-mark-wire" />)}
          {PADS.map(({ trace }, i) => (
            <path key={trace} d={trace} pathLength={1} className="tc-mark-spark" stroke="#ffffff" strokeWidth={12} style={{ animationDelay: `${i * 0.7}s` }} />
          ))}
        </g>

        <path d={OUTER + T} fill="url(#tc-mark-blue)" className="tc-mark-fill" />
        <g className="tc-mark-trace" fill="none" stroke="url(#tc-mark-edge)" strokeWidth={7}>
          <path d={OUTER} pathLength={1} />
          <path d={T} pathLength={1} />
        </g>

        {/* Brillo que cruza el isotipo de tanto en tanto. */}
        <g clipPath="url(#tc-mark-clip)" className="tc-mark-sheen-wrap">
          <g transform="rotate(20 1000 1000)">
            <rect className="tc-mark-sheen" x="-400" y="-400" width="320" height="2800" fill="url(#tc-mark-sheen)" />
          </g>
        </g>

        {/* El trazo se repite cada media vuelta: cada capa dibuja las dos luces. */}
        <g className="tc-mark-comet" fill="none" strokeLinecap="round" strokeLinejoin="round">
          {COMET.map(({ length, width, color, opacity }) => (
            <path
              key={width} d={EDGE} pathLength={1} stroke={color} strokeWidth={width} opacity={opacity}
              strokeDasharray={`${length} ${0.5 - length}`}
              style={{ animationDuration: `${LAP}s`, animationDelay: `${((length - 1) * LAP).toFixed(2)}s` }}
            />
          ))}
        </g>

        {PADS.map(({ cx, cy, r }, i) => (
          <g key={cx} fill="#e3ecff">
            <circle cx={cx} cy={cy} r={r} className="tc-mark-pulse" style={{ animationDelay: `${i * 0.7}s` }} />
            <circle cx={cx} cy={cy} r={r} className="tc-mark-pad" style={{ animationDelay: `${i * 0.7}s` }} />
          </g>
        ))}
      </svg>
    </div>
  );
}
