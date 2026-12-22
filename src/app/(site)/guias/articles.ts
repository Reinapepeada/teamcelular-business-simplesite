import { BRAND_GUIDE_LIST } from "./brandGuideConfigs";
import { FPC_GUIDE } from "@/lib/fpcGuide";
import { REPAIR_CASE } from "@/lib/repairCase";
import { INFO_GUIDE_LIST } from "@/lib/infoGuides";
import {
  FaApple,
  FaBatteryFull,
  FaBookOpen,
  FaBuilding,
  FaMobileAlt,
  FaTools,
} from "react-icons/fa";
import { SiSamsung, SiXiaomi } from "react-icons/si";

// Lista única de guías: la usan el índice /guias y los archivos que leen los asistentes de IA.
export const INFO_CATEGORY = "Accesorios y cuidado";

export const ARTICLES = [
  {
    title: FPC_GUIDE.title,
    description: FPC_GUIDE.description,
    href: FPC_GUIDE.path,
    category: "Reparaciones",
    readingTime: "8 min",
    Icon: FaTools,
    datePublished: FPC_GUIDE.publishedTime,
    keywords: ["flex de interconexión", "conector FPC", "placa de carga"],
  },
  {
    title: REPAIR_CASE.title,
    description: REPAIR_CASE.description,
    href: REPAIR_CASE.path,
    category: "Caso real",
    readingTime: "3 min",
    Icon: FaApple,
    datePublished: "2026-11-02",
    keywords: ["iPhone 16 Pro Max", "pantalla en corto", "IC de imagen", "cámara frontal"],
  },
  {
    title: "Reparación de iPhone en Buenos Aires",
    description:
      "Pantalla, batería, carga y placa: opciones de reparación y presupuesto para tu modelo de iPhone.",
    href: "/guias/reparacion-iphone-buenos-aires",
    category: "Landing por marca",
    readingTime: "6 min",
    Icon: FaApple,
    datePublished: "2024-01-15",
    keywords: ["reparacion iPhone", "service Apple", "CABA", "true tone"],
  },
  {
    title: "Reparación de Samsung Galaxy en Buenos Aires",
    description:
      "Guía completa para Galaxy S, A y Z Fold: pantalla AMOLED, batería, puerto USB-C y placa.",
    href: "/guias/reparacion-samsung-buenos-aires",
    category: "Landing por marca",
    readingTime: "6 min",
    Icon: SiSamsung,
    datePublished: "2026-03-12",
    keywords: ["reparacion Samsung", "Galaxy S", "Galaxy A", "service Samsung"],
  },
  {
    title: "Reparación de pantalla: original, OLED o InCell",
    description:
      "Compará tecnologías, procedencia y condición del repuesto antes de pedir el precio instalado para tu modelo.",
    href: "/guias/reparacion-pantalla-celular",
    category: "Reparaciones",
    readingTime: "6 min",
    Icon: FaMobileAlt,
    datePublished: "2024-11-30",
    keywords: ["cambio pantalla", "display OLED", "pantalla celular"],
  },
  {
    title: "¿Conviene reparar el celular o comprar otro?",
    description: "Cómo comparar diagnóstico, costo total, estado del equipo y recuperación de datos antes de gastar.",
    href: "/guias/reparar-celular-o-comprar-otro",
    category: "Comparativas técnicas",
    readingTime: "8 min",
    Icon: FaMobileAlt,
    datePublished: "2026-10-15",
    keywords: ["reparar o comprar celular", "cambio de pantalla", "cambio de batería"],
  },
  {
    title: "Service oficial o taller independiente en CABA",
    description: "Compará cobertura, repuestos, revisión y presupuesto antes de elegir dónde reparar tu equipo.",
    href: "/guias/presupuesto-service-oficial-segunda-opinion",
    category: "Comparativas técnicas",
    readingTime: "8 min",
    Icon: FaTools,
    datePublished: "2026-08-12",
    keywords: ["service oficial vs independiente", "segunda opinión", "reparación iPhone"],
  },
  {
    title: "Reparación de Xiaomi, Redmi y POCO",
    description:
      "Precios y fallas de Xiaomi, Redmi y POCO: pantalla, batería, carga rápida y placa.",
    href: "/guias/reparacion-xiaomi-buenos-aires",
    category: "Landing por marca",
    readingTime: "6 min",
    Icon: SiXiaomi,
    datePublished: "2026-03-12",
    keywords: ["reparacion Xiaomi", "reparacion Redmi", "service POCO", "carga rapida"],
  },
  {
    title: "Reparación de Motorola en Buenos Aires",
    description:
      "Guía para Moto G, Edge y E: pantalla, batería, pin de carga y placa, con precios por modelo.",
    href: "/guias/reparacion-motorola-buenos-aires",
    category: "Landing por marca",
    readingTime: "6 min",
    Icon: FaMobileAlt,
    datePublished: "2026-05-08",
    keywords: ["reparacion Motorola", "Moto G Buenos Aires", "service Motorola CABA"],
  },
  {
    title: "Soporte técnico para empresas y gremios",
    description:
      "Reparación y mantenimiento de los equipos de una empresa o gremio, con orden por escrito.",
    href: "/guias/soporte-empresas-servicio-tecnico",
    category: "Empresas",
    readingTime: "4 min",
    Icon: FaBuilding,
    datePublished: "2024-03-10",
    keywords: ["soporte tecnico empresas", "SLA", "servicio corporativo"],
  },
  {
    title: "Mantenimiento preventivo de celulares",
    description:
      "Qué cuidar para que el celular dure más y no repita la misma falla.",
    href: "/guias/mantenimiento-preventivo-celulares",
    category: "Cuidado",
    readingTime: "4 min",
    Icon: FaTools,
    datePublished: "2024-04-05",
    keywords: ["mantenimiento celular", "preventivo", "vida util"],
  },
  {
    title: "Cambio de batería de celular",
    description:
      "Cómo se nota una batería gastada, cuándo conviene cambiarla y qué repuesto pedir.",
    href: "/guias/cambio-bateria-celular",
    category: "Reparaciones",
    readingTime: "5 min",
    Icon: FaBatteryFull,
    datePublished: "2024-11-30",
    keywords: ["cambio bateria", "bateria certificada", "autonomia celular"],
  },
  {
    title: "Pin de carga dañado: cómo saberlo y solución",
    description:
      "Cómo distinguir un falso contacto de un conector gastado o una falla de placa.",
    href: "/guias/pin-de-carga-suelto-solucion",
    category: "Fallas frecuentes",
    readingTime: "5 min",
    Icon: FaTools,
    datePublished: "2026-04-16",
    keywords: ["pin de carga suelto", "celular no carga", "puerto USB"],
  },
  {
    title: "Celular mojado: qué hacer en las primeras 2 horas",
    description:
      "Protocolo urgente para reducir el daño por líquidos y mejorar las chances de recuperación técnica.",
    href: "/guias/celular-mojado-que-hacer",
    category: "Emergencia",
    readingTime: "5 min",
    Icon: FaBookOpen,
    datePublished: "2026-04-16",
    keywords: ["celular mojado", "que hacer", "reparacion por agua"],
  },
  {
    title: "Face ID o Touch ID no funciona",
    description:
      "Cómo saber si la falla viene del sensor, del flex o de la placa.",
    href: "/guias/face-id-touch-id-no-funciona",
    category: "Diagnostico avanzado",
    readingTime: "6 min",
    Icon: FaApple,
    datePublished: "2026-04-16",
    keywords: ["face id no funciona", "touch id", "reparacion iPhone"],
  },
  {
    title: "Pantalla con líneas: causas y reparación",
    description:
      "Cuándo hay que cambiar la pantalla y cuándo la falla está en el flex o en la placa.",
    href: "/guias/pantalla-con-lineas-causas-reparacion",
    category: "Fallas frecuentes",
    readingTime: "5 min",
    Icon: FaMobileAlt,
    datePublished: "2026-04-16",
    keywords: ["pantalla con lineas", "display con rayas", "reparacion pantalla"],
  },
  {
    title: "Celular con virus: cómo saberlo y qué hacer",
    description:
      "Qué síntomas son de un virus, cuáles son de batería o placa, y cómo limpiar el equipo sin perder datos.",
    href: "/guias/celular-con-virus-que-hacer",
    category: "Fallas frecuentes",
    readingTime: "6 min",
    Icon: FaMobileAlt,
    datePublished: "2026-09-14",
    keywords: ["celular con virus", "publicidad invasiva", "celular hackeado"],
  },
  ...INFO_GUIDE_LIST.map((item) => ({
    title: item.title,
    description: item.description,
    href: item.path,
    // Las guías de cómo se hace un arreglo van con las de fallas, no con accesorios.
    category: "hubCategory" in item ? item.hubCategory : INFO_CATEGORY,
    readingTime: item.readingTime,
    Icon: FaBookOpen,
    datePublished: item.publishedTime.slice(0, 10),
    keywords: [...item.keywords],
  })),
  ...BRAND_GUIDE_LIST.map((item) => ({
    title: `Reparación de ${item.brand} en Buenos Aires`,
    description:
      `Fallas frecuentes de ${item.brand}, cómo las revisamos y cómo pedir presupuesto en CABA.`,
    href: item.path,
    category: "Landing por marca",
    readingTime: "5 min",
    Icon: FaMobileAlt,
    datePublished: "2026-04-20",
    keywords: [
      `reparacion ${item.brand.toLowerCase()}`,
      `service ${item.brand.toLowerCase()} caba`,
      "tecnico celulares caba",
    ],
  })),
];
