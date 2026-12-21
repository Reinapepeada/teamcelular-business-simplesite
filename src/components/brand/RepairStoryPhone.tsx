import { BsWhatsapp } from "react-icons/bs";
import { OUTER, T } from "@/components/brand/AnimatedIsotipo";

// «Del mostrador a tu WhatsApp», animado en globals.css (bloque tc-ps) y disparado por PlayOnView:
// llega roto, lo diagnosticamos, cambiamos la pantalla, arranca con la T y te avisamos por WhatsApp.
// Sin movimiento se ve el cuadro final: pantalla nueva encendida y el aviso.
// Es decorativo: la historia la cuentan los pasos de al lado.
const SCREEN = { x: 31, y: 21, width: 258, height: 558, rx: 40 };

// Rajadura en la esquina superior derecha: radios desde el golpe y tramos de telaraña.
const CRACK = [
  "M252 84 238 70 226 52 214 21",
  "M252 84 262 66 270 44 276 21",
  "M252 84 272 90 289 97",
  "M252 84 268 104 281 122 289 133",
  "M252 84 250 104 243 128 238 158 231 192",
  "M252 84 232 96 206 104 180 118 150 125",
  "M252 84 230 80 204 72 184 61",
  "M252 84 240 114 222 138 209 153",
  "M238 70 262 66M272 90 268 104 250 104M232 96 230 80",
  "M226 52 270 44M281 122 243 128M206 104 204 72",
];

export default function RepairStoryPhone() {
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[300px] lg:max-w-[380px]">
      <svg viewBox="0 0 320 600" className="tc-ps mx-auto block w-[76%]">
        <defs>
          <clipPath id="tc-ps-screen">
            <rect {...SCREEN} />
          </clipPath>
          {/* Aluminio frío: bandas de luz verticales y un degradé arriba-abajo. */}
          <linearGradient id="tc-ps-metal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#5f656d" />
            <stop offset="0.05" stopColor="#eef1f4" />
            <stop offset="0.13" stopColor="#9aa1aa" />
            <stop offset="0.5" stopColor="#cfd4da" />
            <stop offset="0.87" stopColor="#9aa1aa" />
            <stop offset="0.95" stopColor="#f6f8fa" />
            <stop offset="1" stopColor="#5f656d" />
          </linearGradient>
          <linearGradient id="tc-ps-metal-light" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.45" />
            <stop offset="0.25" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.8" stopColor="#000000" stopOpacity="0" />
            <stop offset="1" stopColor="#000000" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="tc-ps-button" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#e3e7eb" />
            <stop offset="0.5" stopColor="#8e959e" />
            <stop offset="1" stopColor="#c4c9cf" />
          </linearGradient>
          <linearGradient id="tc-ps-glass" x1="0" y1="0" x2="0.6" y2="1">
            <stop offset="0" stopColor="#15171b" />
            <stop offset="1" stopColor="#050607" />
          </linearGradient>
          <linearGradient id="tc-ps-reflect" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.07" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="tc-ps-wall" cx="0.5" cy="0.18" r="0.95">
            <stop offset="0" stopColor="#2f6bff" />
            <stop offset="0.38" stopColor="#0f2a7a" />
            <stop offset="0.75" stopColor="#050b22" />
            <stop offset="1" stopColor="#020309" />
          </radialGradient>
          <radialGradient id="tc-ps-halo" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#2f6bff" stopOpacity="0.42" />
            <stop offset="0.6" stopColor="#2f6bff" stopOpacity="0.12" />
            <stop offset="1" stopColor="#2f6bff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="tc-ps-scan-band" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#2f6bff" stopOpacity="0" />
            <stop offset="1" stopColor="#2f6bff" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="tc-ps-logo-frame" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#6f97ff" />
            <stop offset="1" stopColor="#2f6bff" />
          </linearGradient>
          <linearGradient id="tc-ps-logo-t" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#b5d2ff" />
          </linearGradient>
          <linearGradient id="tc-ps-sheen-grad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Halo azul que se enciende con la pantalla. */}
        <ellipse className="tc-ps-glow" cx="160" cy="300" rx="235" ry="330" fill="url(#tc-ps-halo)" />

        {/* Botones laterales y cuerpo de aluminio. */}
        <g fill="url(#tc-ps-button)">
          <rect x="16.5" y="112" width="4.5" height="26" rx="2" />
          <rect x="16.5" y="160" width="4.5" height="48" rx="2" />
          <rect x="16.5" y="220" width="4.5" height="48" rx="2" />
          <rect x="299" y="182" width="4.5" height="78" rx="2" />
        </g>
        <rect x="20" y="10" width="280" height="580" rx="50" fill="url(#tc-ps-metal)" />
        <rect x="20" y="10" width="280" height="580" rx="50" fill="url(#tc-ps-metal-light)" />
        <rect x="21.5" y="11.5" width="277" height="577" rx="48.5" fill="none" stroke="#ffffff" strokeOpacity="0.6" />
        <g fill="#3f444b">
          <rect x="20" y="78" width="4" height="3" />
          <rect x="296" y="78" width="4" height="3" />
          <rect x="20" y="520" width="4" height="3" />
          <rect x="296" y="520" width="4" height="3" />
        </g>
        <rect x="24" y="14" width="272" height="572" rx="46" fill="#030304" />

        {/* Lo que se ve al levantar la pantalla: placa, batería y el conector del módulo. */}
        <g clipPath="url(#tc-ps-screen)">
          <rect {...SCREEN} fill="#24272c" />
          <rect x="52" y="44" width="216" height="128" rx="14" fill="#2f333a" stroke="#454a52" />
          <g fill="#474c55">
            <rect x="70" y="64" width="44" height="30" rx="4" />
            <rect x="124" y="64" width="26" height="18" rx="3" />
            <rect x="124" y="92" width="62" height="22" rx="3" />
            <rect x="198" y="64" width="50" height="50" rx="6" />
          </g>
          <rect x="62" y="196" width="196" height="318" rx="16" fill="#33373e" stroke="#4d525b" />
          <rect x="84" y="222" width="152" height="10" rx="5" fill="#40454d" />
          <rect x="132" y="536" width="56" height="20" rx="4" fill="#4a4f58" stroke="#646a74" />
        </g>

        {/* Pantalla rota: vidrio apagado, rajadura y la línea del diagnóstico. */}
        <g className="tc-ps-old">
          <g clipPath="url(#tc-ps-screen)">
            <rect {...SCREEN} fill="url(#tc-ps-glass)" />
            <polygon points="31,21 140,21 31,330" fill="url(#tc-ps-reflect)" />
            <g className="tc-ps-glitch" fill="none">
              <path d="M196 21V579" stroke="#49ff8a" strokeOpacity="0.5" strokeWidth="1.6" />
              <path d="M203 21V579" stroke="#ff4fd8" strokeOpacity="0.4" />
            </g>
            <g fill="#ffffff">
              <polygon points="252,84 238,70 262,66" fillOpacity="0.07" />
              <polygon points="252,84 268,104 250,104" fillOpacity="0.05" />
              <polygon points="252,84 272,90 289,97 289,70 262,66" fillOpacity="0.03" />
            </g>
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
              {CRACK.map((d) => <path key={d} d={d} stroke="#ffffff" strokeOpacity="0.08" strokeWidth="3.5" />)}
              {CRACK.map((d) => <path key={`${d}-line`} d={d} stroke="#e6ecf3" strokeOpacity="0.85" strokeWidth="1.1" />)}
            </g>
            <circle cx="252" cy="84" r="2.6" fill="#ffffff" />
            <g className="tc-ps-scan">
              <rect x="31" y="-29" width="258" height="50" fill="url(#tc-ps-scan-band)" />
              <rect x="31" y="19.5" width="258" height="2.5" fill="#b5d2ff" />
            </g>
          </g>
          <g className="tc-ps-mark" style={{ animationDelay: "1.2s" }}>
            <circle className="tc-ps-pulse" cx="252" cy="84" r="16" fill="none" stroke="#6f97ff" strokeWidth="1.5" style={{ animationDelay: "1.2s" }} />
            <circle cx="252" cy="84" r="16" fill="#2f6bff" fillOpacity="0.18" stroke="#2f6bff" strokeWidth="2.4" />
          </g>
          <g className="tc-ps-mark" style={{ animationDelay: "1.8s" }}>
            <rect className="tc-ps-pulse" x="128" y="532" width="64" height="28" rx="8" fill="none" stroke="#6f97ff" strokeWidth="1.5" style={{ animationDelay: "1.8s" }} />
            <rect x="128" y="532" width="64" height="28" rx="8" fill="#2f6bff" fillOpacity="0.18" stroke="#2f6bff" strokeWidth="2.4" strokeDasharray="6 4" />
          </g>
        </g>

        {/* Módulo nuevo: entra, encaja y arranca. */}
        <g className="tc-ps-new">
          <g clipPath="url(#tc-ps-screen)">
            <rect {...SCREEN} fill="url(#tc-ps-glass)" />
            <g className="tc-ps-on">
              <rect {...SCREEN} fill="url(#tc-ps-wall)" />
              <g className="tc-ps-logo">
                <svg x="108" y="218" width="104" height="127" viewBox="320 170 1360 1660">
                  <path d={OUTER} fill="url(#tc-ps-logo-frame)" />
                  <path d={T} fill="url(#tc-ps-logo-t)" />
                </svg>
              </g>
              <text className="tc-ps-lock font-display" x="160" y="148" textAnchor="middle" fontSize="70" fontWeight="600" fill="#ffffff">17:30</text>
              <g fill="#ffffff">
                <text x="64" y="47" fontSize="14" fontWeight="600">17:30</text>
                <rect x="226" y="40" width="3" height="6" rx="1" />
                <rect x="231" y="38" width="3" height="8" rx="1" />
                <rect x="236" y="36" width="3" height="10" rx="1" />
                <rect x="241" y="34" width="3" height="12" rx="1" fillOpacity="0.4" />
                <rect x="252" y="35" width="24" height="12" rx="3.5" fill="none" stroke="#ffffff" strokeOpacity="0.55" />
                <rect x="277.5" y="39" width="2" height="4" rx="1" fillOpacity="0.55" />
                <rect className="tc-ps-batt" x="254" y="37" width="20" height="8" rx="2" fill="#34c759" />
              </g>
              <rect x="115" y="562" width="90" height="4.5" rx="2.25" fill="#ffffff" fillOpacity="0.7" />
            </g>
            <polygon points="31,21 120,21 31,260" fill="url(#tc-ps-reflect)" />
          </g>
          <rect className="tc-ps-flash" {...SCREEN} fill="none" stroke="#dbe6ff" strokeWidth="2.5" pathLength={1} strokeDasharray="0.16 0.34" />
        </g>

        {/* Brillo que cruza el vidrio de tanto en tanto, ya reparado. */}
        <g clipPath="url(#tc-ps-screen)">
          <g transform="rotate(18 160 300)">
            <rect className="tc-ps-sheen" x="-150" y="-120" width="80" height="840" fill="url(#tc-ps-sheen-grad)" />
          </g>
        </g>

        <rect x="130" y="33" width="60" height="19" rx="9.5" fill="#000000" />
        <circle cx="178" cy="42.5" r="4" fill="#0c1730" />
      </svg>

      {/* Aviso de WhatsApp: tarjeta HTML para que el texto se lea grande y nítido. */}
      <div className="tc-ps-note absolute inset-x-0 top-[33%] flex items-start gap-3 rounded-[22px] bg-tc-paper/95 p-3.5 text-base leading-snug text-tc-charcoal shadow-[0_20px_44px_-14px_rgba(0,0,0,0.85)] ring-1 ring-black/5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-tc-paper">
          <BsWhatsapp className="h-6 w-6" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-baseline justify-between gap-2">
            <strong className="font-semibold">Team Celular</strong>
            <span className="text-tc-smoke">ahora</span>
          </span>
          <span className="block">Tu celular está listo para retirar.</span>
        </span>
      </div>
    </div>
  );
}
