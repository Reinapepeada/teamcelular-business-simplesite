/**
 * Guías informativas de 2027 (accesorios, software y batería). La página, el
 * índice de guías y el sitemap leen de acá para no repetir título ni fecha.
 */
import { buildWebsiteMetadata } from "@/lib/seoMetadata";

const PUBLISHED = "2026-12-01T00:00:00-03:00";

export const INFO_GUIDES = {
  cargador: {
    path: "/guias/que-cargador-comprar-celular-2027",
    image: { path: "/images/cargadores.webp", width: 894, height: 858, alt: "Cargadores y cables para celulares" },
    label: "Qué cargador comprar",
    title: "¿Qué cargador comprar para tu celular en 2027?",
    description: "Cuántos vatios acepta cada celular, qué dicen PD y PPS en la etiqueta y qué cable hace falta. Buscá tu modelo y mirá qué cargador le sirve.",
    readingTime: "7 min",
    about: ["Cargadores USB-C", "USB Power Delivery", "Carga rápida de celulares"],
    keywords: ["que cargador comprar", "cargador usb-c", "cuantos watts carga mi celular", "cargador pd pps"],
  },
  powerBank: {
    path: "/guias/power-bank-cuantas-cargas-avion-2027",
    image: { path: "/images/social/power-bank.jpg", width: 724, height: 362, alt: "Ilustración de una batería portátil cargando un celular por USB-C", illustrative: true },
    label: "Power bank: cargas y avión",
    title: "Power bank en 2027: cuántas cargas da y cuál sube al avión",
    description: "Un power bank de 10.000 mAh no carga dos veces un celular de 5.000. Calculá las cargas reales y los Wh que cuentan para llevarlo en el avión.",
    readingTime: "6 min",
    about: ["Power banks", "Baterías de litio en vuelos", "Carga portátil"],
    keywords: ["power bank cuantas cargas", "power bank avion", "mah a wh", "power bank 20000 mah"],
  },
  actualizaciones: {
    path: "/guias/hasta-cuando-se-actualiza-mi-celular-2027",
    image: { path: "/images/social/actualizacion-celular.jpg", width: 724, height: 362, alt: "Ilustración de un celular instalando una actualización", illustrative: true },
    label: "Hasta cuándo se actualiza",
    title: "¿Hasta cuándo se actualiza tu celular? Lista para 2027",
    description: "Años de actualizaciones que promete cada marca y qué modelos se quedan sin parches en 2027. Buscá el tuyo antes de pagar un arreglo o un usado.",
    readingTime: "7 min",
    about: ["Actualizaciones de Android", "Actualizaciones de iOS", "Soporte de software de celulares"],
    keywords: ["hasta cuando se actualiza mi celular", "actualizaciones samsung", "iphone sin actualizaciones", "soporte android"],
  },
  bateria: {
    path: "/guias/baterias-reemplazables-2027",
    image: { path: "/images/guias/fallas/bateria.webp", width: 800, height: 600, alt: "Celular abierto con la batería a la vista" },
    label: "Baterías reemplazables 2027",
    title: "Baterías que cambia el usuario: qué empieza en 2027",
    description: "Desde el 18 de febrero de 2027 Europa exige baterías que el usuario pueda sacar. Qué celulares quedan exceptuados y qué cambia en Argentina.",
    readingTime: "7 min",
    about: ["Baterías de celulares", "Reglamento europeo de baterías", "Cambio de batería"],
    keywords: ["baterias reemplazables 2027", "bateria extraible celular", "ciclos de carga bateria", "cuando cambiar la bateria"],
  },
  huellaPixel: {
    path: "/guias/calibrar-huella-google-pixel",
    image: { path: "/images/google-pixel-9-hero.webp", width: 1200, height: 900, alt: "Google Pixel 9 sostenido con una mano" },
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
    image: { path: "/images/taller/pixel-6-pro-cambio-bateria.webp", width: 1200, height: 1296, alt: "Google Pixel 6 Pro abierto y con la batería retirada" },
    label: "Cómo se saca la batería",
    title: "¿Cómo se saca hoy la batería de un celular?",
    description: "En un iPhone 17 se suelta con una pila de 9 voltios, en un 18 Pro va con tornillos y en un Galaxy S25 sale con lengüetas. Qué método usa cada modelo.",
    readingTime: "7 min",
    hubCategory: "Reparaciones",
    about: ["Cambio de batería de celulares", "Adhesivo de liberación eléctrica", "Reparabilidad de celulares"],
    keywords: ["como se saca la bateria de un celular", "bateria iphone 17 adhesivo 9 voltios", "cambiar bateria iphone 16", "bateria con tornillos iphone 17 pro"],
  },
  asistenteIphone: {
    path: "/guias/asistente-de-reparacion-iphone",
    image: { path: "/images/guias/fallas/pantalla.webp", width: 800, height: 600, alt: "Módulo de pantalla separado de un celular" },
    label: "Asistente de reparación de iPhone",
    title: "¿Qué es el Asistente de reparación del iPhone y cómo se usa?",
    description: "Después de cambiar pantalla, batería o cámara, el iPhone pide terminar la reparación. Pasos del Asistente y qué significan Original, Usada y Desconocida.",
    readingTime: "7 min",
    hubCategory: "Reparaciones",
    about: ["Asistente de reparación de iPhone", "Historial de piezas y servicio", "Reparación de iPhone"],
    keywords: ["asistente de reparacion iphone", "finalizar reparacion iphone", "pieza desconocida iphone", "historial de piezas y servicio"],
  },
  comprarUsado: {
    path: "/guias/comprar-celular-usado-importado-2027",
    image: { path: "/images/guias/fpc/conector-en-placa.webp", width: 1440, height: 1080, alt: "Conector de un celular visto bajo microscopio" },
    label: "Comprar un celular usado",
    title: "¿Qué revisar antes de comprar un celular usado en 2027?",
    description: "Nueve controles antes de pagar un usado o un importado: IMEI en ENACOM, cuenta del dueño anterior, piezas, batería, parches, bandas y garantía.",
    readingTime: "8 min",
    about: ["Compra de celulares usados", "Consulta de IMEI en ENACOM", "Bloqueo de activación"],
    keywords: ["que revisar antes de comprar un celular usado", "consultar imei enacom", "comprar iphone usado", "celular importado bandas argentina"],
  },
  modoReparacion: {
    path: "/guias/modo-reparacion-celular-sin-dar-la-clave",
    image: { path: "/images/taller/pixel-6-pro-cambio-bateria.webp", width: 1200, height: 1296, alt: "Google Pixel 6 Pro abierto en el taller" },
    label: "Modo reparación",
    title: "¿Cómo dejar el celular en el taller sin dar la clave?",
    description: "Pixel y Samsung tienen un modo que esconde fotos y chats mientras reparan el equipo. Cómo activarlo, qué hacer en iPhone y qué copiar antes.",
    readingTime: "7 min",
    hubCategory: "Reparaciones",
    about: ["Modo de reparación de Android", "Modo mantenimiento de Samsung", "Privacidad en el servicio técnico"],
    keywords: ["modo reparacion celular", "modo mantenimiento samsung", "dejar celular en servicio tecnico sin clave", "preparar iphone para reparacion"],
  },
  esim: {
    path: "/guias/pasar-esim-a-otro-celular-argentina",
    image: { path: "/images/social/transferencia-esim.jpg", width: 724, height: 362, alt: "Ilustración de la transferencia de una eSIM entre dos celulares", illustrative: true },
    label: "Pasar la eSIM a otro celular",
    title: "¿Cómo pasar tu eSIM a otro celular en Argentina?",
    description: "En Claro y Movistar un cambio de equipo pide una eSIM nueva. Pasos por operador, qué pasa si el celular no prende y qué iPhone no traen bandeja de chip.",
    readingTime: "7 min",
    about: ["eSIM en Argentina", "Cambio de celular con eSIM", "Operadores móviles de Argentina"],
    keywords: ["pasar esim a otro celular", "esim claro argentina", "esim movistar argentina", "iphone solo esim argentina"],
  },
  cargaInalambrica: {
    path: "/guias/carga-inalambrica-qi2-magsafe-2027",
    image: { path: "/images/google-pixel-9-hero.webp", width: 1200, height: 900, alt: "Google Pixel con un accesorio magnético colocado en la parte trasera" },
    label: "Carga inalámbrica: Qi2 y 25 W",
    title: "Carga inalámbrica en 2027: qué cambia con Qi2 y los 25 W",
    description: "Qué celulares cargan a 25 W sin cable, cuáles necesitan funda magnética y cuáles no tienen carga inalámbrica. Vatios por modelo y qué cargador pedir.",
    readingTime: "7 min",
    about: ["Carga inalámbrica Qi2", "MagSafe", "Cargadores inalámbricos para celulares"],
    keywords: ["carga inalambrica qi2", "magsafe 25w", "cargador inalambrico iphone 17", "samsung s26 carga inalambrica"],
  },
  codigos: {
    path: "/guias/codigos-para-probar-celular-2027",
    image: { path: "/images/social/diagnostico-celular.jpg", width: 724, height: 362, alt: "Ilustración de un menú de pruebas de pantalla táctil y audio", illustrative: true },
    label: "Códigos para probar el celular",
    title: "Códigos para probar tu celular en 2027: pantalla y sensores",
    description: "Qué código abre el menú de prueba en Samsung, Xiaomi y Pixel, qué hacer en Motorola y iPhone, y qué códigos no marcar nunca. Probá antes de pagar un arreglo.",
    readingTime: "6 min",
    hubCategory: "Fallas frecuentes",
    published: "2026-12-08T00:00:00-03:00",
    about: ["Códigos de diagnóstico de celulares", "Menú de prueba de Samsung", "Diagnóstico de hardware de Android"],
    keywords: ["codigo para probar celular", "*#0*# samsung", "codigo para probar pantalla", "menu de prueba xiaomi", "diagnostico pixel *#*#7287#*#*"],
  },
  whatsapp: {
    path: "/guias/whatsapp-requisitos-celular-2027",
    image: { path: "/images/social/mensajeria-celular.jpg", width: 724, height: 362, alt: "Ilustración de un celular con dos mensajes en pantalla", illustrative: true },
    label: "Requisitos de WhatsApp",
    title: "¿Tu celular sigue teniendo WhatsApp en 2027?",
    description: "WhatsApp pide Android 6.0 o iOS 15.5 desde el 30 de noviembre de 2026. Cómo ver la versión de tu celular, qué iPhone viejos siguen adentro y cómo pasar los chats.",
    readingTime: "6 min",
    published: "2026-12-08T00:00:00-03:00",
    about: ["Requisitos de WhatsApp", "Versiones de Android e iOS", "Copia de seguridad de WhatsApp"],
    keywords: ["celulares sin whatsapp 2027", "whatsapp requisitos android", "whatsapp ios 15.5", "mi celular se queda sin whatsapp"],
  },
  saludBateria: {
    path: "/guias/salud-bateria-celular-2027",
    image: { path: "/images/guias/fallas/bateria.webp", width: 800, height: 600, alt: "Interior de un celular con la batería a la vista" },
    label: "Salud de la batería",
    title: "¿Cómo ver la salud de la batería del celular en 2027?",
    description: "Dónde ver la condición de la batería en iPhone, Samsung y Pixel, cuántos ciclos aguanta cada uno y qué número indica que conviene cambiarla.",
    readingTime: "6 min",
    hubCategory: "Reparaciones",
    published: "2026-12-08T00:00:00-03:00",
    about: ["Salud de la batería", "Ciclos de carga", "Cambio de batería de celulares"],
    keywords: ["como ver la salud de la bateria", "condicion de la bateria iphone", "estado de la bateria samsung", "ciclos de bateria pixel"],
  },
  calor: {
    path: "/guias/celular-se-calienta-verano-2027",
    image: { path: "/images/guias/fallas/bateria.webp", width: 800, height: 600, alt: "Interior de un celular con la batería a la vista" },
    label: "Celular que se calienta",
    title: "¿Por qué se calienta el celular? Guía para el verano 2027",
    description: "Hasta qué temperatura funciona un celular, qué hace cuando se pasa, por qué calienta después de actualizar y cuándo el calor indica una batería o un pin de carga dañados.",
    readingTime: "6 min",
    hubCategory: "Fallas frecuentes",
    published: "2026-12-08T00:00:00-03:00",
    about: ["Sobrecalentamiento de celulares", "Temperatura de uso de baterías de litio", "Batería hinchada"],
    keywords: ["por que se calienta mi celular", "celular caliente", "iphone necesita enfriarse", "celular se calienta al cargar"],
  },
  celularPerdido: {
    path: "/guias/encontrar-celular-perdido-robado-2027",
    image: { path: "/images/social/localizar-celular.jpg", width: 724, height: 362, alt: "Ilustración de un mapa con la ubicación de un celular", illustrative: true },
    label: "Celular perdido o robado",
    title: "Celular perdido o robado en 2027: cómo encontrarlo y bloquearlo",
    description: "Cómo ubicar un Android, un iPhone o un Samsung desde la computadora, cuándo borrarlo, cómo bloquear el IMEI con el *910 y qué hacer con WhatsApp.",
    readingTime: "7 min",
    published: "2026-12-08T00:00:00-03:00",
    about: ["Localizar un celular perdido", "Bloqueo de IMEI en Argentina", "Celular robado"],
    keywords: ["localizar celular", "como encontrar mi celular", "celular robado que hacer", "bloquear imei argentina"],
  },
} as const;

export type InfoGuide = (typeof INFO_GUIDES)[keyof typeof INFO_GUIDES] & { publishedTime: string; image?: { path: string; width: number; height: number; alt: string; illustrative?: boolean } };

// Las guías de tandas posteriores llevan su propia fecha en `published`.
const withDate = (guide: (typeof INFO_GUIDES)[keyof typeof INFO_GUIDES]): InfoGuide => ({ ...guide, publishedTime: "published" in guide ? guide.published : PUBLISHED });

export const INFO_GUIDE_LIST: InfoGuide[] = Object.values(INFO_GUIDES).map(withDate);

export const infoGuide = (key: keyof typeof INFO_GUIDES): InfoGuide => withDate(INFO_GUIDES[key]);

export function infoGuideMetadata(guide: InfoGuide) {
  const withBrand = `${guide.title} | Team Celular`;
  return buildWebsiteMetadata({
    path: guide.path,
    // Google corta el título cerca de los 60 caracteres: la marca entra solo si hay lugar.
    title: withBrand.length <= 62 ? withBrand : guide.title,
    description: guide.description,
    ogType: "article",
    openGraphImagePath: guide.image?.path,
    openGraphImageDimensions: guide.image,
    openGraphImageAlt: guide.image?.alt,
    keywords: [...guide.keywords],
    languages: { "es-AR": guide.path },
  });
}
