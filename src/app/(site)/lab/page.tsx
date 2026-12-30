import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import ClosingCta from "@/components/brand/ClosingCta";
import Rows from "@/components/brand/Rows";
import { WARRANTY_SCOPE_MESSAGE } from "@/lib/copyStandards";
import { PLACA_REVISION_RANGE } from "@/lib/repairPrices";
import { buildWebsiteMetadata, getSiteUrl } from "@/lib/seoMetadata";

const SITE_URL = getSiteUrl();
const PAGE_URL = `${SITE_URL}/lab`;
const LAB_URL = "https://lab.teamcelular.com";

export const metadata: Metadata = buildWebsiteMetadata({
  path: "/lab",
  title: "TC Lab · Ensamble SMD/THT y Testing de Placas | Team Celular",
  description:
    "TC Lab, división de Team Celular en Recoleta. Ensamble SMD/THT y testing de placas para prototipos y series cortas en Argentina. Startups y pymes.",
  keywords: [
    "ensamble SMD Argentina",
    "ensamble electronico prototipos Buenos Aires",
    "testing PCB Argentina",
    "manufactura electronica startup argentina",
    "ensamble THT CABA",
    "prototipo electronico argentina",
    "servicio ensamble placas argentina",
    "testing funcional PCB recoleta",
  ],
  robots: { index: true, follow: true },
  languages: { "es-AR": "/lab" },
  openGraphTitle: "TC Lab · Ensamble SMD/THT y Testing de Placas en Argentina",
  openGraphDescription:
    "TC Lab, división de Team Celular, Paraguay 2451 Recoleta. Ensamble SMD/THT y testing funcional de placas para startups y pymes en Argentina.",
  openGraphImageAlt: "TC Lab — Ensamble electrónico y testing de placas en Argentina",
  twitterTitle: "TC Lab · Ensamble SMD/THT y Testing de Placas | Team Celular",
  twitterDescription:
    "TC Lab, Recoleta CABA. Ensamble SMD/THT y testing funcional de PCB para prototipos y series cortas. Startups y empresas en Argentina.",
});

const services = [
  {
    title: "Ensamble SMD",
    description:
      "Colocación y soldadura de componentes de montaje superficial. Trabajamos resistencias, capacitores, ICs y módulos en series cortas con control visual post-soldadura.",
  },
  {
    title: "Ensamble THT",
    description:
      "Soldadura de componentes through-hole: conectores, transformadores, headers y componentes de potencia. Mixto SMD+THT en la misma placa según diseño.",
  },
  {
    title: "Testing funcional",
    description:
      "Verificación eléctrica y funcional de placas terminadas. Medición de tensiones, corrientes, señales y validación de comunicaciones (I2C, SPI, UART, USB).",
  },
  {
    title: "Diagnóstico de placa",
    description:
      "Análisis de fallas en PCBs que no funcionan. Medición con instrumental de laboratorio, identificación de componentes dañados y reporte técnico detallado.",
  },
];

const targets = [
  {
    label: "Startups de hardware",
    detail: "Pasás de esquemático a placa ensamblada sin tener que importar un lote mínimo de China.",
  },
  {
    label: "Equipos de I+D en empresas",
    detail: "Validación rápida de PCBs de desarrollo sin pasar por producción interna ni esperar semanas.",
  },
  {
    label: "Pymes con producto electrónico",
    detail: "Series cortas de 5 a 100 unidades para lanzar, probar mercado o abastecer demanda inicial.",
  },
  {
    label: "Docentes y laboratorios universitarios",
    detail: "Ensamble de placas de prácticas, prototipos académicos y kits educativos a escala real.",
  },
];

const faqs = [
  {
    q: "¿Cuántas unidades mínimas trabajan?",
    a: "Desde 1 unidad. No hay mínimo de serie. Para volúmenes mayores a 50 unidades, consultá por precio diferenciado.",
  },
  {
    q: "¿Necesito mandarles los componentes o los consiguen ustedes?",
    a: "Podés mandar los componentes ya kiteados con la placa, o consultarnos por provisión de componentes estándar. Para partes específicas o importadas, el cliente los provee.",
  },
  {
    q: "¿Trabajan con diseños propios o necesitan mis archivos Gerber?",
    a: "Trabajamos con placas ya fabricadas que te entregamos ensambladas. Necesitás los archivos de diseño (BOM y pick-and-place) para el ensamble automático, o podemos hacerlo manual para series muy cortas.",
  },
  {
    q: "¿Qué pasa si una placa falla el testing?",
    a: "Emitimos un informe técnico con la falla identificada. Si el error está en el ensamble (soldadura, componente invertido), lo corregimos sin costo. Si es de diseño, te lo comunicamos con el diagnóstico.",
  },
  {
    q: "¿Están en Buenos Aires o trabajan de forma remota?",
    a: "Laboratorio físico en Paraguay 2451, Recoleta, CABA. Recibimos envíos de todo el país y coordinamos por WhatsApp.",
  },
  {
    q: "¿Cuánto tarda un lote de prototipos?",
    a: "Depende de cantidad y complejidad. Un prototipo simple de 1 a 3 placas: 3 a 5 días hábiles. Lotes de 10 a 50 unidades: 1 a 2 semanas. Confirmamos plazo real al recibir el diseño.",
  },
  {
    q: "¿También reparan la placa de un celular o una notebook?",
    a: `Sí, en Team Celular. La revisión de placa cuesta de ${PLACA_REVISION_RANGE}, se cobra aunque no se repare y se descuenta si se repara. El informe está en hasta 72 horas hábiles. El arreglo lleva semanas, con precio y plazo por escrito antes de empezar. ${WARRANTY_SCOPE_MESSAGE}`,
  },
];

const stats = [
  { value: "15+", label: "años reparando equipos" },
  { value: "SMD/THT", label: "ensamble mixto en una placa" },
  { value: "1", label: "unidad mínima de serie" },
  { value: "CABA", label: "laboratorio físico, Recoleta" },
];

export default function LabPage() {
  const whatsappUrl = `https://wa.me/5491151034595?text=${encodeURIComponent(
    "Hola TC Lab, quiero consultar un proyecto de ensamble o testing. Descripción:"
  )}`;

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${PAGE_URL}#service`,
    name: "TC Lab · Ensamble SMD/THT y testing de placas electrónicas en Argentina",
    description:
      "TC Lab, división de Team Celular en Paraguay 2451 Recoleta CABA, ensambla placas electrónicas SMD y THT y realiza testing funcional para prototipos y series cortas. Sin mínimo de serie. Respuesta en días hábiles.",
    serviceType: "Ensamble electrónico y testing de PCB",
    url: PAGE_URL,
    sameAs: LAB_URL,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": PAGE_URL,
    },
    areaServed: [
      { "@type": "Country", name: "Argentina" },
      { "@type": "City", name: "Buenos Aires" },
    ],
    provider: { "@id": `${SITE_URL}#organization` },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      url: `${LAB_URL}/presupuesto`,
    },
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="w-full overflow-x-clip bg-tc-canvas text-tc-silk">
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", url: `${SITE_URL}/` },
          { name: "TC Lab", url: PAGE_URL },
        ]}
      />

      <header className="tc-section grid items-center gap-8 !pb-0 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div>
          <p className="tc-eyebrow">TC Lab · Recoleta, CABA</p>
          <h1 className="tc-display mt-4">Ensamble SMD/THT y testing de placas para proyectos en Argentina</h1>
          <p className="mt-5 max-w-[36rem] text-pretty text-[19px] leading-relaxed text-tc-ash">
            TC Lab, división de Team Celular en Paraguay 2451 Recoleta CABA, ensambla placas electrónicas SMD y THT y
            realiza testing funcional para prototipos y series cortas. Trabajamos con startups, pymes y equipos de I+D
            en Argentina, sin mínimos de producción industrial ni esperas de importación.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a href={LAB_URL} target="_blank" rel="noopener noreferrer" className="tc-btn tc-btn-primary">Ir a TC Lab</a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="tc-btn tc-btn-ghost">Consultar por WhatsApp</a>
          </div>
        </div>
        <Image
          src="/images/landings/laboratorio-concepto-20261221.webp"
          alt="Ilustración de un banco de trabajo con microscopio, estación de soldado y una placa"
          width={1254} height={1254} priority
          sizes="(min-width: 1200px) 520px, (min-width: 1024px) 44vw, 100vw"
          className="tc-fade-edges aspect-[4/3] w-full object-cover lg:aspect-square"
        />
      </header>

      <dl className="tc-section grid grid-cols-2 gap-x-8 gap-y-10 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col-reverse justify-end">
            <dt className="tc-body mt-1">{s.label}</dt>
            <dd className="tc-heading">{s.value}</dd>
          </div>
        ))}
      </dl>

      <section className="tc-section grid gap-8 !pt-0 lg:grid-cols-2 lg:gap-14">
        <h2 className="tc-heading">Laboratorio real en Buenos Aires, no un intermediario</h2>
        <div className="tc-body space-y-4">
          <p className="text-[19px] leading-relaxed text-tc-silk">
            Ensamblamos con instrumental propio: estación de soldadura de aire caliente, microscopio de inspección y
            equipo de medición. Cada placa tiene inspección visual post-soldadura y reporte de testing antes de salir
            del laboratorio.
          </p>
          <p>
            No tercerizamos a China ni coordinamos producción remota. El trabajo lo hacemos acá, en Recoleta, con
            respuesta en días hábiles.
          </p>
          <p>
            TC Lab es una división de <Link href="/" className="tc-link underline underline-offset-4">Team Celular</Link>.
            El laboratorio de celulares y el de prototipos comparten instalaciones, instrumental y criterio técnico.
          </p>
        </div>
      </section>

      <section className="tc-section !pt-0">
        <h2 className="tc-heading">Qué hacemos en TC Lab</h2>
        <p className="tc-body mt-5 max-w-2xl">
          Ensamble y testing. Por ahora no diseñamos PCB: trabajamos con placas ya fabricadas que nos traés o enviás.
        </p>
        <Rows className="mt-10" items={services.map(({ title, description }) => ({ title, text: description }))} />
      </section>

      <section className="w-full bg-tc-silk text-tc-charcoal">
        <div className="tc-section">
          <h2 className="tc-heading !text-tc-charcoal">Para quién es TC Lab</h2>
          <p className="mt-5 max-w-2xl text-[19px] leading-[1.42] text-tc-graphite">
            Cualquier equipo que necesite pasar de diseño a hardware físico sin un proveedor industrial detrás.
          </p>
          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {targets.map((t) => (
              <div key={t.label} className="border-t border-tc-steel pt-5">
                <h3 className="tc-subheading !text-tc-charcoal">{t.label}</h3>
                <p className="mt-2 text-[17px] leading-relaxed text-tc-graphite">{t.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="tc-section grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <Image
          src="/images/landings/diagnostico-placa-concepto-20261220.webp"
          alt="Ilustración de dos puntas de medición sobre la placa de un equipo abierto"
          width={1254} height={1254}
          sizes="(min-width: 1024px) 540px, 100vw"
          className="tc-fade-edges aspect-[4/3] w-full object-cover"
        />
        <div>
          <h2 className="tc-heading">¿Tu placa no funciona y no sabés por qué?</h2>
          <p className="tc-body mt-5">
            Diagnosticamos PCBs que no pasan testing, tienen fallas intermitentes o llegaron mal del fabricante. Medimos
            tensiones, señales y corrientes con instrumental de laboratorio y emitimos un informe técnico con la causa.
          </p>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="tc-btn tc-btn-ghost mt-4">Consultar por WhatsApp</a>
        </div>
      </section>

      <section className="tc-section !pt-0">
        <h2 className="tc-heading">Preguntas frecuentes</h2>
        <Rows className="mt-10" items={faqs.map(({ q, a }) => ({ title: q, text: a }))} />
      </section>

      <section className="tc-section grid gap-8 !pt-0 lg:grid-cols-2 lg:gap-14">
        <h2 className="tc-heading">Por qué confiar en TC Lab</h2>
        <div className="tc-body">
          <p>
            TC Lab nació de más de 15 años haciendo microelectrónica en el laboratorio de Team Celular: microsoldadura,
            diagnóstico de placa y recuperación de equipos con daño por líquidos. ¿Necesitás reparar un equipo en lugar
            de ensamblar? <Link href="/presupuesto-reparacion" className="tc-link underline underline-offset-4">Pedí diagnóstico en Team Celular</Link>.
          </p>
          <p className="mt-4 flex flex-wrap gap-x-6">
            <Link href="/guias/celular-mojado-que-hacer" className="tc-link inline-flex min-h-11 items-center">Guía: celular mojado</Link>
            <Link href="/reparaciones/reparacion-placa-caba" className="tc-link inline-flex min-h-11 items-center">Servicio: reparación de placa CABA</Link>
            <Link href="/sobrenosotros" className="tc-link inline-flex min-h-11 items-center">Sobre Team Celular</Link>
          </p>
        </div>
      </section>

      <ClosingCta title="Tenés un proyecto electrónico en Argentina. Hablemos." text="Contanos cantidad, tipo de placa y componentes. Te respondemos con plazo y presupuesto.">
        <a href={`${LAB_URL}/presupuesto`} target="_blank" rel="noopener noreferrer" className="tc-btn tc-btn-primary">Pedir presupuesto a TC Lab</a>
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="tc-btn tc-btn-ghost">Consultar por WhatsApp</a>
      </ClosingCta>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
    </div>
  );
}
