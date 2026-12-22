import { BUDGET_RESPONSE_MESSAGE, REVIEW_COST_MESSAGE, SCREEN_BATTERY_TIMING_MESSAGE, WARRANTY_SCOPE_MESSAGE } from "@/lib/copyStandards";
import { PLACA_REVISION_PRICE, formatArsPrice } from "@/lib/repairPrices";

// Una sola fuente para el contenido visible de la home y la ficha para IA.
// `section`: bloque de la home donde se responde, junto a la duda.
export type HomeFaq = {
    section: "reparaciones" | "precios" | "revision" | "proceso" | "sucursales";
    id?: string;
    question: string;
    answer: string;
};

export const HOME_FAQS: HomeFaq[] = [
    {
        section: "sucursales",
        question: "¿Tienen servicio técnico de celulares cerca?",
        answer: "Team Celular tiene dos talleres en CABA: Paraguay 2451 (Recoleta) y Amenábar 2032 (Belgrano). El tiempo de viaje depende de tu punto de partida, el transporte y el tránsito. Consultá el recorrido en el mapa de cada sucursal antes de salir.",
    },
    {
        section: "sucursales",
        question: "¿Dónde arreglar el celular en CABA?",
        answer: "Podés acercarte a cualquiera de las dos sucursales de lunes a viernes de 10:30 a 18:00, sin turno. Te informamos el costo de la revisión antes de ingresar el equipo y el presupuesto antes de repararlo.",
    },
    {
        section: "reparaciones",
        question: "¿Qué marcas reparan?",
        answer: "Trabajamos con cualquier marca de celular: iPhone, Samsung, Motorola, Xiaomi, POCO, Google Pixel, Honor, Huawei, OPPO, OnePlus, Infinix, Tecno, ZTE, TCL, Alcatel y Asus. Si la tuya no está en la lista, también la revisamos. Para un modelo poco común, consultanos si hay repuesto antes de acercarte.",
    },
    {
        section: "sucursales",
        question: "¿Hacen retiro dentro de CABA?",
        answer: "Sí, con moto, de lunes a viernes. Cuesta ARS 15.000 y el horario depende del barrio: escribinos y lo coordinamos.",
    },
    { section: "proceso", question: "¿Cuánto tarda un presupuesto?", answer: BUDGET_RESPONSE_MESSAGE },
    {
        section: "revision",
        question: "¿La revisión técnica tiene costo?",
        answer: `${REVIEW_COST_MESSAGE} La revisión de placa cuesta ${formatArsPrice(PLACA_REVISION_PRICE)} y se descuenta si se repara. Te informamos el costo antes de ingresar el equipo.`,
    },
    { section: "precios", question: "¿Cuánto tarda un cambio de pantalla o batería?", answer: SCREEN_BATTERY_TIMING_MESSAGE },
    {
        section: "precios",
        // Versión corta de SAME_DAY_FAQ (workshopStats.ts, misma fuente): 59 de 83 pines y 59 de 113 baterías.
        question: "¿Reparan el celular en el momento?",
        answer: "Muchas veces, sí. En el último año entregamos en el día 7 de cada 10 arreglos de pin de carga y la mitad de los cambios de batería. El plazo te lo confirmamos al cotizar.",
    },
    { section: "proceso", id: "garantia", question: "¿Qué cubre la garantía?", answer: WARRANTY_SCOPE_MESSAGE },
];
