// Isotipo de Team Celular (public/images/ISOTIPO/SVG/ISOTIPO_light.svg) animado en globals.css:
// el contorno se traza al bajar y se llena de azul; después la corriente llega por pistas de circuito
// hasta cada pin, que se enciende, corre por el borde y un brillo cruza la T.
// Sin movimiento queda el isotipo completo y quieto, con las pistas tenues.
export const OUTER = "M1462.06,447.01h-249.7v-35.97c14.38-7.59,24.21-22.68,24.21-40.03,0-24.95-20.3-45.26-45.26-45.26s-45.26,20.3-45.26,45.26c0,17.36,9.83,32.44,24.21,40.03v35.97h-91.16v-140.17c22.05-8.49,37.77-29.84,37.77-54.85,0-32.43-26.38-58.81-58.81-58.81s-58.81,26.38-58.81,58.81c0,25.01,15.72,46.36,37.77,54.85v140.17h-292.04c-101.42,0-184.68,77.63-193.67,176.71h-101.82c-8.02-20.43-27.89-34.95-51.13-34.95-30.3,0-54.95,24.65-54.95,54.95s24.65,54.95,54.95,54.95c22.27,0,41.45-13.34,50.07-32.43h446.36c20.14,0,36.47-16.33,36.47-36.47v-6.06h-181.12c20.04-27.66,52.69-43.6,98.34-44.34l674.84.29s-12.68,219.41-209.72,217.47h-105.04v700.03s-67.41.02-67.41.02c-93.01,0-150.65-71.16-150.65-163.39l-.03-98.77h-511.81c-6.52-14.67-21.2-24.94-38.26-24.94-23.09,0-41.87,18.78-41.87,41.87s18.78,41.87,41.87,41.87c13.64,0,25.74-6.59,33.39-16.71h76.66v156.61c0,107.43,87.09,194.52,194.52,194.52h558.51v88.54c-15.65,7.78-26.46,23.9-26.46,42.53,0,26.2,21.31,47.51,47.51,47.51s47.51-21.31,47.51-47.51c0-18.63-10.81-34.75-26.46-42.53v-88.54h116.45c107.43,0,194.52-87.09,194.52-194.52v-792.19c0-107.43-87.09-194.52-194.52-194.52ZM1191.32,346.8c13.37,0,24.2,10.84,24.2,24.2s-10.84,24.2-24.2,24.2-24.2-10.84-24.2-24.2,10.84-24.2,24.2-24.2ZM1026.22,251.99c0-17.59,14.26-31.86,31.86-31.86s31.86,14.26,31.86,31.86-14.26,31.86-31.86,31.86-31.86-14.26-31.86-31.86ZM398.37,672.22c-15.74,0-28.5-12.76-28.5-28.5s12.76-28.5,28.5-28.5,28.5,12.76,28.5,28.5-12.76,28.5-28.5,28.5ZM440.42,1273.67c-11.99,0-21.71-9.72-21.71-21.71s9.72-21.71,21.71-21.71,21.71,9.72,21.71,21.71-9.72,21.71-21.71,21.71ZM1324.56,1783.95c-13.61,0-24.64-11.03-24.64-24.64s11.03-24.64,24.64-24.64,24.64,11.03,24.64,24.64-11.03,24.64-24.64,24.64Z";
export const T = "M637.64,754.37h88.41v-.15h260.2c21.04,0,38.1-17.06,38.1-38.1v-5.39h-473.88v482.2h5.06s442,0,442,0c21.53,0,38.98-17.45,38.98-38.98v-3.11h-46.04l-.1-353.82h-395.39c0-23.56,19.1-42.66,42.66-42.66Z";

// Cada pin del circuito (centro y radio interno) con su pista hacia afuera, del pin al borde.
const PADS = [
  { cx: 1191.32, cy: 371.0, r: 24.2, trace: "M1191 326V170l110-110V-260" },
  { cx: 1058.08, cy: 251.99, r: 31.86, trace: "M1058 193V80L948-30V-260" },
  { cx: 398.37, cy: 643.72, r: 28.5, trace: "M343 644H170L60 534H-300" },
  { cx: 440.42, cy: 1251.96, r: 21.71, trace: "M398 1252H210l-110 110H-300" },
  { cx: 1324.56, cy: 1759.31, r: 24.64, trace: "M1324 1807v133l110 110v210" },
] as const;

export default function AnimatedIsotipo({ className = "" }: { readonly className?: string }) {
  return (
    <svg viewBox="320 170 1360 1660" aria-hidden className={`tc-mark ${className}`}>
      <defs>
        <linearGradient id="tc-mark-frame" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4f7dff" />
          <stop offset="1" stopColor="#1a3fc4" />
        </linearGradient>
        <linearGradient id="tc-mark-t" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#a9c2ff" />
          <stop offset="1" stopColor="#3d6bff" />
        </linearGradient>
        <linearGradient id="tc-mark-edge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#7aa2ff" stopOpacity="0.5" />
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
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <clipPath id="tc-mark-clip">
          <path d={OUTER} />
          <path d={T} />
        </clipPath>
      </defs>

      <g className="tc-mark-traces" mask="url(#tc-mark-fade)" fill="none" stroke="#7aa2ff" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round">
        {PADS.map(({ trace }) => <path key={trace} d={trace} className="tc-mark-wire" />)}
        {PADS.map(({ trace }, i) => (
          <path key={trace} d={trace} pathLength={1} className="tc-mark-spark" stroke="#ffffff" strokeWidth={10} style={{ animationDelay: `${i * 0.7}s` }} />
        ))}
      </g>

      <g className="tc-mark-fill">
        <path d={OUTER} fill="url(#tc-mark-frame)" />
        <path d={T} fill="url(#tc-mark-t)" />
      </g>
      <g className="tc-mark-trace" fill="none" stroke="url(#tc-mark-edge)" strokeWidth={6}>
        <path d={OUTER} pathLength={1} />
        <path d={T} pathLength={1} />
      </g>

      {/* Brillo que cruza el isotipo de tanto en tanto. */}
      <g clipPath="url(#tc-mark-clip)" className="tc-mark-sheen-wrap">
        <g transform="rotate(20 1000 1000)">
          <rect className="tc-mark-sheen" x="-400" y="-400" width="320" height="2800" fill="url(#tc-mark-sheen)" />
        </g>
      </g>

      {/* Corriente: un halo ancho y un núcleo blanco que corren juntos por el contorno. */}
      <g className="tc-mark-current" fill="none" stroke="#7aa2ff" strokeWidth={40} strokeLinecap="round" opacity={0.45}>
        <path d={OUTER} pathLength={1} />
        <path d={OUTER} pathLength={1} />
      </g>
      <g className="tc-mark-current" fill="none" stroke="#ffffff" strokeWidth={12} strokeLinecap="round">
        <path d={OUTER} pathLength={1} />
        <path d={OUTER} pathLength={1} />
      </g>

      <g className="tc-mark-pads" fill="#e3ecff">
        {PADS.map(({ cx, cy, r }, i) => (
          <circle key={cx} cx={cx} cy={cy} r={r} style={{ animationDelay: `${i * 0.7}s` }} />
        ))}
      </g>
    </svg>
  );
}
