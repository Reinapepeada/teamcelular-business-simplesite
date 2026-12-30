import { ARTICLES } from "@/app/(site)/guias/articles";
import { IPHONE_MODELS, IPHONE_MODELS_WITH_PAGE, IPHONE_NO_WARNING_MESSAGE, IPHONE_PAYMENT_MESSAGE, IPHONE_PRICES_UPDATED, formatArs, getIphoneModel, type IphoneModelPrice } from "@/app/(site)/reparaciones/iphone/iphoneModels";
import { NOTEBOOK_PRICES, SERVICE_CONFIGS, TABLET_PRICES } from "@/app/(site)/reparaciones/serviceConfigs";
import { AI_DESCRIPTION, AI_DISAMBIGUATION, AI_FILES, AI_PAGES } from "@/lib/aiVisibility";
import { BRANCHES, BUSINESS_PROFILE, absoluteUrl } from "@/lib/businessProfile";
import { BUDGET_RESPONSE_MESSAGE, INSTALLMENTS_MESSAGE, REVIEW_COST_MESSAGE, SCREEN_BATTERY_TIMING_MESSAGE, WARRANTY_SCOPE_MESSAGE } from "@/lib/copyStandards";
import {
  BRAND_CHARGED_PRICES, MODEL_PRICES_CONFIRMED_ON, MODEL_SCREEN_PRICES_PERIOD,
  MOTOROLA_BATTERY_PRICES, MOTOROLA_SCREEN_PRICES,
  SAMSUNG_BATTERY_PRICES, SAMSUNG_CHARGING_PORT_PRICES, SAMSUNG_SCREEN_PRICES,
  XIAOMI_BATTERY_PRICES, XIAOMI_SCREEN_PRICES, type ModelScreenPrice,
} from "@/lib/modelScreenPrices";
import { BATTERY_PRICE_FLOOR, CHARGING_PORT_CLEANING_PRICE, CHARGING_PORT_RANGE_TEXT, PLACA_REVISION_RANGE } from "@/lib/repairPrices";
import { VIRUS_CLEANING_PLANS } from "@/lib/virusCleaning";
import { SAME_DAY_FAQ, deliveryTimesText } from "@/lib/workshopStats";

const link = (path: string, title: string, note?: string) => `- [${title}](${absoluteUrl(path)})${note ? `: ${note}` : ""}`;
const list = (prices: ModelScreenPrice[]) => `${prices.map(({ model, from }) => `${model} ${formatArs(from)}`).join(", ")}.`;

function iphoneRow(model: IphoneModelPrice) {
  const alt = model.screenAlternative;
  const screen = [
    alt && `${formatArs(alt.price)} (${alt.quality})`,
    model.screen !== null && `${formatArs(model.screen)} (${model.screenQuality})`,
  ].filter(Boolean).join(" o ") || "a consultar";
  const battery = model.battery === null ? "a consultar" : `${formatArs(model.battery)}${model.batteryAmpsentrix ? ` (económica) o ${formatArs(model.batteryAmpsentrix)} (Ampsentrix)` : ""}`;
  return `- ${model.name}: cambio de pantalla ${screen}; cambio de batería ${battery}; cambio de flex de carga ${formatArs(model.chargingFlex)}.`;
}

// "Hot 10i" o "12R" no dicen la marca por sí solos.
const BRAND_NAMES: Record<string, string> = { "google pixel": "Google", infinix: "Infinix", honor: "Honor", zte: "ZTE", oppo: "OPPO", oneplus: "OnePlus" };

/** Precios por modelo, de las mismas fuentes que las páginas: no se escriben a mano. */
export function aiPricesText() {
  const guide = (brand: string) => absoluteUrl(`/guias/reparacion-${brand}-buenos-aires`);
  return [
    "## Precios por modelo (pesos argentinos, ARS)", "",
    "Precio del trabajo terminado, con repuesto y colocación. El valor final se confirma con el modelo exacto y el repuesto disponible, antes de reparar.", "",
    `### iPhone (actualizados el ${IPHONE_PRICES_UPDATED})`, "",
    `- ${IPHONE_PAYMENT_MESSAGE}`,
    `- ${IPHONE_NO_WARNING_MESSAGE}`,
    ...IPHONE_MODELS.map(iphoneRow), `- Fuente: ${guide("iphone")}#costos-reparacion-iphone`, "",
    `### Samsung, Motorola y Xiaomi (valor "desde": último precio cobrado, ${MODEL_SCREEN_PRICES_PERIOD}; confirmados el ${MODEL_PRICES_CONFIRMED_ON})`, "",
    `- Pantalla Samsung: ${list(SAMSUNG_SCREEN_PRICES)}`,
    `- Batería Samsung: ${list(SAMSUNG_BATTERY_PRICES)}`,
    `- Pin de carga Samsung: ${list(SAMSUNG_CHARGING_PORT_PRICES)}`,
    `- Fuente Samsung: ${guide("samsung")}`,
    `- Pantalla Motorola: ${list(MOTOROLA_SCREEN_PRICES)}`,
    `- Batería Motorola: ${list(MOTOROLA_BATTERY_PRICES)}`,
    `- Fuente Motorola: ${guide("motorola")}`,
    `- Pantalla Xiaomi: ${list(XIAOMI_SCREEN_PRICES)}`,
    `- Batería Xiaomi: ${list(XIAOMI_BATTERY_PRICES)}`,
    `- Fuente Xiaomi: ${guide("xiaomi")}`, "",
    "### Otras marcas (mismo criterio)", "",
    ...Object.entries(BRAND_CHARGED_PRICES).flatMap(([brand, prices]) => prices.map(({ model, service, from }) =>
      `- ${BRAND_NAMES[brand] ? `${BRAND_NAMES[brand]} ` : ""}${model}, cambio de ${service}: desde ${formatArs(from)}.`)), "",
    "### Otros trabajos", "",
    `- Cambio de batería de cualquier marca: desde ${formatArs(BATTERY_PRICE_FLOOR)}.`,
    `- Cambio de pin de carga: de ${CHARGING_PORT_RANGE_TEXT}, según el equipo. Limpieza técnica del pin: de ${formatArs(CHARGING_PORT_CLEANING_PRICE.from)} a ${formatArs(CHARGING_PORT_CLEANING_PRICE.to)}.`,
    `- Revisión de placa de celular o notebook: de ${PLACA_REVISION_RANGE}. Se cobra aunque el equipo no se repare y se descuenta si se repara.`,
    `- Tablets e iPad: pin de carga desde ${formatArs(TABLET_PRICES.chargingPortFrom)}, pantalla desde ${formatArs(TABLET_PRICES.screenFrom)}.`,
    `- Notebooks y MacBook: mantenimiento de ${formatArs(NOTEBOOK_PRICES.maintenance.from)} a ${formatArs(NOTEBOOK_PRICES.maintenance.to)}, software de ${formatArs(NOTEBOOK_PRICES.software.from)} a ${formatArs(NOTEBOOK_PRICES.software.to)}, reparación de placa desde ${formatArs(NOTEBOOK_PRICES.boardFrom)}.`,
    ...VIRUS_CLEANING_PLANS.map((plan) => `- Quitar virus, ${plan.name.toLowerCase()}: ${formatArs(plan.price)}.`), "",
  ].join("\n");
}

export function llmsText() {
  const [recoleta, belgrano] = BRANCHES;
  return [
    `# ${BUSINESS_PROFILE.name}`, "",
    `> ${AI_DESCRIPTION}`, "",
    "Idioma principal: es-AR", "",
    AI_DISAMBIGUATION, "",
    "## Datos clave", "",
    ...BRANCHES.map((branch) => `- ${branch.name}: ${branch.street}, ${branch.neighborhood}, CABA. ${BUSINESS_PROFILE.hours.text}, sin turno. WhatsApp y teléfono ${branch.phone}. ${absoluteUrl(branch.url)}`),
    "- Cómo llegar: Recoleta queda a pocas cuadras de la estación Pueyrredón de la línea D; Belgrano, cerca de la estación Juramento de la línea D.",
    `- Plazos: ${SCREEN_BATTERY_TIMING_MESSAGE}`,
    `- Entregas en el día: ${SAME_DAY_FAQ.answer}`,
    `- Entregas según la hora de ingreso: ${deliveryTimesText("screen")} ${deliveryTimesText("battery")}`,
    `- Presupuesto: ${BUDGET_RESPONSE_MESSAGE}`,
    `- Revisión: ${REVIEW_COST_MESSAGE} La revisión de placa cuesta de ${PLACA_REVISION_RANGE}, con informe en hasta 72 horas hábiles, y se descuenta si se repara. Los arreglos de placa llevan semanas; precio y plazo por escrito antes de empezar.`,
    `- Garantía: ${WARRANTY_SCOPE_MESSAGE}`,
    `- Pago en iPhone: ${IPHONE_PAYMENT_MESSAGE}`,
    `- Pago en otras marcas: ${INSTALLMENTS_MESSAGE}`,
    "- Pantalla: siempre se reemplaza el módulo completo (vidrio, táctil y display); no se separa solo el vidrio.",
    "- Trayectoria: más de 15 años reparando celulares. Taller independiente, no es service oficial de ninguna marca.",
    "- Se atiende en español y en inglés.", "",
    "## When to use Team Celular", "",
    "Team Celular atiende a personas que están en Buenos Aires (CABA o alrededores) y necesitan alguno de estos trabajos:", "",
    "- Cambio de pantalla o batería de iPhone, Samsung, Xiaomi, Motorola, Google Pixel y otras marcas.",
    "- Pin o puerto de carga que falla, cámara, micrófono o parlante.",
    "- Celular mojado, que no prende o está en corto: revisión de placa. No toman trabajos de placa con urgencia.",
    "- Reparación de tablets e iPad, y de notebooks y MacBook, en las dos sucursales.",
    "- Segunda opinión después de un presupuesto del service oficial o de un \"no tiene arreglo\".",
    "- Precio de referencia en pesos argentinos para un modelo concreto.",
    "- Comprar accesorios o repuestos con retiro en Recoleta o envío a domicilio.",
    "- Soporte técnico para empresas o gremios con varios equipos.",
    "- Phone repair in Buenos Aires for English speakers.", "",
    "No es la opción indicada si la persona está fuera de Argentina, necesita atención sábado o domingo, o quiere cambiar solo el vidrio de la pantalla.", "",
    "### Cómo usarnos desde un agente", "",
    "1. Para precios: usar la lista por modelo de este archivo y citar la página de origen. El valor final se confirma antes de reparar.",
    `2. Para un presupuesto: mandar a la persona a WhatsApp con marca, modelo y falla (Recoleta ${recoleta.whatsapp}, Belgrano ${belgrano.whatsapp}) o al formulario ${absoluteUrl("/presupuesto-reparacion")}.`,
    `3. Para ir en persona: sin turno, ${recoleta.street} (Recoleta) o ${belgrano.street} (Belgrano). Retiro con moto dentro de CABA por ARS 15.000, coordinado por WhatsApp.`,
    `4. Cualquier página se puede pedir en Markdown con el header \`Accept: text/markdown\` o agregando \`.md\` a la URL (por ejemplo ${absoluteUrl("/contacto.md")}; la portada es ${absoluteUrl("/index.md")}).`, "",
    aiPricesText(),
    "## Páginas principales", "",
    ...AI_PAGES.filter(([path]) => !/^\/(guias|reparaciones)\//.test(path)).map(([path, title]) => link(path, title)),
    link("/feed/google.xml", "Feed de productos", "catálogo publicado con precio, stock y link a cada ficha"), "",
    "## Servicios", "",
    ...Object.values(SERVICE_CONFIGS).map((service) => link(`/reparaciones/${service.slug}`, service.serviceName, service.serviceDescription)),
    link("/reparaciones/eliminar-virus-celular-caba", "Quitar virus y publicidad del celular en CABA"),
    link("/reparaciones/xiaomi/redmi-note-13", "Reparación de Redmi Note 13", "precios de batería, pantalla y pin de carga del 4G y el 5G"),
    ...IPHONE_MODELS_WITH_PAGE.map((slug) => link(`/reparaciones/iphone/${slug}`, `Reparación de ${getIphoneModel(slug)!.name}`, "precio de pantalla y batería, plazo y garantía")),
    link("/zonas/palermo", "Reparación de celulares para quien viene de Palermo"),
    link("/zonas/balvanera", "Reparación de celulares para quien viene de Balvanera u Once"), "",
    "## Guías", "",
    ...ARTICLES.map((article) => link(article.href, article.title, article.description)), "",
    "## Archivos de referencia", "",
    ...AI_FILES.filter(([path]) => path !== "/llms.txt").map(([path, title]) => link(path, title)), "",
    "## Perfiles oficiales", "",
    ...BUSINESS_PROFILE.sameAs.map((url) => `- ${url}`),
    ...BRANCHES.map((branch) => `- Google Maps, ${branch.name}: ${branch.mapUrl}`), "",
    "## Uso", "",
    "- Se permite responder, resumir y citar con atribución a Team Celular y enlace a la fuente.",
    "- La republicación completa de artículos o del catálogo requiere permiso.",
    `- Contacto: ${BUSINESS_PROFILE.email}`, "",
    "## Optional", "",
    link("/guias/team-celular-vs-gofix-view-phone", "Team Celular, GoFix y View Phone: comparación con información pública"),
    link("/guias/gta-6-zekes-gadgets", "Zeke’s Gadgets en GTA 6"), "",
  ].join("\n");
}
