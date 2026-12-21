// Íconos de línea propios de la home. Se dibujan al entrar en pantalla y
// reaccionan al hover de su fila (.group). Todo el movimiento está en
// globals.css: sin JS, y con reduced-motion quedan quietos y completos.
type IconProps = { readonly className?: string };

const base = {
  viewBox: "0 0 48 48",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

// Pantalla rota: la grieta se borra al pasar el mouse y el vidrio se enciende.
export function ScreenIcon({ className = "" }: IconProps) {
  return (
    <svg {...base} className={`tc-icon ${className}`}>
      <rect x="13" y="7" width="22" height="34" rx="2" fill="currentColor" stroke="none" className="tc-icon-glass" />
      <rect x="11" y="3" width="26" height="42" rx="5" pathLength={1} className="tc-icon-draw" />
      <path d="M21 7.5h6" pathLength={1} className="tc-icon-draw" />
      <path d="M16 14l7 6-4 5 7 4-3 7" pathLength={1} className="tc-icon-crack" />
    </svg>
  );
}

// Batería: se carga mientras bajás.
export function BatteryIcon({ className = "" }: IconProps) {
  return (
    <svg {...base} className={`tc-icon ${className}`}>
      <rect x="4" y="14" width="35" height="20" rx="4" pathLength={1} className="tc-icon-draw" />
      <path d="M43 21v6" pathLength={1} className="tc-icon-draw" />
      <rect x="8" y="18" width="27" height="12" rx="1.5" fill="currentColor" stroke="none" className="tc-icon-fill" />
    </svg>
  );
}

// Puerto de carga: el rayo titila al pasar el mouse.
export function ChargePortIcon({ className = "" }: IconProps) {
  return (
    <svg {...base} className={`tc-icon ${className}`}>
      <g className="tc-icon-zap">
        <path d="M27 3 18 16h8l-3 9" pathLength={1} className="tc-icon-draw" />
      </g>
      <rect x="8" y="29" width="32" height="14" rx="7" pathLength={1} className="tc-icon-draw" />
      <path d="M17 36h14" pathLength={1} className="tc-icon-draw" />
    </svg>
  );
}

// Pasos de una reparación.
export function ShopIcon({ className = "" }: IconProps) {
  return (
    <svg {...base} className={`tc-icon ${className}`}>
      <path d="M6 18 9 7h30l3 11" pathLength={1} className="tc-icon-draw" />
      <path d="M6 18c0 3 2.5 5 5.5 5s5.5-2 5.5-5c0 3 2.5 5 5.5 5h3c3 0 5.5-2 5.5-5 0 3 2.5 5 5.5 5S42 21 42 18" pathLength={1} className="tc-icon-draw" />
      <path d="M9 23v18h30V23M20 41V31h8v10" pathLength={1} className="tc-icon-draw" />
    </svg>
  );
}

export function InspectIcon({ className = "" }: IconProps) {
  return (
    <svg {...base} className={`tc-icon ${className}`}>
      <rect x="7" y="4" width="20" height="36" rx="4" pathLength={1} className="tc-icon-draw" />
      <circle cx="31" cy="27" r="8" pathLength={1} className="tc-icon-draw" />
      <path d="m37 33 6 6" pathLength={1} className="tc-icon-draw" />
    </svg>
  );
}

export function ScrewdriverIcon({ className = "" }: IconProps) {
  return (
    <svg {...base} className={`tc-icon ${className}`}>
      <path d="M30 6 42 18l-7 7-12-12Z" pathLength={1} className="tc-icon-draw" />
      <path d="m29 12 6 6" pathLength={1} className="tc-icon-draw" />
      <path d="M29 19 11 37" pathLength={1} className="tc-icon-draw" />
      <path d="m11 37-5 5" strokeWidth={3} pathLength={1} className="tc-icon-draw" />
    </svg>
  );
}

export function WarrantyIcon({ className = "" }: IconProps) {
  return (
    <svg {...base} className={`tc-icon ${className}`}>
      <path d="M24 4 8 10v12c0 10 7 18 16 22 9-4 16-12 16-22V10Z" pathLength={1} className="tc-icon-draw" />
      <path d="m17 24 5 5 10-11" pathLength={1} className="tc-icon-draw" />
    </svg>
  );
}
