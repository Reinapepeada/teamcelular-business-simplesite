import BranchWhatsAppButton from "@/components/cro/BranchSelector";
import Link from "next/link";
import type { Metadata } from "next";
import ArticleSchema from "@/components/seo/ArticleSchema";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import GuideInterlinkSection from "@/components/seo/GuideInterlinkSection";
import ClosingCta from "@/components/brand/ClosingCta";
import Rows from "@/components/brand/Rows";
import { WARRANTY_SCOPE_MESSAGE } from "@/lib/copyStandards";
import GuideByline from "@/components/seo/GuideByline";
import VideoSchema from "@/components/seo/VideoSchema";

export const metadata: Metadata = {
  title: "Servicio Técnico de Celulares para Empresas en CABA",
  description:
    "Celulares corporativos reparados en CABA con SLA, logística puerta a puerta y planes desde 5 equipos. Recoleta y Belgrano.",
  keywords: [
    "servicio técnico empresas Buenos Aires",
    "reparación celulares corporativos",
    "SLA dispositivos móviles",
    "soporte técnico gremios CABA",
    "mantenimiento preventivo empresas",
    "service desk móviles",
    "reparación celulares empresas",
    "soporte corporativo smartphones",
  ],
  alternates: {
    canonical: "https://teamcelular.com/guias/soporte-empresas-servicio-tecnico",
  },
  authors: [{ name: "Team Celular" }],
  creator: "Team Celular",
  publisher: "Team Celular",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: "Servicio Técnico de Celulares para Empresas en CABA | Team Celular",
    description:
      "Team Celular, Paraguay 2451 Recoleta y Amenábar 2032 Belgrano, presta soporte técnico de celulares para empresas. SLA, logística puerta a puerta, desde 5 dispositivos.",
    type: "article",
    url: "https://teamcelular.com/guias/soporte-empresas-servicio-tecnico",
    locale: "es_AR",
    images: [
      {
        url: "https://teamcelular.com/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Servicio Técnico Corporativo - Team Celular",
      },
    ],
    publishedTime: "2024-03-10T00:00:00Z",
    modifiedTime: "2026-12-23T00:00:00Z",
    section: "Guías Técnicas",
  },
  twitter: {
    card: "summary_large_image",
    title: "Servicio Técnico de Celulares para Empresas en CABA | Team Celular",
    description: "Team Celular, Recoleta y Belgrano CABA. Soporte de celulares para empresas: SLA, logística puerta a puerta.",
    images: ["https://teamcelular.com/opengraph-image.png"],
  },
};

const SITE_URL =
  process.env.NEXT_PUBLIC_BASE_URL?.trim() || "https://teamcelular.com";
const PAGE_URL = `${SITE_URL}/guias/soporte-empresas-servicio-tecnico`;

const benefits = [
  {
    title: "Diagnóstico y presupuesto por escrito",
    detail:
      "Revisamos la falla y entregamos un presupuesto antes de reparar. Si requiere revisión de placa, el informe tarda hasta 72 horas hábiles; la reparación lleva semanas y se confirma precio y plazo por escrito.",
  },
  {
    title: "Retiro y entrega en CABA",
    detail:
      "Pasamos a buscar los equipos y los devolvemos en fechas programadas. Consultá cobertura, costo y si hay equipos de reemplazo antes de contratar el plan.",
  },
  {
    title: "WhatsApp, mail y teléfono",
    detail:
      "Acordamos con tu empresa quién recibe el presupuesto y cómo avisamos el avance de cada equipo.",
  },
  {
    title: "Planes de mantenimiento preventivo",
    detail:
      "Revisamos conectores, batería y software en fechas programadas. Las tareas y su costo van en la propuesta. Cuánto se ahorra depende de las fallas y del uso que tengan los equipos.",
  },
];

const industries = [
  {
    sector: "Logística y delivery",
    description:
      "Repartidores y choferes que reciben pedidos y avisan entregas desde el celular.",
  },
  {
    sector: "Fuerzas de seguridad y gremios",
    description:
      "Sindicatos, delegaciones y empresas de seguridad privada que no pueden quedar incomunicados.",
  },
  {
    sector: "Call centers y contact centers",
    description:
      "Agentes que atienden clientes desde un celular, en la oficina o en su casa.",
  },
  {
    sector: "Startups y equipos remotos",
    description:
      "Empresas que les dan un celular a empleados que trabajan desde su casa.",
  },
  {
    sector: "Retail y comercio",
    description:
      "Vendedores y personal de salón que cobran o controlan stock con el celular.",
  },
];

const slaFeatures = [
  {
    title: "Plazos acordados por escrito",
    description:
      "El SLA define prioridades y tiempos según el servicio contratado. La revisión de placa puede llevar hasta 72 horas hábiles; no equivale al plazo de reparación. Confirmamos los compromisos antes de aceptar el trabajo.",
  },
  {
    title: "Cobertura de las reparaciones",
    description:
      `${WARRANTY_SCOPE_MESSAGE} En planes anuales, definimos cobertura y alcance en el SLA firmado.`,
  },
  {
    title: "Repuestos y stock confirmados",
    description:
      "Confirmamos disponibilidad, tipo de repuesto y precio para cada modelo antes de reparar. La propuesta identifica la pieza ofrecida y la garantía aplicable.",
  },
];

const faqBusiness = [
  {
    question: "¿Cuál es el volumen mínimo de dispositivos para planes corporativos?",
    answer:
      "Desde 5 equipos. El alcance del plan (SLA, logística y frecuencia de visitas) depende de cuántos sean y queda por escrito antes de empezar. Con menos de 5, cada reparación se cotiza por separado.",
  },
  {
    question: "¿Ofrecen servicio on-site o solo en taller?",
    answer:
      "Reparamos en los talleres de Recoleta (Paraguay 2451) y Belgrano (Amenábar 2032), con microscopio, estación de soldadura y cámara de diagnóstico. Para un primer diagnóstico o un mantenimiento programado coordinamos una visita a tu oficina en CABA, sin cargo adicional en planes anuales.",
  },
  {
    question: "¿Qué marcas y modelos están incluidos en el soporte corporativo?",
    answer:
      "Reparamos todas las marcas: iPhone, Samsung Galaxy, Motorola, Xiaomi, OnePlus, Huawei, LG y otras. Si usan un modelo poco común o un equipo reforzado para industria, avisanos con tiempo para ver si hay repuesto.",
  },
  {
    question: "¿Cómo facturan los servicios corporativos?",
    answer:
      "Emitimos factura A o B: una por mes con todo junto o una por reparación. Aceptamos transferencia, cheque y tarjeta corporativa. Los planes anuales se pueden pagar por trimestre o por semestre.",
  },
  {
    question: "¿Qué sucede con los datos sensibles durante la reparación?",
    answer:
      "Firmamos un acuerdo de confidencialidad (NDA) sin cargo adicional. Antes de mandar el equipo, recomendamos hacer una copia y borrarlo en forma remota. Para cambiar pantalla, batería o carcasa, el equipo queda bloqueado todo el tiempo. Si hay que trabajar la placa, te pedimos un acceso temporal con una clave provisoria.",
  },
];

export default function BusinessSupportGuide() {
  return (
    <div className="w-full overflow-x-clip bg-tc-canvas text-tc-silk">
      <VideoSchema
        name="Diagnóstico de placa bajo microscopio en Team Celular"
        description="Inspección de una placa de celular bajo microscopio en el laboratorio de Team Celular, Paraguay 2451 Recoleta CABA, para ubicar el componente dañado antes de intervenir."
        contentPath="/videos/microscopio.mp4"
        thumbnailPath="/images/poster-microscopio.jpg"
        uploadDate="2026-08-20"
        duration="PT22S"
      />
      <ArticleSchema
        title="Servicio Técnico de Celulares para Empresas y Organizaciones | Team Celular"
        description="Soporte técnico corporativo especializado en reparación de dispositivos móviles con SLA acordado por escrito, logística puerta a puerta y planes preventivos en CABA."
        publishedTime="2024-03-10T00:00:00Z"
        modifiedTime="2026-12-23T00:00:00Z"
        image="https://teamcelular.com/opengraph-image.png"
        url={PAGE_URL}
      />
      <article>
        <BreadcrumbJsonLd
          items={[
            { name: "Inicio", url: `${SITE_URL}/` },
            { name: "Guías", url: `${SITE_URL}/guias` },
            { name: "Soporte empresas", url: PAGE_URL },
          ]}
        />
        <header className="tc-section !pb-0 !pt-6">
          <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-2 text-sm text-tc-ash">
            <Link href="/" className="inline-flex min-h-11 items-center hover:text-tc-paper">Inicio</Link>
            <span aria-hidden>/</span>
            <Link href="/guias" className="inline-flex min-h-11 items-center hover:text-tc-paper">Guías</Link>
            <span aria-hidden>/</span>
            <span>Empresas</span>
          </nav>
          <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div>
              <h1 className="tc-display">Servicio Técnico de Celulares para Empresas en CABA</h1>
              <p className="mt-5 max-w-[34rem] text-pretty text-[19px] leading-relaxed text-tc-ash">
                Revisamos y reparamos celulares de pymes y empresas de Capital Federal, desde 5 equipos, en Recoleta y Belgrano.
                Definimos diagnóstico, repuestos, logística y plazos en la propuesta.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href="/contacto" className="tc-btn tc-btn-primary">Solicitar reunión</Link>
                <Link href="/presupuesto-reparacion" className="tc-link inline-flex min-h-11 items-center text-[17px]">Pedir propuesta de SLA ›</Link>
              </div>
              <div className="mt-6"><GuideByline modifiedTime="2026-12-23T00:00:00Z" tone="light" /></div>
            </div>
            <video controls preload="none" poster="/images/poster-microscopio.jpg" playsInline className="aspect-video w-full rounded-[28px] object-cover">
              <source src="/videos/microscopio.mp4" type="video/mp4" />
              Tu navegador no soporta el elemento de video.
            </video>
          </div>
        </header>

        <section className="tc-section grid gap-8 lg:grid-cols-2 lg:gap-14">
          <h2 className="tc-heading">¿Por qué las empresas eligen Team Celular?</h2>
          <div className="tc-body space-y-4">
            <p className="text-[19px] leading-relaxed text-tc-silk">
              Un celular fuera de servicio deja a una persona sin su herramienta de trabajo. Con 5 equipos o más,
              conviene tener acordado de antemano quién lo revisa, en qué plazo y con qué costo.
            </p>
            <p>
              Team Celular, con talleres en Recoleta (Paraguay 2451) y Belgrano (Amenábar 2032), entrega diagnóstico y
              presupuesto por escrito, y trabaja con SLA firmado. Reparamos celulares hace más de 15 años.
            </p>
            <p>
              Coordinamos retiro y entrega en CABA, emitimos factura A o B, firmamos NDA sin cargo adicional y
              mandamos un reporte por mes para sistemas, compras o auditoría.
            </p>
          </div>
        </section>

        <section className="tc-section !pt-0">
          <h2 className="tc-heading">¿Qué incluye el servicio técnico corporativo?</h2>
          <Rows className="mt-10" items={benefits.map(({ title, detail }) => ({ title, text: detail }))} />
        </section>

        <section className="w-full bg-tc-silk text-tc-charcoal">
          <div className="tc-section">
            <h2 className="tc-heading !text-tc-charcoal">¿Qué garantiza el SLA de Team Celular?</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
              {slaFeatures.map((feature) => (
                <div key={feature.title} className="border-t border-tc-steel pt-5">
                  <h3 className="tc-subheading !text-tc-charcoal">{feature.title}</h3>
                  <p className="mt-2 text-[17px] leading-relaxed text-tc-graphite">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="tc-section grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
          <h2 className="tc-heading">¿A qué sectores atendemos?</h2>
          <Rows stacked items={industries.map(({ sector, description }) => ({ title: sector, text: description }))} />
        </section>

        <section className="tc-section grid gap-8 !pt-0 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="tc-heading">¿Qué documentación entregamos por cada reparación?</h2>
            <p className="tc-body mt-5">
              Fotos en alta resolución, número de serie (IMEI), descripción de la falla y componentes reemplazados.
              Cada reparación incluye la documentación del trabajo y su cobertura.
            </p>
          </div>
          <div className="tc-body space-y-3">
            <p className="text-[19px] text-tc-silk">Los reportes mensuales sirven para:</p>
            <p><strong className="font-semibold text-tc-silk">Auditorías internas:</strong> control de costos, tiempos de respuesta y disponibilidad de equipos.</p>
            <p><strong className="font-semibold text-tc-silk">Compañías de seguros:</strong> documentación para reclamos por daños accidentales o robo.</p>
            <p><strong className="font-semibold text-tc-silk">Proveedores de telefonía:</strong> historial de reparaciones de equipos en garantía o en planes corporativos.</p>
            <p><strong className="font-semibold text-tc-silk">Áreas de IT y compras:</strong> qué se le hizo a cada equipo, cuánto costó y cuáles conviene renovar.</p>
            <p>
              Si un equipo no prende, mirá las condiciones de la{" "}
              <Link href="/reparaciones/reparacion-placa-caba" className="tc-link underline underline-offset-4">revisión de placa</Link>.
              También podés sumar visitas a tu oficina, capacitación para tu equipo de sistemas y ayuda para ordenar
              el mantenimiento de los celulares.
            </p>
          </div>
        </section>

        <section className="tc-section !pt-0">
          <h2 className="tc-heading">Preguntas frecuentes de empresas</h2>
          <Rows className="mt-10" items={faqBusiness.map(({ question, answer }) => ({ title: question, text: answer }))} />
        </section>

        <div className="tc-section !pt-0"><GuideInterlinkSection currentGuide="/guias/soporte-empresas-servicio-tecnico" /></div>

        <ClosingCta title="Contanos cuántos equipos usa tu empresa" text="Coordinamos una reunión sin cargo y te pasamos una propuesta con SLA, costos y tiempos.">
          <Link href="/contacto" className="tc-btn tc-btn-primary">Agendar reunión</Link>
          <BranchWhatsAppButton ctaName="guide_next_whatsapp_soporte_empresas_servicio_tecnico" ctaLocation="guide_article_interlink" message="Hola Team Celular, necesito información sobre planes corporativos. Cantidad de equipos: __." className="tc-btn tc-btn-ghost">
            Consultar por WhatsApp
          </BranchWhatsAppButton>
        </ClosingCta>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Service",
              "name": "Servicio Técnico de Celulares para Empresas en CABA",
              "serviceType": "Reparación y mantenimiento de dispositivos móviles corporativos",
              "areaServed": {
                "@type": "AdministrativeArea",
                "name": "Ciudad Autónoma de Buenos Aires (CABA)"
              },
              "description":
                "Team Celular, en Paraguay 2451 Recoleta y Amenábar 2032 Belgrano (CABA), presta soporte técnico de celulares para empresas desde 5 dispositivos: SLA acordado por escrito, logística puerta a puerta, planes preventivos y diagnóstico y presupuesto por escrito.",
              "provider": { "@id": `${SITE_URL}#organization` },
              "offers": {
                "@type": "Offer",
                "availability": "https://schema.org/InStock",
                "priceCurrency": "ARS",
              },
            }),
          }}
        />
      </article>
    </div>
  );
}
