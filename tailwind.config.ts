import type { Config } from "tailwindcss";
import colors from "tailwindcss/colors";
import animate from "tailwindcss-animate";

// ESM puro: con require() Node 24 carga este .ts como ESM y `next dev` falla
// con "require is not defined".

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Lectura: Hanken Grotesk (cero sin barra, por los precios). Títulos: Big Shoulders (rótulo industrial).
        sans: ['"Hanken Grotesk"', '"Hanken Fallback"', "sans-serif"],
        display: ['"Big Shoulders"', '"Big Shoulders Fallback"', '"Arial Narrow"', "sans-serif"],
      },
      colors: {
        // Tokens que antes ponia el plugin de NextUI, con sus valores del tema
        // oscuro (el sitio fuerza dark): se usan en todo el sitio.
        primary: "#1766f2",
        secondary: "#6aa6ff",
        background: "#000000",
        foreground: "#ecedee",
        success: "#17c964",
        warning: "#f5a524",
        default: { 200: "#3f3f46" },
        slate: {
          ...colors.slate,
          700: "#424245",
          800: "#333336",
          900: "#1d1d1f",
          950: "#000000",
        },
        // Verde calido para WhatsApp/estado (el emerald de Tailwind es frio).
        emerald: {
          ...colors.emerald,
          400: "#4cd964",
          500: "#34c759",
          600: "#248a3d",
          700: "#1f7a35",
        },
        tc: {
          canvas: "#000000",
          paper: "#ffffff",
          silk: "#f5f5f7",
          mist: "#e6e8eb",
          // Texto corrido sobre negro: blanco cálido, 17:1 (el gris #d9dadd se leía apagado).
          ash: "#ece7dd",
          line: "#d2d2d7",
          steel: "#86868b",
          charcoal: "#1d1d1f",
          hover: "#262628",
          smoke: "#333336",
          graphite: "#383b40",
          action: "#1547a0",
          "action-hover": "#103676",
          link: "#b5d2ff",
          "link-ink": "#073f87",
          "link-soft": "#e2edff",
          indigo: "#292974",
          // Azul eléctrico de la marca sobre negro: brillo del isotipo animado.
          electric: "#2f6bff",
          success: "#abeac1",
          "success-ink": "#185337",
          "success-hover": "#103f2a",
          "success-soft": "#e6f7ec",
          warning: "#ffe1a0",
          caution: "#ffcda9",
          "warning-ink": "#653e08",
          "warning-soft": "#fff2d5",
          danger: "#ffced4",
          "danger-ink": "#792c3d",
          "danger-soft": "#fbe7eb",
        },
      },
      borderRadius: {
        card: "28px",
      },
      screens: {
        nav: "1265px",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
        "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  darkMode: "class",
  plugins: [
    animate,
    addVariablesForColors,
  ],
};
type Palette = { [key: string]: string | Palette };

// Igual que tailwindcss/lib/util/flattenColorPalette: { slate: { 700 } } -> "slate-700".
function flattenColorPalette(palette: Palette, prefix = ""): Record<string, string> {
  return Object.assign(
    {},
    ...Object.entries(palette).map(([key, value]) => {
      const name = key === "DEFAULT" ? prefix : prefix ? `${prefix}-${key}` : key;
      return typeof value === "string" ? { [name]: value } : flattenColorPalette(value, name);
    }),
  );
}

function addVariablesForColors({ addBase, theme }: any) {
  let allColors = flattenColorPalette(theme("colors"));
  let newVars = Object.fromEntries(
    Object.entries(allColors).map(([key, val]) => [`--${key}`, val])
  );

  addBase({
    ":root": newVars,
  });
}
export default config;
