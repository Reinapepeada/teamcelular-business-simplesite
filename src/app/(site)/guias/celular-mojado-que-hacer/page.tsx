import type { Metadata } from "next";
import HighIntentGuidePage, {
  type GuideFaqItem,
  type GuideItem,
  type GuideRelatedLink,
} from "@/components/seo/HighIntentGuidePage";
import { BsLightningCharge, BsPhone, BsPower, BsShop, BsSim, BsThermometerHigh, BsXOctagon } from "react-icons/bs";
import GuideChecklist from "@/components/guides/GuideChecklist";
import { FlowDiagram } from "@/components/guides/GuideVisuals";
import { PLACA_REVISION_PRICE, formatArsPrice } from "@/lib/repairPrices";
import { buildWebsiteMetadata, getSiteUrl } from "@/lib/seoMetadata";

const SITE_URL = getSiteUrl();
const PAGE_PATH = "/guias/celular-mojado-que-hacer";

export const metadata: Metadata = buildWebsiteMetadata({
  path: PAGE_PATH,
  title: "Celular Mojado: Qué Hacer (y Qué No) en las Primeras 2 Horas",
  description:
    "Apagalo, no lo cargues y no lo metas en arroz. Qué hacer tras mojar el celular, cuándo llevarlo a revisar y cómo se evalúa el daño por líquidos.",
  keywords: [
    "celular mojado que hacer",
    "telefono mojado solucion",
    "reparacion celular mojado caba",
    "celular con agua no enciende",
    "servicio tecnico recoleta",
  ],
  openGraphTitle: "Celular Mojado: Qué Hacer en las Primeras 2 Horas | Team Celular",
  openGraphDescription:
    "Pasos urgentes para reducir el daño por líquidos y saber cuándo hace falta el laboratorio de microelectrónica.",
  openGraphImagePath: "/opengraph-image.png",
  openGraphImageAlt: "Reparación de celular mojado en laboratorio",
  twitterTitle: "Celular Mojado: Qué Hacer en las Primeras 2 Horas",
  twitterDescription:
    "Evitá los errores comunes y actuá rápido para recuperar el equipo.",
  languages: {
    "es-AR": PAGE_PATH,
  },
});

const symptoms: GuideItem[] = [
  {
    title: "Pantalla con manchas o parpadeo",
    description:
      "El líquido en el display o en los conectores puede dejar líneas, brillo irregular o un táctil inestable.",
  },
  {
    title: "No enciende o reinicia solo",
    description:
      "Puede haber un corto temporal o daño en el circuito de energía por la humedad interna.",
  },
  {
    title: "Audio distorsionado",
    description:
      "El parlante y el micrófono se degradan rápido si no se secan y limpian bien.",
  },
  {
    title: "Carga errática después de mojarse",
    description:
      "El puerto de carga puede quedar con residuos y corrosión, y fallar la carga o los datos.",
  },
];

const diagnostics: GuideItem[] = [
  {
    title: "Por dónde entró el líquido",
    description:
      "Revisamos por dónde entró el líquido y qué partes tienen más riesgo de corrosión.",
  },
  {
    title: "Limpieza química",
    description:
      "Limpiamos la placa para sacar los residuos que conducen electricidad y frenar la corrosión.",
  },
  {
    title: "Secado controlado de componentes",
    description:
      "Secamos la placa y los conectores en condiciones seguras, sin métodos caseros.",
  },
  {
    title: "Prueba de encendido y consumo",
    description:
      "Medimos el consumo para decidir si alcanza con la limpieza o hace falta microsoldadura.",
  },
];

const planSteps: GuideItem[] = [
  {
    title: "Apagar el equipo de inmediato",
    description:
      "No intentes cargarlo ni prenderlo. Sin energía, baja el riesgo de un corto.",
  },
  {
    title: "Retirar funda y accesorios",
    description:
      "Retirá la funda y desconectá los accesorios. En iPhone, esperá a que esté seco antes de abrir la bandeja SIM. En otros modelos, seguí las instrucciones del fabricante; si no sabés cuál corresponde, no fuerces la bandeja.",
  },
  {
    title: "Evitar remedios caseros",
    description:
      "No uses arroz, secador caliente ni alcohol común. Pueden agravar el daño interno.",
  },
  {
    title: "Llevarlo a revisar",
    description:
      "Cuanto antes llegue al laboratorio, más chances hay de recuperar funciones y datos.",
  },
];

const faq: GuideFaqItem[] = [
  {
    question: "¿Sirve poner el celular mojado en arroz?",
    answer:
      "No. El arroz no frena la corrosión en la placa y puede dejar restos en los puertos o las rejillas.",
  },
  {
    question: "Si vuelve a prender, ¿igual conviene revisarlo?",
    answer:
      "Sí. Muchos equipos funcionan unas horas y fallan después, cuando la corrosión avanza en conectores o pistas.",
  },
  {
    question: "¿El agua dulce y la salada afectan igual?",
    answer:
      "No. El agua salada acelera la corrosión y es más agresiva con los circuitos y las soldaduras.",
  },
  {
    question: "¿En cuánto tiempo hay que actuar?",
    answer:
      "Consultá cuanto antes para coordinar la revisión. No hay un plazo que garantice la recuperación: depende del líquido, del daño y del estado del equipo.",
  },
];

const relatedLinks: GuideRelatedLink[] = [
  { href: "/reparaciones/recuperacion-celular-mojado-caba", label: "Diagnóstico y reparación de celular mojado en CABA" },
  { href: "/reparaciones/reparacion-placa-caba", label: "Servicio de reparación de placa" },
  { href: "/guias/pin-de-carga-suelto-solucion", label: "Pin de carga dañado: cómo saberlo" },
  { href: "/presupuesto-reparacion#solicitar-presupuesto", label: "Pedir diagnóstico urgente" },
];

function FirstMinutes() {
  return (
    <section className="space-y-6">
      <h2 className="tc-heading !text-[clamp(1.5rem,3.5vw,2.25rem)]">¿Qué hacer apenas se te moja el celular?</h2>
      <GuideChecklist
        title="Tildá a medida que lo hacés"
        items={[
          { icon: <BsPower />, title: "Apagalo", detail: "No lo prendas para probar si anda. Sin energía, baja el riesgo de un corto." },
          { icon: <BsPhone />, title: "Sacale la funda y los accesorios", detail: "Desconectá cables, auriculares y cargador." },
          { icon: <BsSim />, title: "No fuerces la bandeja SIM", detail: "En iPhone, esperá a que esté seco antes de abrirla. En otros modelos, seguí las instrucciones del fabricante." },
          { icon: <BsShop />, title: "Traelo a revisar", detail: `Cuanto antes llegue al laboratorio, más chances hay de recuperar funciones y datos. Si hace falta revisar la placa, cuesta ${formatArsPrice(PLACA_REVISION_PRICE)} y el informe sale en hasta 72 horas hábiles.` },
        ]}
      />
      <FlowDiagram
        arrows={false}
        caption="Tres remedios que circulan y no conviene usar con un celular mojado."
        nodes={[
          { icon: <BsXOctagon />, title: "Arroz", text: "No frena la corrosión y puede dejar restos en los puertos." },
          { icon: <BsThermometerHigh />, title: "Secador caliente", text: "El calor puede agravar el daño interno." },
          { icon: <BsLightningCharge />, title: "Cargarlo", text: "Con humedad adentro, la carga puede provocar un corto." },
        ]}
      />
    </section>
  );
}

export default function WetPhoneGuidePage() {
  return (
    <HighIntentGuidePage
      siteUrl={SITE_URL}
      pagePath={PAGE_PATH}
      pageLabel="Celular mojado"
      title="Celular mojado: qué hacer en las primeras 2 horas"
      heroDescription="Si se te mojó el celular: apagalo, no lo cargues y no lo metas en arroz ni le pases secador. La corrosión puede avanzar aunque el equipo prenda. Team Celular, en Paraguay 2451 Recoleta y Amenábar 2032 Belgrano (CABA), evalúa el daño bajo microscopio. Confirmamos el plazo según el estado del equipo; si requiere revisión de placa, el informe lleva hasta 72 horas hábiles."
      badge="Emergencia técnica"
      readingTime="5 min"
      publishedTime="2026-04-16T00:00:00Z"
      modifiedTime="2026-12-20T00:00:00-03:00"
      imagePath="/opengraph-image.png"
      heroPoints={[
        "Apagalo y no lo cargues: sin energía baja el riesgo de un corto.",
        "Arroz, secador y alcohol común pueden empeorar el daño.",
        "Aunque vuelva a prender, la corrosión puede seguir avanzando.",
      ]}
      symptomsTitle="¿Cuáles son las señales de daño por líquidos?"
      symptomsDescription="No todos los síntomas aparecen al instante. Estas pistas ayudan a anticipar complicaciones."
      symptoms={symptoms}
      diagnosisTitle="¿Qué evaluamos en laboratorio?"
      diagnosisDescription="Un diagnóstico temprano permite frenar corrosión y recuperar funciones antes de que escale."
      diagnostics={diagnostics}
      planTitle="¿Qué hacer si el celular se mojó?"
      planDescription="Este orden reduce riesgos y mejora probabilidades de recuperación del equipo."
      planSteps={planSteps}
      priceTable={<FirstMinutes />}
      priceTablePosition="after-hero"
      faq={faq}
      relatedLinks={relatedLinks}
      whatsappText="Hola Team Celular, vi la guía de celular mojado y necesito ayuda urgente con mi equipo"
    />
  );
}
