/**
 * Precios públicos de reparación de iPhone. Fuente única: alimenta la tabla de
 * la guía y las páginas por modelo, para que no vuelvan a divergir.
 *
 * Solo precio de venta. Los costos de repuesto son datos internos y no se
 * publican ni se guardan acá.
 *
 * Lista aprobada por el negocio el 29/12/2026. Todos los valores son en efectivo;
 * transferencia y 3 cuotas se calculan con `paymentPrices`.
 */

/** Día del último cambio de precios. Cambiar solo cuando cambia algún número. */
export const IPHONE_PRICES_UPDATED_ISO = "2026-12-29";
const longDate = (locale: string) =>
  new Date(`${IPHONE_PRICES_UPDATED_ISO}T12:00:00Z`).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const IPHONE_PRICES_UPDATED = longDate("es-AR");
export const IPHONE_PRICES_UPDATED_EN = longDate("en-US");
export const IPHONE_CONTENT_REVIEWED = "29 de diciembre de 2026";

export interface IphoneModelPrice {
  /** Slug de URL, ej. "14-pro-max" */
  slug: string;
  /** Nombre comercial, ej. "iPhone 14 Pro Max" */
  name: string;
  /** Cambio de pantalla en efectivo, en ARS. null = a consultar. */
  screen: number | null;
  /** Calidad del repuesto a la que corresponde `screen`. */
  screenQuality: string;
  /** Opción de pantalla más económica. */
  screenAlternative?: { quality: string; price: number };
  /** Cambio de batería económica en efectivo, en ARS. null = a consultar. */
  battery: number | null;
  /** Cambio de batería Ampsentrix en efectivo, en ARS. */
  batteryAmpsentrix?: number;
  /** Cambio del flex de carga en efectivo, en ARS. */
  chargingFlex: number;
}

/** Aclaración obligatoria donde se muestre un precio de iPhone. */
export const IPHONE_PAYMENT_MESSAGE =
  "Los precios de iPhone son en efectivo: por transferencia suman 10\u00a0% y en 3 cuotas con tarjeta, 16\u00a0%.";

/** Confirmado por el taller el 29/12/2026 para todos los modelos que reparamos. */
export const IPHONE_NO_WARNING_MESSAGE =
  "En los cambios de pantalla y batería de iPhone que hacemos no aparece el aviso de pieza desconocida.";

/** Lo que se paga según el medio, redondeado hacia arriba a $100. */
export function paymentPrices(cash: number) {
  const plus = (percent: number) => Math.ceil((cash * (100 + percent)) / 10_000) * 100;
  return { cash, transfer: plus(10), installments: plus(16) };
}

/**
 * Frase que aclara a qué calidad corresponde el precio de pantalla y, si hay,
 * la otra opción.
 */
export function screenOptionsText(model: IphoneModelPrice): string {
  const alt = model.screenAlternative;
  if (!alt) return `Ese precio corresponde a pantalla ${model.screenQuality}.`;
  // El precio que se muestra primero es el "desde": la frase nombra cada opción con su valor.
  const cheapest = `La opción más económica es pantalla ${alt.quality} a ARS ${alt.price.toLocaleString("es-AR")}.`;
  if (model.screen === null) return cheapest;
  return `${cheapest} Con pantalla ${model.screenQuality} sale ARS ${model.screen.toLocaleString("es-AR")}.`;
}

/** Menor precio de pantalla publicado del modelo, contando la opción más económica. */
export function lowestScreenPrice(model: IphoneModelPrice): number | null {
  const options = [model.screen, model.screenAlternative?.price ?? null].filter((v): v is number => v !== null);
  return options.length ? Math.min(...options) : null;
}

/** "desde $ X" si el modelo tiene más de una opción de pantalla; si no, el precio. */
export function screenPriceLabel(model: IphoneModelPrice): string {
  const lowest = lowestScreenPrice(model);
  return model.screenAlternative && lowest !== null ? `desde ${formatArs(lowest)}` : priceLabel(lowest);
}

/** "desde " si el modelo tiene más de una opción de batería; si no, vacío. */
export function batteryPrefix(model: IphoneModelPrice): string {
  return model.batteryAmpsentrix ? "desde " : "";
}

/** Precios de batería publicados del modelo, de menor a mayor. */
export function batteryPrices(model: IphoneModelPrice): number[] {
  return [model.battery, model.batteryAmpsentrix].filter((v): v is number => typeof v === "number");
}

export const IPHONE_MODELS: IphoneModelPrice[] = [
  { slug: "11", name: "iPhone 11", screen: 126000, screenQuality: "Incell", battery: 76000, batteryAmpsentrix: 99000, chargingFlex: 85000 },
  { slug: "11-pro", name: "iPhone 11 Pro", screen: 135000, screenQuality: "Incell", battery: 90000, batteryAmpsentrix: 117000, chargingFlex: 144000 },
  { slug: "11-pro-max", name: "iPhone 11 Pro Max", screen: 180000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 135000 }, battery: 90000, batteryAmpsentrix: 135000, chargingFlex: 145000 },
  { slug: "12-mini", name: "iPhone 12 Mini", screen: 162000, screenQuality: "Incell", battery: 85000, batteryAmpsentrix: 108000, chargingFlex: 110000 },
  { slug: "12", name: "iPhone 12", screen: 207000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 153000 }, battery: 99000, batteryAmpsentrix: 117000, chargingFlex: 110000 },
  { slug: "12-pro", name: "iPhone 12 Pro", screen: 207000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 153000 }, battery: 99000, batteryAmpsentrix: 135000, chargingFlex: 110000 },
  { slug: "12-pro-max", name: "iPhone 12 Pro Max", screen: 252000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 162000 }, battery: 108000, batteryAmpsentrix: 135000, chargingFlex: 125000 },
  { slug: "13-mini", name: "iPhone 13 Mini", screen: 180000, screenQuality: "Incell", battery: 85000, batteryAmpsentrix: 117000, chargingFlex: 130000 },
  { slug: "13", name: "iPhone 13", screen: 261000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 153000 }, battery: 99000, batteryAmpsentrix: 126000, chargingFlex: 125000 },
  { slug: "13-pro", name: "iPhone 13 Pro", screen: 288000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 171000 }, battery: 99000, batteryAmpsentrix: 135000, chargingFlex: 135000 },
  { slug: "13-pro-max", name: "iPhone 13 Pro Max", screen: 288000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 171000 }, battery: 108000, batteryAmpsentrix: 144000, chargingFlex: 140000 },
  { slug: "14", name: "iPhone 14", screen: 279000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 153000 }, battery: 108000, batteryAmpsentrix: 135000, chargingFlex: 140000 },
  { slug: "14-plus", name: "iPhone 14 Plus", screen: 297000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 171000 }, battery: 108000, batteryAmpsentrix: 144000, chargingFlex: 140000 },
  { slug: "14-pro", name: "iPhone 14 Pro", screen: 288000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 180000 }, battery: 108000, batteryAmpsentrix: 144000, chargingFlex: 150000 },
  { slug: "14-pro-max", name: "iPhone 14 Pro Max", screen: 288000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 189000 }, battery: 117000, batteryAmpsentrix: 171000, chargingFlex: 160000 },
  { slug: "15", name: "iPhone 15", screen: 297000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 171000 }, battery: 108000, batteryAmpsentrix: 144000, chargingFlex: 160000 },
  { slug: "15-plus", name: "iPhone 15 Plus", screen: 324000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 207000 }, battery: 117000, batteryAmpsentrix: 153000, chargingFlex: 175000 },
  { slug: "15-pro", name: "iPhone 15 Pro", screen: 324000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 180000 }, battery: 117000, batteryAmpsentrix: 162000, chargingFlex: 165000 },
  { slug: "15-pro-max", name: "iPhone 15 Pro Max", screen: 342000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 189000 }, battery: 126000, batteryAmpsentrix: 171000, chargingFlex: 175000 },
  { slug: "16", name: "iPhone 16", screen: 351000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 234000 }, battery: 117000, batteryAmpsentrix: 171000, chargingFlex: 195000 },
  { slug: "16-plus", name: "iPhone 16 Plus", screen: 360000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 234000 }, battery: 135000, batteryAmpsentrix: 189000, chargingFlex: 200000 },
  { slug: "16-pro", name: "iPhone 16 Pro", screen: 450000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 252000 }, battery: 117000, batteryAmpsentrix: 189000, chargingFlex: 190000 },
  { slug: "16-pro-max", name: "iPhone 16 Pro Max", screen: 495000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 261000 }, battery: 126000, batteryAmpsentrix: 216000, chargingFlex: 190000 },
  { slug: "17", name: "iPhone 17", screen: 432000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 252000 }, battery: null, chargingFlex: 255000 },
  { slug: "17-pro", name: "iPhone 17 Pro", screen: 450000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 252000 }, battery: null, chargingFlex: 300000 },
  { slug: "17-pro-max", name: "iPhone 17 Pro Max", screen: 540000, screenQuality: "Soft OLED", screenAlternative: { quality: "Incell", price: 261000 }, battery: null, chargingFlex: 300000 },
];

/**
 * Modelos con página propia. Se limita a los que tienen demanda medida en
 * Search Console: una página por modelo solo se justifica si alguien la busca.
 *
 * Umbral actual: 5+ impresiones en 28 días. Los 12 modelos restantes quedan
 * cubiertos por la guía general hasta que muestren demanda propia; publicar
 * los 26 seria repetir el problema de contenido delgado de /tienda.
 *
 * Impresiones al 2026-08-09: 14 Pro Max 24, 13 17, 11 16, 12 14, 14 9,
 * 13 Mini 7, 13 Pro 7, 14 Pro 5.
 */
export const IPHONE_MODELS_WITH_PAGE = [
  "11",
  "12",
  "13",
  "13-mini",
  "13-pro",
  "14",
  "14-pro",
  "14-pro-max",
] as const;

/**
 * Datos del equipo original y orientación por falla. La ficha de Apple describe
 * el hardware de fábrica, no la calidad ni la disponibilidad del repuesto.
 */
export interface IphoneModelNotes {
  summary: string;
  specsUrl: string;
  /** Tecnología del panel: define el repuesto y el precio del módulo. */
  panel: string;
  /** Puerto de carga: define el repuesto del pin. */
  port: string;
  /** 2-4 particularidades reales del modelo en el taller. */
  notes: string[];
}

export const IPHONE_MODEL_NOTES: Record<string, IphoneModelNotes> = {
  "11": {
    summary: "El iPhone 11 usa una pantalla LCD de 6,1 pulgadas, a diferencia de los modelos OLED de esta lista. Si el vidrio está roto, la imagen tiene manchas o el táctil falla, necesitás cotizar el módulo específico del 11, no el del 11 Pro.",
    specsUrl: "https://support.apple.com/es-la/111865",
    panel: 'LCD IPS de 6,1"',
    port: "Lightning",
    notes: [
      "Vidrio, imagen y táctil: cambiamos el módulo completo. Contanos si todavía muestra imagen y si responde al toque; son dos datos distintos para revisar el daño antes de abrirlo.",
      "Batería y carga: este modelo tiene conector Lightning y admite carga inalámbrica Qi. Si carga de forma inalámbrica pero no por cable, contanos esa diferencia para revisar el recorrido de carga; no alcanza para decidir que hay que cambiar la batería.",
      "Cámara trasera: tiene dos cámaras de 12 MP, con gran angular y ultra gran angular. Si una imagen sale bien y la otra no, indicá en cuál ocurre. El vidrio exterior del lente y el módulo de cámara se presupuestan por separado.",
    ],
  },
  "12": {
    summary: "El iPhone 12 lleva pantalla OLED de 6,1 pulgadas, frente Ceramic Shield y carga MagSafe. Que tenga el mismo tamaño de pantalla que el iPhone 11 no significa que use el mismo repuesto. Para cotizar, distinguimos daño de pantalla, batería y carga por Lightning.",
    specsUrl: "https://support.apple.com/es-la/111876",
    panel: 'OLED Super Retina XDR de 6,1" con Ceramic Shield',
    port: "Lightning",
    notes: [
      "Pantalla OLED y Ceramic Shield: el vidrio frontal forma parte del conjunto que revisamos. Antes de instalar, aclaramos la tecnología del módulo disponible y las diferencias de brillo, color y True Tone respecto de la pantalla original.",
      "Carga por cable o MagSafe: el iPhone 12 admite ambos sistemas. Decinos si falla uno solo, los dos o si carga pero se descarga rápido; cada síntoma requiere una revisión distinta del puerto, la batería o la placa.",
      "Sin servicio: este equipo admite 5G, pero una pérdida de señal no confirma por sí sola una falla de módem. Revisamos la línea, la configuración y el equipo antes de presupuestar una intervención en placa.",
    ],
  },
  "13": {
    summary: "El iPhone 13 combina pantalla OLED de 6,1 pulgadas y dos cámaras traseras. Es distinto del 13 mini y del 13 Pro: el nombre completo importa al pedir pantalla, batería o cámara. Si ya fue reparado, contanos qué pieza se cambió y qué dejó de funcionar.",
    specsUrl: "https://support.apple.com/es-la/111872",
    panel: 'OLED Super Retina XDR de 6,1"',
    port: "Lightning",
    notes: [
      "Pantalla y Face ID: probamos el reconocimiento facial antes y después del trabajo. El estado de los sensores, la versión de iOS y el repuesto influyen en el resultado; no prometemos conservar funciones mediante una transferencia de chip en todos los casos.",
      "Aviso de pieza: si aparece después de una reparación anterior, mandanos el mensaje exacto del historial de piezas. El aviso, la ausencia de True Tone y una falla de Face ID son situaciones distintas y se revisan por separado.",
      "Cámara y batería: la cámara principal tiene estabilización por desplazamiento del sensor. Si la imagen tiembla o no enfoca, indicá si ocurre en foto, video o ambos. Si el problema es autonomía, pasanos la salud de batería y si se apaga o solamente dura menos.",
    ],
  },
  "13-mini": {
    summary: "El iPhone 13 mini usa una pantalla OLED de 5,4 pulgadas. Sus repuestos se cotizan por separado de los del iPhone 13 de 6,1 pulgadas, aunque compartan generación.",
    specsUrl: "https://support.apple.com/es-la/111873",
    panel: 'OLED Super Retina XDR de 5,4"',
    port: "Lightning",
    notes: [
      "Pantalla compacta: confirmá que en Ajustes figure iPhone 13 mini antes de pedir el módulo. No corresponde usar el precio ni la pieza del iPhone 13 común.",
      "Autonomía: mirá la salud de batería y contanos si se apaga con carga o si llega a cero más rápido. Medimos el consumo antes de decidir si necesita batería o revisión de otra falla.",
      "Face ID y True Tone se prueban por separado. Aclaramos qué funciones conserva el repuesto disponible y si requiere calibración, según el estado del equipo y la versión de iOS.",
    ],
  },
  "13-pro": {
    summary: "El iPhone 13 Pro tiene pantalla OLED de 6,1 pulgadas con ProMotion hasta 120 Hz, tres cámaras traseras y LiDAR. El módulo de pantalla se cotiza como Pro, no como iPhone 13 común.",
    specsUrl: "https://support.apple.com/es-la/111871",
    panel: 'OLED Super Retina XDR de 6,1" con ProMotion a 120 Hz',
    port: "Lightning",
    notes: [
      "ProMotion: antes del cambio de pantalla aclaramos si el módulo disponible soporta la frecuencia variable del equipo original y qué diferencia hay en el presupuesto.",
      "Face ID y True Tone: comprobamos cómo funcionan al recibirlo. El repuesto y la calibración disponible condicionan el resultado; no damos una garantía universal de conservación por transferir un chip.",
      "Cámaras: contanos si falla el gran angular, el ultra gran angular o el teleobjetivo. Un lente exterior roto no obliga por sí solo a reemplazar las tres cámaras.",
    ],
  },
  "14": {
    summary: "El iPhone 14 tiene pantalla OLED de 6,1 pulgadas y dos cámaras traseras. Para pedir un repuesto hay que distinguirlo del 14 Plus y de los modelos Pro.",
    specsUrl: "https://support.apple.com/es-la/111850",
    panel: 'OLED Super Retina XDR de 6,1"',
    port: "Lightning",
    notes: [
      "Pantalla: usa OLED Super Retina XDR; no es el módulo con Dynamic Island de los modelos Pro. Confirmamos repuesto y funciones antes de presupuestar.",
      "Tapa o batería: si la parte trasera está rota o levantada, contanos si hubo un golpe o si se abrió sola. Primero se revisa el equipo antes de cambiar o volver a pegar la tapa.",
      "Face ID y True Tone: se prueban al ingreso y a la entrega. El alcance de la calibración depende del repuesto y del estado del equipo; no se promete resolver cualquier falla transfiriendo el chip de pantalla.",
    ],
  },
  "14-pro": {
    summary: "El iPhone 14 Pro usa una pantalla OLED de 6,1 pulgadas con Dynamic Island, ProMotion y pantalla siempre activa. Su cámara principal es de 48 MP. Antes de cotizar, necesitamos saber si falla la imagen, el táctil, Face ID o una cámara concreta.",
    specsUrl: "https://support.apple.com/es-la/111849",
    panel: 'OLED de 6,1" con Dynamic Island y ProMotion a 120 Hz',
    port: "Lightning",
    notes: [
      "Dynamic Island y Face ID: el recorte de pantalla no es lo mismo que el sistema de reconocimiento facial. Si la imagen funciona pero Face ID no, contanos ese síntoma para revisar los sensores antes de ofrecer un módulo nuevo.",
      "ProMotion y pantalla siempre activa: forman parte del equipo original. Preguntá qué funciones conserva la pantalla ofrecida; el precio publicado no describe por sí solo todas las prestaciones del repuesto.",
      "Cámara principal de 48 MP: tiene estabilización óptica por desplazamiento del sensor de segunda generación. Si tiembla, hace ruido o no enfoca, revisamos la cámara y su conexión antes de cotizar. No se puede confirmar la pieza averiada solo por el síntoma.",
    ],
  },
  "14-pro-max": {
    summary: "El iPhone 14 Pro Max lleva pantalla OLED de 6,7 pulgadas con Dynamic Island y ProMotion. Es más grande que el 14 Pro de 6,1 pulgadas: aunque compartan funciones, no usan el mismo módulo de pantalla ni el mismo precio de reparación.",
    specsUrl: "https://support.apple.com/es-la/111846",
    panel: 'OLED de 6,7" con Dynamic Island y ProMotion a 120 Hz',
    port: "Lightning",
    notes: [
      "Pantalla de 6,7 pulgadas: si aparecen líneas, manchas o zonas sin táctil, contanos si empezó después de un golpe. Verificamos el panel y las conexiones antes de instalar; aclaramos soporte de ProMotion, brillo y pantalla siempre activa del repuesto.",
      "Batería y autonomía: indicá la salud de batería y si calienta, se apaga o pierde carga estando en reposo. El tamaño del Pro Max no permite descartar desgaste de batería ni confirmar una falla de placa sin medirlo.",
      "Cámara principal de 48 MP y teleobjetivo: señalá en qué aumento aparece la falla y si pasa también al grabar. El diagnóstico de cámara se cotiza por separado de pantalla y batería.",
    ],
  },
};

export function getIphoneModel(slug: string): IphoneModelPrice | undefined {
  return IPHONE_MODELS.find((model) => model.slug === slug);
}

/**
 * La página de modelo que corresponde a un producto viejo de cambio de batería
 * de la tienda, ej. `cambio-de-bateria-iphone-13-ck-13` → iPhone 13.
 *
 * Había 2 o 3 productos casi iguales por modelo (uno por marca de batería) y
 * Google todavía los muestra para "cambio bateria iphone 13". Ya no existen en
 * el catálogo: la ficha de la tienda los redirige a la página del modelo.
 *
 * Gana el slug más largo de todo el catálogo, así `13-pro-max` no se confunde
 * con `13-pro`; si ese modelo no tiene página propia, no hay enlace.
 */
export function iphoneModelPageForProductSlug(productSlug: string): IphoneModelPrice | undefined {
  const prefix = "cambio-de-bateria-iphone-";
  if (!productSlug.startsWith(prefix)) return undefined;
  const rest = productSlug.slice(prefix.length);
  const match = IPHONE_MODELS.filter((m) => rest.startsWith(`${m.slug}-`)).sort(
    (a, b) => b.slug.length - a.slug.length,
  )[0];
  return match && (IPHONE_MODELS_WITH_PAGE as readonly string[]).includes(match.slug) ? match : undefined;
}

export function getIphoneModelNotes(slug: string): IphoneModelNotes | undefined {
  return IPHONE_MODEL_NOTES[slug];
}

/** Formatea un precio en pesos argentinos, ej. "$249.900". */
export function formatArs(value: number): string {
  return `$${value.toLocaleString("es-AR")}`;
}

export function priceLabel(value: number | null): string {
  return value === null ? "A consultar" : formatArs(value);
}
