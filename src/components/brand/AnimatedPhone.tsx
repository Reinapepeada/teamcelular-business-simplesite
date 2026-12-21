import { OUTER, T } from "@/components/brand/AnimatedIsotipo";

// Celular del cierre de la home, animado en globals.css con el lenguaje del isotipo:
// al bajar se traza el contorno, la pantalla aparece rota, las grietas se borran y arranca
// con el isotipo de Team Celular. Después la corriente llega por las pistas y un brillo cruza el vidrio.
// Sin movimiento queda encendido con el isotipo, sin grietas y con las pistas tenues.

// Pistas de circuito: del borde del celular hacia afuera (la chispa viaja hacia el celular).
const TRACES = [
  "M200 620H110L50 560H-160",
  "M800 600H900L960 540H1160",
  "M640 0V-60L700 -120V-300",
  "M200 960H100L40 1020H-160",
  "M800 940H880L940 1000H1160",
  "M420 1240V1300L360 1360V1560",
  "M360 0V-80L300 -140V-300",
  "M590 1240V1320L650 1380V1560",
] as const;

// Grietas que salen del golpe en (640, 420).
const CRACKS = [
  "M640 420L612 380L598 352L571 330L548 290L531 262L512 214",
  "M640 420L690 396L725 370L748 318L760 270",
  "M640 420L668 470L702 512L736 560L752 620L748 700",
  "M640 420L598 455L560 470L520 512L470 540L430 590L392 640L330 668",
  "M640 420L630 480L618 540L626 610L604 690L612 780",
  "M640 420L700 428L742 452L772 450",
  "M612 380L660 386L690 396",
  "M668 470L630 480L598 455",
  "M560 470L540 430L505 410L460 404",
  "M702 512L740 500",
  "M520 512L500 560L470 580",
] as const;

// El isotipo (viewBox de 1360 × 1660 centrado en 1000, 1000) en el centro de la pantalla.
const LOGO = "translate(279 399) scale(0.221)";

export default function AnimatedPhone({ className = "" }: { readonly className?: string }) {
  return (
    <svg viewBox="-60 -110 1120 1460" aria-hidden className={`tc-phone ${className}`}>
      <defs>
        {/* Aluminio cepillado: el reflejo cambia a lo largo de los lados del marco. */}
        <linearGradient id="tc-phone-alu" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0" stopColor="#f3f6fb" />
          <stop offset="0.22" stopColor="#8a93a3" />
          <stop offset="0.45" stopColor="#e8edf5" />
          <stop offset="0.7" stopColor="#737c8c" />
          <stop offset="0.88" stopColor="#d9dfe9" />
          <stop offset="1" stopColor="#9aa3b2" />
        </linearGradient>
        <radialGradient id="tc-phone-boot-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#9db9ff" stopOpacity="0.55" />
          <stop offset="1" stopColor="#2f6bff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tc-phone-edge" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#7aa2ff" stopOpacity="0.6" />
        </linearGradient>
        <radialGradient id="tc-phone-screen" cx="0.5" cy="0.47" r="0.62">
          <stop offset="0" stopColor="#1d4bd6" />
          <stop offset="0.5" stopColor="#0c2165" />
          <stop offset="1" stopColor="#040814" />
        </radialGradient>
        <linearGradient id="tc-phone-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.12" />
          <stop offset="0.42" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="tc-phone-logo-frame" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#5b8cff" />
          <stop offset="1" stopColor="#1f4fe0" />
        </linearGradient>
        <linearGradient id="tc-phone-logo-t" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#c9d8ff" />
          <stop offset="1" stopColor="#4f7dff" />
        </linearGradient>
        <linearGradient id="tc-phone-sheen" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.3" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </linearGradient>
        {/* Las pistas y sus chispas se apagan a medida que se alejan del celular. */}
        <radialGradient id="tc-phone-fade-grad" gradientUnits="userSpaceOnUse" cx="500" cy="620" r="560"
          gradientTransform="translate(500 620) scale(1 1.6) translate(-500 -620)">
          <stop offset="0.6" stopColor="#ffffff" />
          <stop offset="1" stopColor="#000000" />
        </radialGradient>
        <mask id="tc-phone-fade" maskUnits="userSpaceOnUse" x="-400" y="-500" width="1800" height="2300">
          <rect x="-400" y="-500" width="1800" height="2300" fill="url(#tc-phone-fade-grad)" />
        </mask>
        <clipPath id="tc-phone-display">
          <rect x="226" y="26" width="548" height="1188" rx="74" />
        </clipPath>
      </defs>

      <g mask="url(#tc-phone-fade)" fill="none" stroke="#7aa2ff" strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
        {TRACES.map((d) => <path key={d} d={d} className="tc-mark-wire" />)}
        {TRACES.map((d, i) => (
          <path key={d} d={d} pathLength={1} className="tc-phone-spark" stroke="#ffffff" strokeWidth={9} style={{ animationDelay: `${i * 0.45}s` }} />
        ))}
      </g>

      <g className="tc-phone-body">
        {/* Botones laterales: asoman del marco. */}
        <g fill="url(#tc-phone-alu)">
          <rect x="193" y="250" width="10" height="50" rx="4" />
          <rect x="193" y="330" width="10" height="90" rx="4" />
          <rect x="193" y="440" width="10" height="90" rx="4" />
          <rect x="797" y="380" width="10" height="140" rx="4" />
        </g>
        <rect x="200" y="0" width="600" height="1240" rx="96" fill="url(#tc-phone-alu)" />
        <rect x="214" y="14" width="572" height="1212" rx="84" fill="#04060c" />

        <g className="tc-phone-screen">
          <rect className="tc-phone-glow" x="226" y="26" width="548" height="1188" rx="74" fill="url(#tc-phone-screen)" />
          <g className="tc-phone-logo">
            <circle cx="500" cy="620" r="250" fill="url(#tc-phone-boot-glow)" />
            <g transform={LOGO}>
              <path d={OUTER} fill="url(#tc-phone-logo-frame)" />
              <path d={T} fill="url(#tc-phone-logo-t)" />
              <path d={OUTER} pathLength={1} className="tc-phone-current" fill="none" stroke="#ffffff" strokeWidth={18} strokeLinecap="round" />
            </g>
          </g>
        </g>

        <g className="tc-phone-cracks" fill="none" stroke="#e9f0ff" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round">
          {CRACKS.map((d) => <path key={d} d={d} pathLength={1} />)}
          <circle cx="640" cy="420" r="7" fill="#e9f0ff" stroke="none" />
        </g>

        <rect x="214" y="14" width="572" height="1212" rx="84" fill="url(#tc-phone-glass)" />
        <g clipPath="url(#tc-phone-display)" className="tc-phone-sheen-wrap">
          <g transform="rotate(20 500 620)">
            <rect className="tc-phone-sheen" x="-200" y="-400" width="220" height="2200" fill="url(#tc-phone-sheen)" />
          </g>
        </g>
        <rect x="444" y="50" width="112" height="34" rx="17" fill="#000000" />
      </g>

      <rect className="tc-phone-outline" x="200" y="0" width="600" height="1240" rx="96" pathLength={1} fill="none" stroke="url(#tc-phone-edge)" strokeWidth={4} />

      <g className="tc-phone-pads" fill="#e3ecff">
        {TRACES.map((d, i) => {
          const [x, y] = d.slice(1).split(/[HV]/)[0].split(" ").map(Number);
          return <circle key={d} cx={x} cy={y} r={10} style={{ animationDelay: `${i * 0.45}s` }} />;
        })}
      </g>
    </svg>
  );
}
