import { BATTERY_WARRANTY_MESSAGE, SCREEN_WARRANTY_MESSAGE, CHARGING_PORT_WARRANTY_MESSAGE } from "@/lib/copyStandards";
import type { ServiceLandingConfig } from "./serviceLanding";
import { IPHONE_NO_WARNING_MESSAGE, IPHONE_PAYMENT_MESSAGE, batteryPrefix, batteryPrices, screenPriceLabel } from "./iphone/iphoneModels";
import { BATTERY_PRICE_FLOOR, BRAND_REPAIR_PRICES, CHARGING_PORT_CLEANING_PRICE, CHARGING_PORT_PRICE, CHARGING_PORT_RANGE_TEXT, IPHONE_CHARGING_FLEX_PRICE, PLACA_REVISION_PRICE, PLACA_REVISION_RANGE, SAMSUNG_CHARGING_PORT_PRICES, formatArsPrice } from "@/lib/repairPrices";
import { IPHONE_MODELS } from "@/app/(site)/reparaciones/iphone/iphoneModels";
import { BUSINESS_PROFILE } from "@/lib/businessProfile";
import { INSTALLMENTS_MESSAGE, IPHONE_PARTS_WARRANTY_MESSAGE, SCREEN_BATTERY_TIMING_MESSAGE } from "@/lib/copyStandards";
import { CHARGING_PORT_SAME_DAY, WORKSHOP_PERIOD, deliveryTimesText } from "@/lib/workshopStats";

// Precios del primer parrafo de cambio de pantalla: misma fuente que las tablas.
// "desde" el piso del modelo: el iPhone 13 tiene una opción de pantalla más económica.
const IPHONE_13 = IPHONE_MODELS.find((m) => m.slug === "13");
const IPHONE_13_SCREEN = IPHONE_13 ? screenPriceLabel(IPHONE_13) : "A consultar";
const IPHONE_13_BATTERY = IPHONE_13?.battery ? `${batteryPrefix(IPHONE_13)}${formatArsPrice(IPHONE_13.battery)}` : "A consultar";
const PLACA_REVISION = PLACA_REVISION_RANGE;
const IPHONE_BATTERIES = IPHONE_MODELS.flatMap(batteryPrices);
const IPHONE_BATTERY_FROM = Math.min(...IPHONE_BATTERIES);
const IPHONE_BATTERY_TO = Math.max(...IPHONE_BATTERIES);

// Flex, tapa, cámara y audio: 90 días en iPhone y 30 en otras marcas, confirmado por el negocio el 28/12/2026.
const IPHONE_AND_OTHERS_WARRANTY = `${IPHONE_PARTS_WARRANTY_MESSAGE} En otras marcas son 30 días. Se suma a la garantía que fija la ley.`;

// Rangos cobrados en notebooks y PC de Team Celular (Fixbee, nov 2025 a nov 2026). Pocos casos por trabajo: revisar al actualizar.
export const NOTEBOOK_PRICES = {
  revision: 25000, // Fijado por el negocio el 22/12/2026. La revisión de placa va aparte.
  maintenance: { from: 60000, to: 150000 },
  software: { from: 49000, to: 160000 },
  boardFrom: 120000,
};

// Pisos cobrados en tablets de Team Celular (Fixbee, dic 2025 a nov 2026). Muy pocos casos: 4 de pin de carga y 2 de pantalla, ambos en iPad. Revisar al actualizar.
export const TABLET_PRICES = {
  chargingPortFrom: 40000,
  screenFrom: 69000,
};

export const SERVICE_CONFIGS: Record<string, ServiceLandingConfig> = {
  "reparacion-tablets-caba": {
    slug: "reparacion-tablets-caba",
    h1: "Reparación de tablets e iPad en CABA",
    metaTitle: "Reparación de Tablets e iPad en CABA | Team Celular",
    metaDescription: `Reparación de tablets e iPad en Recoleta y Belgrano, CABA. Pin de carga desde ${formatArsPrice(TABLET_PRICES.chargingPortFrom)} y pantalla desde ${formatArsPrice(TABLET_PRICES.screenFrom)}. Revisión y presupuesto antes de reparar.`,
    socialTitle: "Reparación de Tablets e iPad en CABA | Team Celular",
    socialDescription:
      "Team Celular, en Recoleta y Belgrano. Reparamos tablets e iPad: vidrio, pantalla, batería y pin de carga, con presupuesto antes de reparar.",
    keywords: [
      "reparacion de tablets",
      "reparacion de tablets CABA",
      "arreglo de tablet",
      "reparacion de ipad",
      "servicio tecnico tablet samsung",
      "cambio de vidrio tablet",
      "tablet no carga",
    ],
    intro: `Sí, reparamos tablets e iPad en CABA: las recibimos sin turno en Recoleta (Paraguay 2451) y Belgrano (Amenábar 2032). Revisamos vidrio o pantalla rota, batería que dura poco, pin de carga flojo y tablets que no encienden. La revisión cuesta ${BUSINESS_PROFILE.reviewCost} y te pasamos el presupuesto antes de reparar.`,
    budgetCtaLabel: "Consultar por mi tablet",
    quoteHint: "Mandanos marca, modelo y qué le pasa: si se rompió el vidrio, si no carga o si no prende. El modelo figura en la tapa trasera o en Ajustes.",
    priceNote: "Los valores \"desde\" salen de trabajos cobrados en 2026 y son pocos casos. El precio de tu tablet depende del modelo y del repuesto, y lo confirmás por escrito antes de que reparemos.",
    prices: [
      { label: "Revisión técnica", value: BUSINESS_PROFILE.reviewCost },
      { label: "Cambio de pin de carga", value: `desde ${formatArsPrice(TABLET_PRICES.chargingPortFrom)}` },
      { label: "Cambio de pantalla o módulo", value: `desde ${formatArsPrice(TABLET_PRICES.screenFrom)}` },
      { label: "Revisión de placa", value: PLACA_REVISION },
    ],
    priceFrom: TABLET_PRICES.chargingPortFrom,
    asideNotes: [
      "Te informamos la cobertura en el presupuesto antes de reparar.",
      "El plazo depende de la falla y del repuesto. Te lo confirmamos junto con el presupuesto.",
    ],
    workflow: [
      { title: "La revisamos", desc: "La abrimos en el laboratorio y medimos pantalla, táctil, batería, carga y placa para encontrar la causa." },
      { title: "Te pasamos el presupuesto", desc: "Precio, plazo y repuesto por escrito. Si no te conviene reparar, te lo decimos y pagás solo la revisión." },
      { title: "La reparamos", desc: "Si aparece otro daño al abrirla, te avisamos antes de seguir. Tus fotos y archivos no se tocan sin tu autorización." },
      { title: "La probás y te la llevás", desc: "Probás táctil, carga, cámaras y sonido en el mostrador, y te llevás el comprobante del trabajo." },
    ],
    whatsappText: "Hola! Quiero un presupuesto para reparar mi tablet. Marca, modelo y falla:",
    breadcrumbLabel: "Reparación de tablets e iPad (CABA)",
    serviceName: "Reparación de tablets e iPad en CABA",
    serviceType: "Reparación de tablets e iPad",
    serviceDescription:
      "Revisión y reparación de tablets Android e iPad en Recoleta y Belgrano, CABA: vidrio táctil, pantalla, batería, conector de carga y placa.",
    closingDescription: "Mandanos marca, modelo y falla de tu tablet por WhatsApp y te decimos si hace falta revisarla.",
    highlights: [
      {
        title: "En muchos iPad se cambia solo el vidrio",
        desc: "En el iPad de 10,2 pulgadas y otros modelos de entrada, el vidrio táctil y la pantalla son dos piezas: si la imagen se ve bien y solo está rajado el vidrio, se cambia el vidrio. En iPad Air, iPad Pro y los iPad mini recientes vienen pegados de fábrica y se cambia el conjunto.",
      },
      {
        title: "Abrir una tablet lleva más cuidado que un celular",
        desc: "La pantalla va pegada al marco y hay que despegarla con calor para llegar a la batería o al pin de carga. Por eso el plazo no es el de un celular: te lo confirmamos con el presupuesto.",
      },
      {
        title: "Tus datos quedan como están",
        desc: "Para cambiar vidrio, batería o pin de carga no hace falta borrar la tablet. Si la falla obliga a restaurar el sistema, te avisamos antes para que decidas.",
      },
    ],
    conditions: [
      {
        title: "Traé el modelo exacto",
        desc: "Dos tablets que se ven iguales pueden usar repuestos distintos. El modelo figura en la tapa trasera o en Ajustes, dentro de la información del dispositivo.",
      },
      {
        title: "iPad con Touch ID",
        desc: "El botón de inicio original está vinculado a la placa. Si el botón se dañó, uno nuevo funciona como botón pero no recupera la huella.",
      },
      {
        title: "Si la falla es de placa",
        desc: `La revisión de placa cuesta de ${PLACA_REVISION}, se cobra aunque no se repare y se descuenta si se repara. El informe está en hasta 72 horas hábiles.`,
      },
    ],
    brandsText:
      "Revisamos iPad de Apple y tablets Android de Samsung (Galaxy Tab), Lenovo y Xiaomi, entre otras. No somos service oficial de ninguna marca.",
    faqs: [
      {
        q: "¿Cuánto sale arreglar una tablet?",
        a: `Depende del modelo y de la pieza. En 2026 cobramos cambios de pin de carga desde ${formatArsPrice(TABLET_PRICES.chargingPortFrom)} y cambios de pantalla desde ${formatArsPrice(TABLET_PRICES.screenFrom)}. La revisión cuesta ${BUSINESS_PROFILE.reviewCost}; con el equipo abierto te pasamos el precio por escrito y decidís si seguimos. ${INSTALLMENTS_MESSAGE}`,
      },
      {
        q: "¿Reparan iPad?",
        a: "Sí. Revisamos iPad, iPad Air, iPad mini y iPad Pro: vidrio, pantalla, batería y conector de carga. No somos service oficial de Apple.",
      },
      {
        q: "¿Se puede cambiar solo el vidrio de la tablet?",
        a: "En los modelos donde el vidrio táctil y la pantalla son piezas separadas, sí, siempre que la imagen esté sana. Si vienen pegados de fábrica se cambia el conjunto. Lo confirmamos con el modelo exacto.",
      },
      {
        q: "¿Pierdo mis fotos y archivos?",
        a: "No para un cambio de vidrio, batería o pin de carga. Si hay que restaurar el sistema, te avisamos antes. Si podés, hacé una copia de seguridad antes de traerla.",
      },
      {
        q: "¿Cuánto tarda la reparación de una tablet?",
        a: "Depende de la falla y de si el repuesto está en stock. Te confirmamos el plazo junto con el presupuesto, antes de empezar.",
      },
      {
        q: "¿Dónde dejo la tablet?",
        a: "En Recoleta (Paraguay 2451) o en Belgrano (Amenábar 2032), de lunes a viernes de 10:30 a 18:00, sin turno.",
      },
    ],
  },
  "reparacion-notebook-caba": {
    slug: "reparacion-notebook-caba",
    h1: "Reparación de notebooks en CABA",
    metaTitle: "Reparación de Notebooks y MacBook en CABA | Team Celular",
    metaDescription: `Reparación de notebooks y MacBook en Recoleta y Belgrano, CABA. Revisión ${formatArsPrice(NOTEBOOK_PRICES.revision)} y presupuesto antes de reparar. HP, Lenovo, Dell, Asus y Acer.`,
    socialTitle: "Reparación de Notebooks en CABA | Team Celular",
    socialDescription:
      "Team Celular, Recoleta y Belgrano. Reparamos notebooks, MacBook y PC: limpieza, Windows, SSD, bisagras y placa.",
    keywords: [
      "reparacion notebook",
      "reparacion de notebook CABA",
      "arreglo de notebook",
      "reparacion macbook",
      "servicio tecnico notebook Recoleta",
      "notebook no prende",
      "notebook se calienta",
    ],
    intro: `Sí, reparamos notebooks y MacBook en CABA: HP, Lenovo, Dell, Asus, Acer y Apple. Podés dejarla en Recoleta o en Belgrano. La revisión cuesta ${formatArsPrice(NOTEBOOK_PRICES.revision)}, se descuenta si reparás, y te pasamos el presupuesto antes de tocar nada. Los arreglos más pedidos son limpieza con cambio de pasta térmica, reinstalación de Windows con respaldo de archivos, cambio a disco SSD, bisagras y reparación de placa.`,
    budgetCtaLabel: "Consultar por mi notebook",
    quoteHint: "Mandanos marca, modelo y qué hace: si no prende, si se calienta, si está lenta o si se rompió la bisagra.",
    priceNote: "Rangos de trabajos cobrados en 2026. El precio final depende del modelo y de lo que encontremos en la revisión, y lo confirmás antes de que reparemos.",
    prices: [
      { label: "Revisión y presupuesto", value: formatArsPrice(NOTEBOOK_PRICES.revision) },
      { label: "Limpieza y pasta térmica", value: `${formatArsPrice(NOTEBOOK_PRICES.maintenance.from)} a ${formatArsPrice(NOTEBOOK_PRICES.maintenance.to)}` },
      { label: "Windows con respaldo", value: `${formatArsPrice(NOTEBOOK_PRICES.software.from)} a ${formatArsPrice(NOTEBOOK_PRICES.software.to)}` },
      { label: "Reparación de placa", value: `desde ${formatArsPrice(NOTEBOOK_PRICES.boardFrom)}` },
    ],
    asideNotes: [
      "Te informamos la cobertura en el presupuesto antes de reparar.",
      "El plazo depende de la falla y del repuesto. Te lo confirmamos junto con el presupuesto.",
    ],
    workflow: [
      { title: "La revisamos", desc: "La abrimos en el laboratorio, medimos temperatura, disco, batería y placa, y buscamos la causa de la falla." },
      { title: "Te pasamos el presupuesto", desc: "Precio, plazo y repuesto por escrito. Si no te conviene reparar, te lo decimos y pagás solo la revisión." },
      { title: "La reparamos", desc: "Si aparece otro daño al abrirla, te avisamos antes de seguir. Tus archivos no se tocan sin tu autorización." },
      { title: "La probás y te la llevás", desc: "La encendemos con vos, probás teclado, pantalla y carga, y te llevás el comprobante del trabajo." },
    ],
    whatsappText: "Hola! Quiero un presupuesto para reparar mi notebook. Marca, modelo y falla:",
    breadcrumbLabel: "Reparación de notebooks (CABA)",
    serviceName: "Reparación de notebooks en CABA",
    serviceType: "Reparación de notebooks, MacBook y PC",
    serviceDescription:
      "Revisión y reparación de notebooks, MacBook y PC de escritorio en CABA: limpieza y pasta térmica, software, discos SSD, bisagras y placa.",
    closingDescription: "Mandanos marca, modelo y falla de tu notebook por WhatsApp y te decimos si hace falta revisarla.",
    highlights: [
      {
        title: "Primero buscamos la causa",
        desc: "Una notebook lenta puede ser el disco, la temperatura o Windows. Lo medimos antes de proponerte un arreglo, así no pagás por cambiar piezas a ver si era eso.",
      },
      {
        title: "Tus archivos, primero",
        desc: "Antes de reinstalar Windows o cambiar el disco hacemos el respaldo de tus documentos y fotos, si nos lo pedís y el disco lo permite.",
      },
      {
        title: "Microsoldadura en placa",
        desc: "Reparamos placas con el mismo instrumental que usamos en celulares: microscopio, estación de soldadura y fuente de laboratorio. No siempre hace falta cambiar la placa entera.",
      },
    ],
    brandsText:
      "Reparamos notebooks o laptops HP, Lenovo, Dell, Asus, Acer, Samsung y Sony, MacBook de Apple y PC de escritorio. No somos service oficial de ninguna marca.",
    faqs: [
      {
        q: "¿Cuánto sale reparar una notebook?",
        a: `La revisión cuesta ${formatArsPrice(NOTEBOOK_PRICES.revision)} y se descuenta si reparás; si hace falta revisar la placa, cuesta de ${PLACA_REVISION}. Una limpieza con pasta térmica va de ${formatArsPrice(NOTEBOOK_PRICES.maintenance.from)} a ${formatArsPrice(NOTEBOOK_PRICES.maintenance.to)} y una reparación de placa arranca en ${formatArsPrice(NOTEBOOK_PRICES.boardFrom)}. El precio exacto te lo pasamos después de revisarla.`,
      },
      {
        q: "¿Reparan MacBook?",
        a: "Sí. Revisamos MacBook Air y MacBook Pro: limpieza, batería, teclado, software y placa. No somos service oficial de Apple.",
      },
      {
        q: "¿Pierdo mis archivos si reparan la notebook?",
        a: "No los tocamos sin tu autorización. Si hay que reinstalar Windows o cambiar el disco, primero te ofrecemos el respaldo. Si el disco está dañado, te decimos qué se puede recuperar antes de seguir.",
      },
      {
        q: "Mi notebook está lenta, ¿conviene pasarla a SSD?",
        a: "Si todavía tiene disco rígido mecánico, el cambio a SSD es el arreglo que más se nota: arranca y abre programas varias veces más rápido. Lo hacemos con el traspaso de Windows y de tus archivos.",
      },
      {
        q: "¿Reparan PC de escritorio?",
        a: "Sí. Revisamos PC de escritorio: limpieza, fuente, disco, memoria y armado. Traela al local de Recoleta.",
      },
      {
        q: "¿Dónde dejo la notebook?",
        a: "En Paraguay 2451, Recoleta, o en Amenábar 2032, Belgrano. Atendemos de lunes a viernes de 10:30 a 18:00, sin turno.",
      },
    ],
  },
  "cambio-bateria-caba": {
    slug: "cambio-bateria-caba",
    h1: "Cambio de batería en CABA",
    metaTitle:
      `Cambio de Batería de Celular en CABA desde ${formatArsPrice(BATTERY_PRICE_FLOOR)}`,
    metaDescription:
      `Cambio de batería en CABA desde ${formatArsPrice(BATTERY_PRICE_FLOOR)} (Samsung A, Moto G y Redmi) y desde ${formatArsPrice(IPHONE_BATTERY_FROM)} en iPhone. En 1 a 2 horas con seña. Recoleta y Belgrano.`,
    socialTitle: "Cambio de Batería en CABA | Team Celular",
    socialDescription:
      "Team Celular, Paraguay 2451 Recoleta. Cambio de batería en CABA con diagnóstico previo.",
    keywords: [
      "cambio de bateria CABA",
      "reemplazo bateria Capital Federal",
      "cambio bateria iPhone CABA",
      "cambio bateria Samsung CABA",
      "bateria celular se descarga rapido",
    ],
    intro:
      `Cambiar la batería del celular sale desde ${formatArsPrice(BATTERY_PRICE_FLOOR)} en Samsung, Motorola y Xiaomi, y desde ${formatArsPrice(IPHONE_BATTERY_FROM)} en iPhone. Tarda 1 a 2 horas si la reservás con una seña y hay repuesto en stock. Antes medimos el consumo: a veces la carga se la come una app o la placa.`,
    prices: [
      { label: "iPhone 13", value: IPHONE_13_BATTERY },
      { label: "Samsung Galaxy A", value: `desde ${formatArsPrice(BRAND_REPAIR_PRICES.samsung[2].from)}` },
      { label: "Motorola Moto G", value: `desde ${formatArsPrice(BRAND_REPAIR_PRICES.motorola[3].from)}` },
      { label: "Xiaomi Redmi y Poco", value: `desde ${formatArsPrice(BRAND_REPAIR_PRICES.xiaomi[2].from)}` },
    ],
    priceFrom: BATTERY_PRICE_FLOOR,
    whatsappText:
      "Hola! Quiero un presupuesto para cambio de batería en CABA. Marca y modelo:",
    breadcrumbLabel: "Cambio de batería (CABA)",
    serviceName: "Cambio de batería en CABA",
    serviceType: "Cambio de batería / reemplazo de batería",
    serviceDescription:
      "Cambio de batería para celulares en CABA.",
    highlights: [
      {
        title: "Diagnóstico primero",
        desc: "Si el celular se descarga rápido, primero medimos qué consume. No te vendemos una batería para probar a ver si era eso.",
      },
      {
        title: "Te decimos qué batería lleva",
        desc: "Según el modelo puede haber original o compatible. Te explicamos la diferencia de precio y de duración antes de elegir. En iPhone no aparece el aviso de pieza desconocida.",
      },
      {
        title: "Cobertura del cambio de batería",
        desc: BATTERY_WARRANTY_MESSAGE,
      },
    ],
    brandsText:
      "Trabajamos iPhone, Samsung, Motorola, Xiaomi, Huawei, OnePlus, Google Pixel y más.",
    faqs: [
      {
        q: "¿Cuánto tarda el cambio de batería?",
        a: `1 a 2 horas si reservás con una seña y el repuesto está en stock. Si no, unas 4 horas, siempre que lo traigas antes de las 13. Te confirmamos el plazo antes de abrir el equipo. ${deliveryTimesText("battery")}`,
      },
      {
        q: "¿Cuánto sale cambiar la batería del celular?",
        a: `Depende del modelo. En Motorola Moto E y G va de ${formatArsPrice(BRAND_REPAIR_PRICES.motorola[3].from)} a ${formatArsPrice(BRAND_REPAIR_PRICES.motorola[3].to)}, en Xiaomi Redmi, Note y Poco de ${formatArsPrice(BRAND_REPAIR_PRICES.xiaomi[2].from)} a ${formatArsPrice(BRAND_REPAIR_PRICES.xiaomi[2].to)} y en iPhone de ${formatArsPrice(IPHONE_BATTERY_FROM)} a ${formatArsPrice(IPHONE_BATTERY_TO)}.`,
      },
      {
        q: "¿Cuánto cuesta cambiar la batería de un Samsung?",
        a: `En Galaxy A y M va de ${formatArsPrice(BRAND_REPAIR_PRICES.samsung[2].from)} a ${formatArsPrice(BRAND_REPAIR_PRICES.samsung[2].to)}. En Galaxy S y Ultra, de ${formatArsPrice(BRAND_REPAIR_PRICES.samsung[3].from)} a ${formatArsPrice(BRAND_REPAIR_PRICES.samsung[3].to)}. Mandanos el modelo exacto y te confirmamos el precio.`,
      },
      {
        q: "¿Cuánto sale cambiar la batería de un iPhone?",
        a: `Depende del modelo: ${["11", "13", "14-pro", "16"].map((slug) => IPHONE_MODELS.find((m) => m.slug === slug)).filter((m) => m?.battery).map((m) => `${m!.name} ${batteryPrefix(m!)}${formatArsPrice(m!.battery!)}`).join(", ")}. La página de cambio de batería de iPhone tiene el precio de cada modelo, del iPhone 11 al 16 Pro Max. ${IPHONE_PAYMENT_MESSAGE}`,
      },
      {
        q: "¿Trabajan con todas las marcas?",
        a: "Sí. Si tu celular es viejo o poco común, antes de que vengas te confirmamos si conseguimos la batería.",
      },
      {
        q: "¿Qué garantía tiene el cambio de batería?",
        a: BATTERY_WARRANTY_MESSAGE,
      },
      {
        q: "¿Si se descarga rápido pero carga bien, igual conviene cambiarla?",
        a: "En muchos casos sí, pero primero validamos si la causa es batería degradada, software o un consumo anormal desde placa.",
      },
    ],
  },
  "cambio-bateria-iphone-caba": {
    slug: "cambio-bateria-iphone-caba",
    h1: "Cambio de batería de iPhone en CABA",
    metaTitle: "Cambio de Batería iPhone en CABA | Precio por Modelo",
    metaDescription:
      `Cambio de batería de iPhone desde ${formatArsPrice(IPHONE_BATTERY_FROM)}: precio por modelo, del 11 al 16 Pro Max. En 1 a 2 horas con seña y 90 días de garantía. Recoleta y Belgrano.`,
    socialTitle: "Cambio de Batería de iPhone en CABA | Team Celular",
    socialDescription:
      "Precio de la batería de cada iPhone, del 11 al 16 Pro Max. Recoleta y Belgrano, sin turno.",
    keywords: [
      "cambio de bateria iphone",
      "cambio de bateria iphone precio",
      "cuanto sale cambiar la bateria de un iphone",
      "bateria iphone CABA",
    ],
    intro:
      `Cambiamos la batería de tu iPhone desde ${formatArsPrice(IPHONE_BATTERY_FROM)}, en 1 a 2 horas si la reservás con una seña y hay repuesto en stock, con 90 días de garantía escrita. Somos un servicio técnico independiente de Apple.`,
    priceFrom: IPHONE_BATTERY_FROM,
    whatsappText: "Hola! Quiero cambiar la batería de mi iPhone. Modelo:",
    breadcrumbLabel: "Cambio de batería de iPhone (CABA)",
    serviceName: "Cambio de batería de iPhone en CABA",
    serviceType: "Cambio de batería de iPhone",
    serviceDescription:
      "Cambio de batería de iPhone en Recoleta y Belgrano, con precio por modelo y 90 días de garantía escrita.",
    highlights: [
      {
        title: "Primero medimos el consumo",
        desc: "Si el que se come la carga es una app o la placa, cambiar la batería no lo arregla. Te lo decimos antes de cobrarte el repuesto.",
      },
      {
        title: "Sin aviso de pieza desconocida",
        desc: "Ese aviso no aparece con las baterías que colocamos. Antes de cambiarla te decimos qué repuesto hay para tu modelo y si es original o compatible.",
      },
      {
        title: "90 días de garantía escrita",
        desc: IPHONE_PARTS_WARRANTY_MESSAGE,
      },
    ],
    brandsText:
      "Los precios de esta página son de iPhone. También cambiamos baterías de Samsung, Motorola, Xiaomi, Google Pixel y otras marcas.",
    closingDescription: "Mandanos el modelo y la capacidad máxima que marca, y te confirmamos precio y stock.",
    faqs: [
      {
        q: "¿Cuánto sale cambiar la batería de un iPhone?",
        a: `Va de ${formatArsPrice(IPHONE_BATTERY_FROM)} a ${formatArsPrice(IPHONE_BATTERY_TO)}, según el modelo. Por ejemplo: ${["11", "12", "13", "14", "15", "16"].map((slug) => IPHONE_MODELS.find((m) => m.slug === slug)!).map((m) => `${m.name}, ${batteryPrefix(m)}${formatArsPrice(m.battery!)}`).join("; ")}. Hay dos opciones, económica y Ampsentrix, con su precio en la lista.`,
      },
      {
        q: "¿Cuánto tarda el cambio de batería de un iPhone?",
        a: `De 1 a 2 horas si la reservás con una seña y hay repuesto en stock. Si no, unas 4 horas, siempre que lo traigas antes de las 13. Entregamos 19 de los 35 cambios de batería de iPhone el mismo día ${WORKSHOP_PERIOD}. Consultanos antes de venir y te confirmamos el plazo.`,
      },
      {
        q: "¿Qué pasa si el iPhone dice que la batería es una pieza desconocida?",
        a: `Significa que no la reconoce como batería original de Apple. El equipo sigue funcionando, pero Apple aclara que la condición de la batería puede no ser precisa o no aparecer, y que puede bajar el valor de canje. ${IPHONE_NO_WARNING_MESSAGE}`,
      },
      {
        q: "¿Se borran mis datos al cambiar la batería?",
        a: "El cambio de batería no requiere borrar el equipo. Igual te recomendamos hacer una copia de seguridad antes de dejar cualquier celular en reparación.",
      },
      {
        q: "¿Son servicio técnico oficial de Apple?",
        a: "No. Somos un servicio técnico independiente. En cada presupuesto aclaramos si el repuesto es original o compatible.",
      },
      {
        q: "¿Cómo puedo pagar?",
        a: IPHONE_PAYMENT_MESSAGE,
      },
    ],
  },
  "cambio-pantalla-caba": {
    slug: "cambio-pantalla-caba",
    h1: "Cambio y arreglo de pantalla o módulo de celular en CABA",
    metaTitle:
      "Cambio de Módulo y Pantalla de Celular en CABA | Precios",
    metaDescription:
      `Arreglar la pantalla sale desde ${formatArsPrice(BRAND_REPAIR_PRICES.samsung[0].from)} en Galaxy A y ${IPHONE_13_SCREEN} en iPhone 13. En CABA, 2-4 h con módulo en stock, según diagnóstico.`,
    socialTitle: "Cambio de Pantalla en CABA | Team Celular",
    socialDescription:
      "Team Celular, Paraguay 2451 Recoleta. Cambio de pantalla en CABA con test completo.",
    keywords: [
      "cambio de pantalla CABA",
      "cambio de modulo samsung",
      "cambio de modulo samsung a04",
      "modulo display CABA",
      "pantalla iPhone rota CABA",
      "pantalla Samsung rota CABA",
      "touch no responde celular",
    ],
    intro:
      "Vidrio roto, líneas o touch que no responde. Revisamos tu celular y te explicamos qué módulo hay para tu modelo, cuánto sale y cuándo podés retirarlo.",
    prices: [
      { label: "iPhone 13", value: IPHONE_13_SCREEN },
      { label: "Samsung Galaxy A", value: `desde ${formatArsPrice(BRAND_REPAIR_PRICES.samsung[0].from)}` },
      { label: "Motorola Moto G", value: `desde ${formatArsPrice(BRAND_REPAIR_PRICES.motorola[0].from)}` },
    ],
    priceFrom: Math.min(BRAND_REPAIR_PRICES.samsung[0].from, BRAND_REPAIR_PRICES.motorola[0].from, BRAND_REPAIR_PRICES.xiaomi[0].from),
    whatsappText:
      "Hola! Quiero un presupuesto para cambio de pantalla en CABA. Marca y modelo:",
    breadcrumbLabel: "Cambio de pantalla (CABA)",
    serviceName: "Cambio de pantalla en CABA",
    serviceType: "Cambio de pantalla / módulo display",
    serviceDescription:
      "Servicio de reemplazo de pantalla para celulares en CABA siempre con módulo completo.",
    highlights: [
      {
        title: "Test funcional completo",
        desc: "Antes de devolvértelo probamos brillo, touch en toda la pantalla, cámara frontal, sensor de proximidad y carga. Lo revisás vos también antes de irte.",
      },
      {
        title: "Siempre módulo completo",
        desc: "Cambiamos el módulo entero (vidrio, táctil y display). Separar solo el vidrio tiene riesgo y cuesta casi lo mismo. Te explicamos las calidades de módulo disponibles antes de elegir. En iPhone no aparece el aviso de pieza desconocida.",
      },
      {
        title: "Costo claro antes de abrir",
        desc: "Te pasamos precio y tiempo antes de abrirlo. Si al abrir aparece otro daño, te avisamos y decidís vos.",
      },
    ],
    brandsText:
      "Trabajamos iPhone (OLED y LCD), Samsung (AMOLED), Motorola, Xiaomi y otras marcas Android.",
    faqs: [
      {
        q: "¿Cuánto sale arreglar la pantalla o el módulo del celular?",
        a: `Depende del modelo: desde ${formatArsPrice(BRAND_REPAIR_PRICES.samsung[0].from)} en Samsung Galaxy A, desde ${formatArsPrice(BRAND_REPAIR_PRICES.motorola[0].from)} en Motorola Moto G y ${IPHONE_13_SCREEN} en iPhone 13, en efectivo. El arreglo es siempre un cambio de módulo completo. Te pasamos el precio de tu modelo antes de abrirlo.`,
      },
      {
        q: "¿Cambian solo el vidrio o el módulo completo?",
        a: "Siempre cambiamos el módulo completo. Separar solo el vidrio tiene riesgo de dañar el display o el táctil, y muchas veces cuesta casi lo mismo que el módulo entero, así que no lo hacemos.",
      },
      {
        q: "¿Se pierde Face ID o huella al cambiar pantalla?",
        a: "Depende del modelo, del repuesto y del estado previo de los sensores. Los probamos antes y después y te explicamos qué funciones se pueden conservar antes de que apruebes el trabajo.",
      },
      {
        q: "¿Cuánto demora el cambio de pantalla?",
        a: `${SCREEN_BATTERY_TIMING_MESSAGE} ${deliveryTimesText("screen")}`,
      },
      {
        q: "¿La pantalla nueva tiene garantía?",
        a: SCREEN_WARRANTY_MESSAGE,
      },
    ],
  },
  "cambio-pin-carga-caba": {
    slug: "cambio-pin-carga-caba",
    h1: "Cambio de pin de carga en CABA",
    metaTitle:
      "Cambio de Pin de Carga en CABA desde $35.000",
    metaDescription:
      "¿El celular no carga o hace falso contacto? Cambio de pin de carga de $35.000 a $150.000 según el equipo, en Paraguay 2451, Recoleta. Garantía 90 días.",
    socialTitle: "Cambio de Pin de Carga en CABA | Team Celular",
    socialDescription:
      "Team Celular, Paraguay 2451 Recoleta. Diagnóstico del puerto de carga en CABA. El cambio de pin tiene garantía escrita de 90 días.",
    keywords: [
      "cambio pin de carga CABA",
      "celular no carga CABA",
      "puerto de carga iPhone",
      "falso contacto carga Samsung",
      "ficha de carga celular",
    ],
    intro:
      "Si tu celular no carga, traelo sin turno a Paraguay 2451 (Recoleta, zona de Barrio Norte) o a Amenábar 2032 (Belgrano). A veces alcanza con una limpieza técnica. Si hay que cambiar el pin, tiene garantía escrita de 90 días.",
    budgetCtaLabel: "Consultar precio para mi modelo",
    quoteHint: "Mandanos marca, modelo y qué pasa al cargar: si no reconoce el cable, hace falso contacto o carga lento. Si requiere revisión física, te lo indicamos.",
    priceNote: `El valor depende del dispositivo. ${IPHONE_PAYMENT_MESSAGE} Te confirmamos el costo de revisión antes de abrir el equipo y el presupuesto de reparación antes de avanzar. Si alcanza con una limpieza, te lo informamos antes de indicar un cambio.`,
    asideNotes: [
      CHARGING_PORT_WARRANTY_MESSAGE,
      "Si el repuesto está disponible, la reparación de carga suele resolverse en el día. Te confirmamos el plazo al cotizar, según el diagnóstico y la disponibilidad del repuesto.",
    ],
    workflow: [
      { title: "Lo revisamos", desc: "Lo probamos con vos adelante y buscamos de dónde viene la falla." },
      { title: "Te pasamos el precio", desc: "Precio, plazo y tipo de repuesto antes de tocar nada. Si no te cierra, te lo llevás y pagás solo la revisión." },
      { title: "Lo reparamos", desc: "Si el repuesto está disponible, la reparación de carga suele resolverse en el día. Te confirmamos el plazo al cotizar, según el diagnóstico y la disponibilidad del repuesto." },
      { title: "Lo probás y te lo llevás", desc: "Lo revisás con nosotros antes de irte y te llevás la garantía de 90 días por escrito. Cualquier cosa, nos escribís al mismo WhatsApp." },
    ],
    prices: [
      { label: "Pin de carga en Android", value: `${formatArsPrice(CHARGING_PORT_PRICE.from)} a ${formatArsPrice(CHARGING_PORT_PRICE.to)}` },
      { label: "Flex de carga en iPhone 11 a 17", value: `${formatArsPrice(IPHONE_CHARGING_FLEX_PRICE.from)} a ${formatArsPrice(IPHONE_CHARGING_FLEX_PRICE.to)}` },
      { label: "Diagnóstico", value: "$ 25.000" },
    ],
    priceFrom: CHARGING_PORT_PRICE.from,
    whatsappText:
      "Hola! Quiero un presupuesto para cambio de pin de carga en CABA. Marca y modelo:",
    breadcrumbLabel: "Cambio de pin de carga (CABA)",
    serviceName: "Cambio de pin de carga en CABA",
    serviceType: "Reparación de pin / ficha de carga",
    serviceDescription:
      "Cambio de pin de carga para celulares de cualquier marca en CABA, con garantía escrita de 90 días.",
    highlights: [
      {
        title: "Primero lo miramos con microscopio",
        desc: "Muchas veces es pelusa compactada al fondo del puerto y se resuelve con una limpieza. Si el pin está gastado o doblado, ahí sí se cambia.",
      },
      {
        title: "Pin o flex, según el modelo",
        desc: "En algunos equipos el pin va soldado a la placa y en otros viene en un flex. Te decimos cuál es el tuyo y cuánto cambia el precio.",
      },
      {
        title: "Garantía escrita 90 días",
        desc: "Cubre el pin y la soldadura por 90 días. No cubre un pin que se vuelva a romper por un golpe con el cable puesto.",
      },
    ],
    brandsText:
      "Servicio para iPhone (Lightning y USB-C), Samsung, Motorola, Xiaomi y otras marcas.",
    faqs: [
      {
        q: "Mi celular no carga: ¿a dónde lo llevo en Recoleta o Barrio Norte?",
        a: "A Team Celular, en Paraguay 2451, a unas cuadras de Santa Fe y Pueyrredón. Atendemos sin turno, de lunes a viernes de 10:30 a 18:00. Si te queda mejor Belgrano, estamos en Amenábar 2032 con el mismo horario.",
      },
      {
        q: "¿Siempre hay que cambiar el pin cuando no carga?",
        a: "No. A veces el problema es suciedad en el puerto, un cable defectuoso o la batería. Primero hacemos diagnóstico para no hacer un gasto innecesario.",
      },
      {
        q: "¿Puedo limpiar el pin de carga en casa?",
        a: "No lo recomendamos. Con agujas, clips o cepillos es fácil doblar o romper los pines del conector, y una limpieza que se resolvía en minutos termina en un cambio de pin. Traelo y lo limpiamos con microscopio, sin forzar el puerto.",
      },
      {
        q: "¿Cuánto sale cambiar el pin de carga?",
        a: `De ${CHARGING_PORT_RANGE_TEXT}, según el modelo. ${IPHONE_PAYMENT_MESSAGE} El diagnóstico cuesta ARS 25.000, te lo informamos antes de abrir el equipo y se descuenta si reparás.`,
      },
      {
        q: "¿Cuánto sale cambiar el pin de carga de un Samsung?",
        a: `${SAMSUNG_CHARGING_PORT_PRICES.map((p) => `${p.name}: ${formatArsPrice(p.from)} a ${formatArsPrice(p.to)}`).join("; ")}. Si alcanza con una limpieza técnica, cuesta entre ${formatArsPrice(CHARGING_PORT_CLEANING_PRICE.from)} y ${formatArsPrice(CHARGING_PORT_CLEANING_PRICE.to)}.`,
      },
      {
        q: "¿Cuánto tarda reparar la carga?",
        a: `Si el repuesto está disponible, suele resolverse en el día: entregamos el mismo día ${CHARGING_PORT_SAME_DAY} ${WORKSHOP_PERIOD}. Te confirmamos el plazo al cotizar.`,
      },
      {
        q: "¿Conviene seguir forzando el cable?",
        a: "No. Puede agravar el daño en el conector e incluso llegar a la placa. Lo ideal es revisarlo cuanto antes.",
      },
      {
        q: "¿Dan garantía por esta reparación?",
        a: CHARGING_PORT_WARRANTY_MESSAGE,
      },
    ],
  },
  "reparacion-placa-caba": {
    slug: "reparacion-placa-caba",
    h1: "Reparación de placa en CABA",
    metaTitle: `Reparación de Placa de Celular en CABA | Revisión desde ${formatArsPrice(PLACA_REVISION_PRICE.from)}`,
    metaDescription: `¿No prende o quedó en corto? Revisamos la placa en hasta 72 h hábiles. Sale de ${PLACA_REVISION} y se descuenta si se repara. Recoleta y Belgrano.`,
    socialTitle: "Reparación de Placa en CABA | Team Celular",
    socialDescription: `Team Celular, Paraguay 2451 Recoleta. Revisión de placa de celular o notebook, de ${PLACA_REVISION}, con informe escrito en 72 horas hábiles.`,
    keywords: [
      "reparacion de placa celular CABA",
      "microsoldadura celulares",
      "reballing celular CABA",
      "celular no enciende reparacion",
      "reparacion placa notebook CABA",
    ],
    intro: `Si tu celular no prende, se reinicia solo o quedó en corto, revisamos la placa en hasta 72 horas hábiles. La revisión sale de ${PLACA_REVISION} y se descuenta si se repara. Si el arreglo es de placa, te pasamos precio y plazo por escrito antes de empezar: son trabajos que llevan semanas.`,
    budgetCtaLabel: "Consultar revisión de placa",
    offerRange: { name: "Revisión de placa", ...PLACA_REVISION_PRICE },
    quoteHint:
      "Contanos marca y modelo, qué falla y si el equipo ya tuvo una reparación. No envíes contraseñas.",
    prices: [
      { label: "Revisión de placa (celular o notebook)", value: PLACA_REVISION },
      { label: "Arreglo de placa", value: "precio por escrito" },
      { label: "Informe de la revisión", value: "hasta 72 h hábiles" },
    ],
    asideNotes: [
      `Revisión de placa ${PLACA_REVISION}: se descuenta si se repara.`,
      "Informe en hasta 72 horas hábiles. No tomamos placas con urgencia.",
    ],
    closingDescription: "Mandanos marca, modelo y qué hace el equipo por WhatsApp. Te decimos si corresponde la revisión de placa y cómo dejarlo.",
    whatsappText:
      "Hola! Mi celular no prende / se reinicia / está en corto y quiero la revisión de placa. Marca y modelo:",
    breadcrumbLabel: "Reparación de placa (CABA)",
    serviceName: "Reparación de placa en CABA",
    serviceType: "Revisión y reparación de placa",
    serviceDescription: `Revisión de placa de celulares y notebooks en CABA, de ${PLACA_REVISION}, con informe escrito en hasta 72 horas hábiles. Precio y plazo del arreglo por escrito antes de empezar.`,
    highlights: [
      {
        title: "Microsoldadura y reballing",
        desc: "La microsoldadura es cambiar o volver a soldar piezas chicas de la placa bajo microscopio, sin reemplazarla entera. El reballing es uno de esos trabajos y no arregla cualquier celular que no prende. La revisión define si corresponde ese trabajo, otra reparación o si no conviene avanzar.",
      },
      {
        title: "A veces no es la placa",
        desc: `Un celular que no prende también puede tener la batería, el pin de carga o un flex dañado. Si la revisión encuentra eso, puede salir en el día con repuesto en stock y la revisión se descuenta.`,
      },
      {
        title: "Te decimos si vale la pena",
        desc: "Hay placas que se arreglan y otras que cuestan más que el equipo. El informe dice qué tiene, cuánto sale y cuánto tarda, antes de tocar nada más.",
      },
    ],
    conditions: [
      {
        title: `La revisión sale de ${PLACA_REVISION}`,
        desc: "Cubre desarmar el equipo, medir la placa y el informe escrito. Se cobra aunque decidas no repararlo.",
      },
      {
        title: "Si lo reparás, se descuenta",
        desc: `Si aceptás el arreglo, lo que pagaste por la revisión se resta del total.`,
      },
      {
        title: "Informe en hasta 72 horas hábiles",
        desc: "Una placa no se revisa en el momento. No tomamos estos trabajos con urgencia ni con fecha de entrega fija.",
      },
      {
        title: "Un arreglo de placa lleva semanas",
        desc: "Antes de empezar te pasamos precio y plazo por escrito. Si no te sirve, retirás el equipo con el informe.",
      },
      {
        title: "No todas las placas tienen arreglo",
        desc: "Muchas no se recuperan, o el arreglo cuesta más que el equipo. Si es así, te lo decimos en el informe y no seguimos sin tu aprobación.",
      },
    ],
    workflow: [
      {
        title: "Lo dejás en la sucursal",
        desc: "En Recoleta o Belgrano. Te llevás la orden con lo que nos contaste y cómo llegó el equipo.",
      },
      {
        title: "Revisamos la placa",
        desc: "En hasta 72 horas hábiles medimos consumo y alimentación y buscamos el componente que falla.",
      },
      {
        title: "Te pasamos el informe",
        desc: "Qué tiene, si se puede arreglar, cuánto sale y cuánto tarda. Todo por escrito.",
      },
      {
        title: "Decidís vos",
        desc: `Si aceptás, la revisión se descuenta del total. Si no, pagás la revisión y retirás el equipo con el informe.`,
      },
    ],
    brandsText:
      "Revisamos placas de celulares iPhone, Samsung, Motorola, Xiaomi y otros Android, y de notebooks Lenovo, Dell, HP, Asus y MacBook.",
    faqs: [
      {
        q: "¿Cuánto cuesta arreglar la placa de un celular?",
        a: `Depende de qué esté dañado: te pasamos el precio por escrito después de la revisión. La revisión sale de ${PLACA_REVISION}, se cobra aunque decidas no repararlo y se descuenta del total si lo reparás.`,
      },
      {
        q: "¿Qué es el reballing y cuánto sale en un celular?",
        a: "Es sacar un chip de la placa, ponerle bolitas de estaño nuevas y volver a soldarlo. Lo hacemos cuando la revisión muestra que corresponde. El precio depende del equipo y te lo pasamos por escrito, junto con el plazo. No lo tomamos con urgencia.",
      },
      {
        q: "¿Cuánto tarda un arreglo de placa?",
        a: "La revisión, hasta 72 horas hábiles. El arreglo lleva semanas según el equipo y la falla: el plazo exacto te lo pasamos por escrito antes de que aceptes.",
      },
      {
        q: "¿La placa madre de un celular tiene arreglo?",
        a: "A veces sí. Si falla un componente o una soldadura, se puede reparar esa parte con microsoldadura. Muchas no se recuperan, o el arreglo cuesta más que el equipo. Si es así, te lo decimos en el informe.",
      },
      {
        q: "¿Se puede cambiar la placa de un celular?",
        a: "Depende del modelo, y tiene una contra: tus fotos, chats y apps están guardados en la memoria de la placa que se saca. Por eso primero revisamos si la tuya tiene arreglo.",
      },
      {
        q: "¿Y si al final no era la placa?",
        a: "Pasa seguido: batería, pin de carga o un flex. En ese caso puede salir en el día con repuesto en stock, y la revisión se descuenta del arreglo.",
      },
    ],
  },
  "cambio-flex-caba": {
    slug: "cambio-flex-caba",
    h1: "Cambio de flex en CABA",
    metaTitle:
      "Cambio de Flex en CABA | Carga y Botones | Team Celular",
    metaDescription:
      "¿No anda el botón de encendido, el volumen o la carga? Confirmamos la falla y cambiamos el flex de tu celular. Recoleta y Belgrano, CABA.",
    socialTitle: "Cambio de Flex en CABA | Team Celular",
    socialDescription:
      "Team Celular, Paraguay 2451 Recoleta. Reemplazo de flex en CABA con diagnóstico preciso.",
    keywords: [
      "cambio flex celular CABA",
      "flex de carga iPhone",
      "boton power no funciona",
      "volumen celular no funciona",
      "reparacion flex CABA",
    ],
    intro:
      "Si el botón de encendido no responde, el volumen se traba o la carga anda a medias, lo más probable es un flex cortado. Antes de cambiarlo, probamos que no sea el conector, la placa o un tema de software.",
    whatsappText:
      "Hola! Quiero un presupuesto para cambio de flex en CABA. Marca y modelo:",
    breadcrumbLabel: "Cambio de flex (CABA)",
    serviceName: "Cambio de flex en CABA",
    serviceType: "Reemplazo de flex de carga, botones y módulos internos",
    serviceDescription:
      "Servicio de reemplazo de flex internos en celulares para clientes de CABA con diagnóstico previo.",
    highlights: [
      {
        title: "Revisión por síntoma",
        desc: "Un botón que no anda puede ser el flex, el conector o la placa. Lo medimos antes de pasarte un precio.",
      },
      {
        title: "Repuesto correcto",
        desc: "Cada modelo tiene su flex de encendido, volumen o carga. Pedimos el que corresponde al código exacto de tu equipo.",
      },
      {
        title: "Entrega probada",
        desc: "Probamos todos los botones, la carga y la vibración con vos adelante antes de devolvértelo.",
      },
    ],
    brandsText:
      "Servicio disponible para iPhone, Samsung, Motorola, Xiaomi y otras líneas compatibles.",
    faqs: [
      {
        q: "¿Qué es un flex en un celular?",
        a: "Es un conector interno flexible que vincula componentes como botones, carga, cámaras o el módulo de pantalla con la placa principal.",
      },
      {
        q: "¿Siempre se cambia completo?",
        a: "Depende del daño. Se reemplaza la pieza necesaria según lo que muestre el diagnóstico técnico.",
      },
      {
        q: "¿Cuánto tarda el cambio de flex?",
        a: "Con repuesto en stock, suele resolverse en el día. Te confirmamos el plazo al cotizar.",
      },
      {
        q: "¿Tiene garantía?",
        a: IPHONE_AND_OTHERS_WARRANTY,
      },
    ],
  },
  "cambio-tapa-caba": {
    slug: "cambio-tapa-caba",
    h1: "Cambio de tapa trasera en CABA",
    metaTitle:
      "Cambio de Tapa Trasera en CABA | Terminación Prolija",
    metaDescription:
      "¿Vidrio trasero roto o tapa levantada? Cambiamos la tapa del celular con adhesivo nuevo. Si se levantó sola, revisamos la batería. Recoleta y Belgrano.",
    socialTitle: "Cambio de Tapa Trasera en CABA | Team Celular",
    socialDescription:
      "Team Celular, Paraguay 2451 Recoleta. Reemplazo de tapa trasera en CABA con terminación prolija.",
    keywords: [
      "cambio tapa trasera CABA",
      "vidrio trasero iPhone roto",
      "tapa trasera Samsung rota",
      "reparacion tapa celular",
      "cambio glass trasero",
    ],
    intro:
      "Cambiamos la tapa trasera rota o levantada de tu celular con adhesivo nuevo. Si la tapa se levantó sola, primero revisamos la batería: suele ser una batería hinchada empujando desde adentro.",
    whatsappText:
      "Hola! Quiero un presupuesto para cambio de tapa trasera en CABA. Marca y modelo:",
    breadcrumbLabel: "Cambio de tapa trasera (CABA)",
    serviceName: "Cambio de tapa trasera en CABA",
    serviceType: "Reemplazo de tapa trasera / glass posterior",
    serviceDescription:
      "Servicio de reemplazo de tapa trasera para celulares en CABA con terminación prolija.",
    highlights: [
      {
        title: "Adhesivo nuevo",
        desc: "Sacamos todo el pegamento viejo y ponemos adhesivo nuevo para que la tapa quede firme y sin luz en los bordes.",
      },
      {
        title: "Compatibilidad exacta",
        desc: "Pedimos la tapa por el código exacto del modelo, con el recorte de cámara y el color que corresponden.",
      },
      {
        title: "Presupuesto claro",
        desc: "Te pasamos precio y plazo antes de empezar, y lo que te dijimos es lo que pagás al retirarlo.",
      },
    ],
    brandsText:
      "Trabajamos iPhone, Samsung y otras marcas según disponibilidad de tapa compatible.",
    faqs: [
      {
        q: "¿Cambian solo la tapa o también el marco?",
        a: "Depende del daño y del modelo. Lo vemos al revisarlo y te pasamos el precio antes de empezar.",
      },
      {
        q: "¿Cuánto demora este arreglo?",
        a: "Normalmente en el día, sujeto a modelo y disponibilidad de stock.",
      },
      {
        q: "¿El teléfono queda como nuevo?",
        a: "Queda prolijo y con adhesivo nuevo. Los golpes que ya tenga el marco siguen ahí: te lo decimos antes de empezar.",
      },
      {
        q: "¿Dan garantía por el cambio de tapa?",
        a: IPHONE_AND_OTHERS_WARRANTY,
      },
    ],
  },
  "cambio-camara-caba": {
    slug: "cambio-camara-caba",
    h1: "Cambio de cámara en CABA",
    metaTitle:
      "Cambio de Cámara en CABA | Frontal y Trasera | Team Celular",
    metaDescription:
      "¿Cámara borrosa, en negro o con el lente roto? Cambiamos la cámara del celular o solo el vidrio del lente, según la falla. Recoleta y Belgrano, CABA.",
    socialTitle: "Cambio de Cámara en CABA | Team Celular",
    socialDescription:
      "Team Celular, Paraguay 2451 Recoleta. Reparación y reemplazo de cámara frontal y trasera en CABA.",
    keywords: [
      "cambio camara celular CABA",
      "camara celular borrosa",
      "camara frontal no funciona",
      "reparacion camara iPhone CABA",
      "reparacion camara Samsung CABA",
    ],
    intro:
      "Si la cámara saca fotos borrosas, no enfoca, vibra o queda en negro, la cambiamos. Antes revisamos si es el módulo, el flex o solo el vidrio del lente, para no cambiar piezas de más.",
    whatsappText:
      "Hola! Quiero un presupuesto para cambio de cámara en CABA. Marca y modelo:",
    breadcrumbLabel: "Cambio de cámara (CABA)",
    serviceName: "Cambio de cámara en CABA",
    serviceType: "Reemplazo de cámara frontal y trasera",
    serviceDescription:
      "Servicio de reparación y reemplazo de cámara frontal o trasera para celulares en CABA.",
    highlights: [
      {
        title: "Diagnóstico por síntoma",
        desc: "Una cámara en negro puede ser el módulo, el conector o la placa. Lo confirmamos antes de pasarte un precio.",
      },
      {
        title: "El módulo de tu modelo",
        desc: "Pedimos la cámara por el código exacto del equipo para que el enfoque y la estabilización funcionen como antes.",
      },
      {
        title: "Pruebas completas",
        desc: "Sacamos fotos y video con todas las cámaras, de cerca y de lejos, antes de devolvértelo.",
      },
    ],
    brandsText:
      "Trabajamos cámaras de iPhone, Samsung, Motorola, Xiaomi y otras marcas según disponibilidad.",
    faqs: [
      {
        q: "¿Se puede cambiar solo el lente de la cámara de un celular?",
        a: "Sí, cuando se rompió el vidrio que cubre el lente y la cámara sigue sacando bien. Si el golpe dañó el módulo, hay que cambiar la cámara. Lo confirmamos al revisarlo.",
      },
      {
        q: "¿Cuánto sale arreglar la cámara de un celular?",
        a: `Depende del modelo y de si se cambia el vidrio del lente o el módulo entero. La revisión cuesta ${BUSINESS_PROFILE.reviewCost} y te pasamos el precio antes de reparar.`,
      },
      {
        q: "¿La cámara borrosa siempre se cambia?",
        a: "No siempre. A veces hay suciedad interna o un problema de software. Primero hacemos diagnóstico para no hacer un gasto innecesario.",
      },
      {
        q: "¿Si no funciona la cámara frontal, puede ser el flex?",
        a: "Sí. En varios modelos la cámara frontal comparte flex con otros sensores y se revisa todo el conjunto antes de definir la reparación.",
      },
      {
        q: "¿Cuánto tarda el cambio de cámara?",
        a: "Con repuesto en stock, suele resolverse en el día. Te confirmamos el plazo al cotizar.",
      },
      {
        q: "¿Tiene garantía por escrito?",
        a: IPHONE_AND_OTHERS_WARRANTY,
      },
    ],
  },
  "reparacion-audio-celular-caba": {
    slug: "reparacion-audio-celular-caba",
    h1: "Reparación de audio de celular en CABA",
    metaTitle:
      "Audio de Celular en CABA: Micrófono, Parlante y Auricular",
    metaDescription:
      "¿No te escuchan o el parlante suena bajo? Arreglamos el micrófono, el parlante y el auricular de tu celular en Recoleta y Belgrano, CABA.",
    socialTitle: "Reparación de Audio de Celular en CABA | Team Celular",
    socialDescription:
      "Team Celular, Paraguay 2451 Recoleta. Micrófono, parlante y auricular de celular revisados bajo microscopio.",
    keywords: [
      "reparacion audio celular CABA",
      "microfono celular no funciona",
      "parlante celular no se escucha",
      "auricular iPhone sin sonido",
      "service audio celular recoleta",
    ],
    intro:
      "Si no te escuchan en las llamadas, el parlante del celular suena bajo o el audio sale con ruido, lo reparamos. Muchas veces es suciedad en la rejilla y se resuelve con una limpieza; otras, el flex o el módulo.",
    budgetCtaLabel: "Consultar por una falla de audio",
    quoteHint:
      "Decinos marca y modelo y si falla el micrófono, el auricular de llamadas o el altavoz. Contanos si pasa al llamar, escuchar audios o grabarlos.",
    asideNotes: [
      "Cobertura informada en el presupuesto.",
      "Con repuesto disponible, la reparación de audio suele resolverse dentro del día hábil. Confirmamos el plazo según el diagnóstico.",
    ],
    workflow: [
      {
        title: "Probamos qué falla",
        desc: "Revisamos la rejilla, el flex y el módulo antes de hablar de placa. Lo más simple se prueba primero.",
      },
      {
        title: "Confirmamos precio y plazo",
        desc: "Te explicamos qué encontramos, qué trabajo hace falta y si está disponible el repuesto. Con esa información decidís si avanzar.",
      },
      {
        title: "Reparamos el audio",
        desc: "Según el diagnóstico, puede hacer falta una limpieza técnica o cambiar el componente que falla. No te cobramos el módulo entero si no hace falta. Si encontramos otro daño, te avisamos antes de seguir.",
      },
      {
        title: "Probamos llamadas y audios",
        desc: "Hacemos una llamada, grabamos un audio y probamos el altavoz antes de devolvértelo. Revisás el resultado con nosotros y te llevás el comprobante del trabajo.",
      },
    ],
    whatsappText:
      "Hola! Quiero un presupuesto para reparación de audio de celular en CABA. Marca y modelo:",
    breadcrumbLabel: "Reparación de audio (CABA)",
    serviceName: "Reparación de audio de celular en CABA",
    serviceType: "Reparación de micrófono, parlante y auricular",
    serviceDescription:
      "Servicio técnico para resolver fallas de audio en celulares en CABA con diagnóstico preciso.",
    highlights: [
      {
        title: "No te escuchan al hablar",
        desc: "Contanos si pasa en llamadas, al grabar audios o en ambos casos. Esa diferencia ayuda a revisar el micrófono y el resto del circuito de audio, sin dar por roto un componente antes de probarlo.",
      },
      {
        title: "No escuchás a la otra persona",
        desc: "Si falla al acercarte el celular al oído, contanos si al activar el altavoz escuchás bien. El auricular de llamadas y el altavoz son partes distintas y se prueban por separado.",
      },
      {
        title: "El altavoz suena bajo o distorsiona",
        desc: "Contanos si ocurre con música, audios o llamadas en altavoz. Primero revisamos si hay suciedad en la rejilla y después evaluamos el módulo o el flex; no siempre hace falta reemplazarlos.",
      },
    ],
    brandsText:
      "Atendemos iPhone y Android, incluyendo Samsung, Motorola y Xiaomi, según falla y repuesto disponible.",
    faqs: [
      {
        q: "¿Cuánto sale arreglar el micrófono de un celular?",
        a: `Depende del modelo y de la causa: puede alcanzar con una limpieza o hacer falta cambiar el micrófono o el flex. La revisión cuesta ${BUSINESS_PROFILE.reviewCost} y te pasamos el precio antes de reparar.`,
      },
      {
        q: "¿Si no me escuchan en llamadas, siempre es el micrófono roto?",
        a: "No siempre. Puede ser una obstrucción por suciedad, humedad, un flex dañado o incluso un problema de software. Primero hacemos diagnóstico.",
      },
      {
        q: "¿El parlante distorsionado se puede reparar?",
        a: "Sí, en muchos casos se resuelve con limpieza técnica o reemplazo del módulo de audio.",
      },
      {
        q: "¿Cuánto tarda una reparación de audio?",
        a: "Con repuesto disponible, suele resolverse dentro del día hábil.",
      },
      {
        q: "¿Qué garantía tiene?",
        a: IPHONE_AND_OTHERS_WARRANTY,
      },
    ],
  },
  "recuperacion-celular-mojado-caba": {
    slug: "recuperacion-celular-mojado-caba",
    h1: "Celular mojado en CABA: diagnóstico y reparación",
    metaTitle:
      "Celular mojado en CABA: servicio técnico | Team Celular",
    metaDescription:
      `¿Se mojó tu celular? Apagalo y no lo cargues. Revisión: ${BUSINESS_PROFILE.reviewCost}, o de ${PLACA_REVISION} si es de placa. Recoleta y Belgrano.`,
    socialTitle: "Celular mojado en CABA: servicio técnico | Team Celular",
    socialDescription:
      "Revisión de celulares con daño por líquidos en Recoleta y Belgrano. Costo de revisión y alcance del trabajo informados antes de avanzar.",
    keywords: [
      "celular mojado en CABA",
      "reparación de celular mojado",
      "servicio técnico de celulares mojados",
      "daño por líquidos",
      "celular que no prende después de mojarse",
      "limpieza de placa",
      "recuperación de datos celular mojado",
    ],
    intro:
      `Un celular mojado puede tener arreglo: depende del daño que encontremos. Traelo apagado a Paraguay 2451 (Recoleta) o Amenábar 2032 (Belgrano). La revisión cuesta ${BUSINESS_PROFILE.reviewCost}; si hace falta revisar la placa, de ${PLACA_REVISION}. En los dos casos se descuenta si reparás. Después te decimos si alcanza con limpieza, si hay que reparar o si conviene priorizar los datos.`,
    asideNotes: [
      "Garantía escrita con alcance según el estado inicial y el trabajo realizado; se informa antes de avanzar.",
      "Diagnóstico inicial y reparación son etapas distintas. Confirmamos el plazo según el daño; placa tiene su propio proceso.",
    ],
    closingDescription:
      "Mandanos marca, modelo, qué líquido fue, cuándo pasó y si el celular sigue encendido. Si tu prioridad son las fotos o los contactos, contanos eso también. No envíes contraseñas.",
    whatsappText:
      "Hola Team Celular, quiero consultar por un celular mojado en CABA. Marca y modelo: . Líquido y cuándo pasó: . Estado actual: . Mi prioridad es el equipo / los datos.",
    breadcrumbLabel: "Celular mojado (CABA)",
    serviceName: "Recuperación de celular mojado en CABA",
    serviceType: "Recuperación por daño de líquidos y humedad",
    serviceDescription:
      "Diagnóstico, limpieza de placa y evaluación de reparación de celulares con daño por líquidos en Recoleta y Belgrano, CABA. Costos y alcance informados antes de avanzar, sin recuperación garantizada.",
    highlights: [
      {
        title: "¿Qué hacer antes de traerlo?",
        desc: "Apagalo si podés hacerlo sin forzarlo y no lo cargues ni pruebes encenderlo de nuevo. No uses arroz, secador ni calor. Consultanos para coordinar el ingreso: que vuelva a prender no confirma que esté libre de daño interno.",
      },
      {
        title: "¿Qué revisamos en el laboratorio?",
        desc: "Buscamos rastros de líquido y corrosión en placa y conectores. La limpieza técnica y el secado controlado permiten evaluar el estado de los componentes. Un daño por líquidos no implica automáticamente cambiar la placa entera.",
      },
      {
        title: "¿Qué resultados son posibles?",
        desc: "Puede alcanzar con limpieza, hacer falta cambiar un componente o requerirse trabajo de placa. También puede no ser recuperable o no convenir el arreglo. Te explicamos lo que encontramos antes de que decidas cómo seguir.",
      },
    ],
    workflow: [
      {
        title: "Nos contás qué pasó",
        desc: "Registramos marca, modelo, líquido, tiempo desde el accidente y estado del equipo. Antes de ingresarlo te informamos el costo de revisión. Avisanos si necesitás priorizar fotos o contactos.",
      },
      {
        title: "Evaluamos el daño",
        desc: "Inspeccionamos placa y conectores y definimos qué limpieza y pruebas corresponden. Te explicamos el alcance del trabajo antes de intervenir; no forzamos el encendido de un equipo mojado para mostrar la falla.",
      },
      {
        title: "Decidís con el presupuesto",
        desc: "Te informamos qué se puede intentar recuperar, costo, plazo y límites. Si aparecen daños que requieren otro trabajo o un repuesto, te avisamos antes de seguir. No todas las fallas tienen arreglo.",
      },
      {
        title: "Revisamos el resultado con vos",
        desc: "Te explicamos qué funciones se recuperaron, cuáles siguen afectadas y qué alcance tiene la garantía escrita. Te confirmamos cuándo podés retirarlo según el trabajo aprobado y el resultado de las pruebas.",
      },
    ],
    brandsText:
      "Trabajamos iPhone y Android con protocolos de microelectrónica según nivel de daño por líquido.",
    faqs: [
      {
        q: "Se me cayó el celular al agua: ¿a dónde lo llevo en CABA?",
        a: "A Team Celular, apagado y sin cargarlo: Paraguay 2451 (Recoleta) o Amenábar 2032 (Belgrano), sin turno, de lunes a viernes de 10:30 a 18:00. Traelo aunque hayan pasado días. Un cliente contó en Google que trajo un Xiaomi 14T Pro más de una semana después de que se mojó con agua salada y se lo devolvimos funcionando en menos de 4 días. No todos los casos terminan así: depende del daño.",
      },
      {
        q: "¿Tiene arreglo un celular mojado que ya no prende?",
        a: "Puede tenerlo, pero no se puede confirmar por el síntoma solo. Revisamos placa, conectores y componentes afectados antes de proponer el trabajo. No lo cargues ni intentes encenderlo repetidamente: necesitamos evaluar el daño sin sumar pruebas de uso.",
      },
      {
        q: "¿Conviene revisarlo aunque haya vuelto a funcionar?",
        a: "Sí, si hubo ingreso de líquido conviene evaluar el interior aunque el celular prenda. Los residuos y la corrosión pueden afectar conectores o componentes después. Contanos qué líquido fue y qué síntomas tuvo para orientar la revisión.",
      },
      {
        q: "¿Qué se cobra si no se puede recuperar o decido no repararlo?",
        a: "La revisión técnica tiene costo y se informa antes de ingresar el equipo. Si no aceptás el arreglo, pagás la revisión acordada. Antes de autorizar una limpieza o reparación, confirmá qué incluye el presupuesto y qué se cobra si el intento no recupera el equipo.",
      },
      {
        q: "¿Se pueden recuperar fotos sin reparar todo el celular?",
        a: "Se evalúa según el daño y el acceso a la información. Puede ser necesario recuperar primero alguna función del equipo. Avisanos que los datos son tu prioridad antes de autorizar el trabajo; reparar el teléfono y recuperar sus archivos no son el mismo resultado.",
      },
      {
        q: "¿Qué garantía tiene el trabajo por daño de líquidos?",
        a: "Se entrega garantía escrita con el alcance que corresponda al estado inicial y al trabajo realizado. Te lo informamos antes de avanzar. La garantía de una intervención no significa que todos los componentes afectados por líquido queden recuperados ni que se garantice rescatar los datos.",
      },
      {
        q: "¿Sirve poner el celular mojado en arroz?",
        a: "No es un método confiable para tratar un daño por líquidos. El arroz no elimina la corrosión interna y puede dejar partículas en los conectores. Evitá también el secador y el calor; consultá cómo ingresar el equipo a revisión.",
      },
    ],
  },
};
