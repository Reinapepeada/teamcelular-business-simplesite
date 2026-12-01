/**
 * Guías informativas de 2027 (accesorios, software y batería). La página, el
 * índice de guías y el sitemap leen de acá para no repetir título ni fecha.
 */
import { buildWebsiteMetadata } from "@/lib/seoMetadata";

const PUBLISHED = "2026-12-01T00:00:00-03:00";

export const INFO_GUIDES = {
  cargador: {
    path: "/guias/que-cargador-comprar-celular-2027",
    label: "Qué cargador comprar",
    title: "¿Qué cargador comprar para tu celular en 2027?",
    description: "Cuántos vatios acepta cada celular, qué dicen PD y PPS en la etiqueta y qué cable hace falta. Buscá tu modelo y mirá qué cargador le sirve.",
    readingTime: "7 min",
    about: ["Cargadores USB-C", "USB Power Delivery", "Carga rápida de celulares"],
    keywords: ["que cargador comprar", "cargador usb-c", "cuantos watts carga mi celular", "cargador pd pps"],
  },
  powerBank: {
    path: "/guias/power-bank-cuantas-cargas-avion-2027",
    label: "Power bank: cargas y avión",
    title: "Power bank en 2027: cuántas cargas da y cuál sube al avión",
    description: "Un power bank de 10.000 mAh no carga dos veces un celular de 5.000. Calculá las cargas reales y los Wh que cuentan para llevarlo en el avión.",
    readingTime: "6 min",
    about: ["Power banks", "Baterías de litio en vuelos", "Carga portátil"],
    keywords: ["power bank cuantas cargas", "power bank avion", "mah a wh", "power bank 20000 mah"],
  },
  actualizaciones: {
    path: "/guias/hasta-cuando-se-actualiza-mi-celular-2027",
    label: "Hasta cuándo se actualiza",
    title: "¿Hasta cuándo se actualiza tu celular? Lista para 2027",
    description: "Años de actualizaciones que promete cada marca y qué modelos se quedan sin parches en 2027. Buscá el tuyo antes de pagar un arreglo o un usado.",
    readingTime: "7 min",
    about: ["Actualizaciones de Android", "Actualizaciones de iOS", "Soporte de software de celulares"],
    keywords: ["hasta cuando se actualiza mi celular", "actualizaciones samsung", "iphone sin actualizaciones", "soporte android"],
  },
  bateria: {
    path: "/guias/baterias-reemplazables-2027",
    label: "Baterías reemplazables 2027",
    title: "Baterías que cambia el usuario: qué empieza en 2027",
    description: "Desde el 18 de febrero de 2027 Europa exige baterías que el usuario pueda sacar. Qué celulares quedan exceptuados y qué cambia en Argentina.",
    readingTime: "7 min",
    about: ["Baterías de celulares", "Reglamento europeo de baterías", "Cambio de batería"],
    keywords: ["baterias reemplazables 2027", "bateria extraible celular", "ciclos de carga bateria", "cuando cambiar la bateria"],
  },
  huellaPixel: {
    path: "/guias/calibrar-huella-google-pixel",
    label: "Calibrar la huella de un Pixel",
    title: "Cómo calibrar el sensor de huella de un Google Pixel",
    description: "Después de cambiar la pantalla de un Pixel 6 a 8a, 9a o 10a hay que calibrar la huella con la herramienta de Google. Pasos, requisitos y errores.",
    readingTime: "6 min",
    hubCategory: "Fallas frecuentes",
    about: ["Sensor de huella de Google Pixel", "Cambio de pantalla de Google Pixel", "Calibración de huella bajo pantalla"],
    keywords: ["calibrar huella pixel", "huella pixel no funciona despues de cambiar pantalla", "pixel fingerprint calibration", "no se puede usar el sensor de huellas dactilares"],
  },
  sacarBateria: {
    path: "/guias/como-se-saca-la-bateria-del-celular-2027",
    label: "Cómo se saca la batería",
    title: "¿Cómo se saca hoy la batería de un celular?",
    description: "En un iPhone 17 se suelta con una pila de 9 voltios, en un 18 Pro va con tornillos y en un Galaxy S25 sale con lengüetas. Qué método usa cada modelo.",
    readingTime: "7 min",
    hubCategory: "Reparaciones",
    about: ["Cambio de batería de celulares", "Adhesivo de liberación eléctrica", "Reparabilidad de celulares"],
    keywords: ["como se saca la bateria de un celular", "bateria iphone 17 adhesivo 9 voltios", "cambiar bateria iphone 16", "bateria con tornillos iphone 17 pro"],
  },
} as const;

export type InfoGuide = (typeof INFO_GUIDES)[keyof typeof INFO_GUIDES] & { publishedTime: string };

export const INFO_GUIDE_LIST: InfoGuide[] = Object.values(INFO_GUIDES).map((guide) => ({ ...guide, publishedTime: PUBLISHED }));

export const infoGuide = (key: keyof typeof INFO_GUIDES): InfoGuide => ({ ...INFO_GUIDES[key], publishedTime: PUBLISHED });

export function infoGuideMetadata(guide: InfoGuide) {
  const withBrand = `${guide.title} | Team Celular`;
  return buildWebsiteMetadata({
    path: guide.path,
    // Google corta el título cerca de los 60 caracteres: la marca entra solo si hay lugar.
    title: withBrand.length <= 62 ? withBrand : guide.title,
    description: guide.description,
    ogType: "article",
    keywords: [...guide.keywords],
    languages: { "es-AR": guide.path },
  });
}
