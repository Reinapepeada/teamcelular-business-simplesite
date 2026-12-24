import BranchWhatsAppButton from "@/components/cro/BranchSelector";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import Link from "next/link";
import type { Metadata } from "next";
import Image from "next/image";
import ArticleSchema from "@/components/seo/ArticleSchema";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import GuideInterlinkSection from "@/components/seo/GuideInterlinkSection";
import ClosingCta from "@/components/brand/ClosingCta";
import Rows from "@/components/brand/Rows";
import { faqPageJsonLd, serializeJsonLd } from "@/lib/jsonLd";
import { WARRANTY_SCOPE_MESSAGE } from "@/lib/copyStandards";
import GuideByline from "@/components/seo/GuideByline";
import { BUSINESS_PROFILE } from "@/lib/businessProfile";

export const metadata: Metadata = {
  title: "Mantenimiento de Celular: Qué Incluye y Cada Cuánto Hacerlo",
  description:
    "Qué incluye un mantenimiento de celular: limpieza con ultrasonido, revisión de batería y placa. Cada cuánto conviene, cuánto tarda y cuánto sale.",
  keywords: [
    "mantenimiento preventivo celulares",
    "cuidado smartphone Buenos Aires",
    "salud batería celular",
    "limpieza interna celular",
    "actualización software móvil",
    "servicio preventivo CABA",
    "extender vida útil smartphone",
    "checklist mantenimiento celular",
  ],
  alternates: {
    canonical: "https://teamcelular.com/guias/mantenimiento-preventivo-celulares",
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
    title: "Mantenimiento de Celular: Qué Incluye y Cada Cuánto Hacerlo",
    description:
      "Qué incluye un mantenimiento de celular: limpieza con ultrasonido, revisión de batería y placa. Team Celular, Recoleta y Belgrano, CABA.",
    type: "article",
    url: "https://teamcelular.com/guias/mantenimiento-preventivo-celulares",
    locale: "es_AR",
    images: [
      {
        url: "https://teamcelular.com/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Mantenimiento Preventivo de Celulares - Team Celular",
      },
    ],
    publishedTime: "2024-04-05T00:00:00Z",
    modifiedTime: "2026-12-23T00:00:00Z",
    section: "Guías Técnicas",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mantenimiento de Celular: Qué Incluye y Cada Cuánto Hacerlo",
    description:
      "Team Celular, Paraguay 2451 Recoleta CABA. Limpieza interna, revisión de batería y diagnóstico preventivo.",
    images: ["https://teamcelular.com/opengraph-image.png"],
  },
};

const SITE_URL =
  process.env.NEXT_PUBLIC_BASE_URL?.trim() || "https://teamcelular.com";
const PAGE_URL = `${SITE_URL}/guias/mantenimiento-preventivo-celulares`;

const maintenanceTips = [
  {
    title: "Controlar la salud de la batería",
    detail:
      "Mirá la salud de la batería cada 3 meses y tratá de no bajar del 20 % de carga. Si la salud marca menos de 80 %, conviene cambiarla antes de que el equipo empiece a apagarse solo.",
    frequency: "Cada 3 meses",
  },
  {
    title: "Actualizar el sistema",
    detail:
      "Instalá la última versión de iOS o Android que admita tu modelo. Trae arreglos de seguridad y corrige errores que cuelgan el equipo o cierran las apps.",
    frequency: "Mensual",
  },
  {
    title: "Limpieza por dentro y por fuera",
    detail:
      "Limpiamos por dentro con aire ionizado y ultrasonido, y cambiamos los adhesivos según el modelo. Abrir o volver a sellar un equipo no garantiza recuperar la resistencia al agua de fábrica.",
    frequency: "Cada 6-12 meses",
  },
  {
    title: "Copia de seguridad automática",
    detail:
      "Activá la copia automática de iCloud o de Google y la verificación en dos pasos. Lo hacés vos desde tu cuenta: nosotros no te pedimos la contraseña. Si el equipo falla o te lo roban, las fotos y los contactos quedan a salvo.",
    frequency: "Automático diario",
    links: [
      { href: "https://support.apple.com/es-lamr/108366", label: "Respaldo en iPhone (Apple)" },
      { href: "https://support.google.com/android/answer/2819582?hl=es-419", label: "Copia de seguridad en Android (Google)" },
    ],
  },
];

const warningSignals = [
  {
    signal: "La batería se descarga rápido",
    action: "Mirá la salud de la batería y qué app gasta más",
  },
  {
    signal: "Se calienta con el uso normal",
    action: "Fijate qué apps quedan abiertas en segundo plano y cómo está la batería",
  },
  {
    signal: "Anda lento o se cierran las apps",
    action: "Liberá espacio y actualizá el sistema. Antes de formatear, hacé una copia",
  },
  {
    signal: "Carga mal o se corta la conexión",
    action: "Probá con el cable y el cargador originales. El conector no lo limpies en casa: es fácil doblar los pines",
  },
];

// Precios de lo que se cobra en el taller (Fixbee, agosto a noviembre de 2026):
// no hay abonos mensuales, cada servicio se paga cuando se hace.
const maintenancePlan = [
  {
    title: "Revisión técnica",
    description: "Medimos batería, carga, sensores y consumo, y te decimos qué conviene hacer antes de tocar nada.",
    price: BUSINESS_PROFILE.reviewCost,
  },
  {
    title: "Limpieza y mantenimiento",
    description: "Limpieza interna y del puerto de carga, control de batería y prueba completa. Precio según el equipo, confirmado antes de abrirlo.",
    price: "Desde $25.000",
  },
  {
    title: "Plan para empresas",
    description: "Visitas programadas y un reporte por equipo. Si hay equipos de reemplazo, lo confirmamos en la propuesta.",
    price: "A convenir según flota",
  },
];

const faqMaintenance = [
  {
    question: "¿Cada cuánto tiempo debo hacer mantenimiento preventivo?",
    answer:
      "Cada 6 meses si es tu celular personal. En empresas, cada 3 meses y con un reporte por equipo. Si anda lento, carga mal o se calienta, traelo antes.",
  },
  {
    question: "¿Qué incluye el servicio de limpieza profesional?",
    answer:
      "Abrimos el equipo con protección antiestática (ESD), limpiamos la placa con ultrasonido, sacamos el polvo con aire ionizado y limpiamos el conector Lightning o USB-C con alcohol isopropílico al 99 %. Cambiamos los adhesivos según el modelo y revisamos los componentes bajo microscopio. Abrir o volver a sellar el equipo no garantiza recuperar la resistencia al agua de fábrica.",
  },
  {
    question: "¿El mantenimiento preventivo anula la garantía del fabricante?",
    answer:
      "Si tu equipo tiene garantía de fábrica, consultá sus condiciones antes de autorizar un mantenimiento en un taller independiente.",
  },
  {
    question: "¿Ofrecen planes de mantenimiento para empresas?",
    answer:
      "Sí. El plan depende de cuántos equipos son y de cuánto los necesitan para trabajar. Incluye visitas programadas, un reporte por equipo y consultas por WhatsApp y mail. Los equipos de reemplazo y su costo se confirman en la propuesta.",
  },
  {
    question: "¿Puedo hacer mantenimiento preventivo en casa?",
    answer:
      "Lo básico, sí: limpiarlo por fuera con un paño de microfibra, actualizar el sistema, activar la copia automática y mirar la salud de la batería. Para limpiarlo por dentro, cambiar piezas o revisar la placa, llevalo a un taller: abrirlo en casa puede dañarlo o quitarle resistencia al agua.",
  },
];

export default function PreventiveMaintenanceGuide() {
  return (
    <div className="w-full overflow-x-clip bg-tc-canvas text-tc-silk">
      <ArticleSchema
        title="Mantenimiento Preventivo de Celulares | Team Celular"
        description="Guía completa de mantenimiento preventivo para smartphones: checklist profesional, cuidado de batería, actualización de software y limpieza especializada."
        publishedTime="2024-04-05T00:00:00Z"
        modifiedTime="2026-12-23T00:00:00Z"
        image="https://teamcelular.com/opengraph-image.png"
        url={PAGE_URL}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", url: `${SITE_URL}/` },
          { name: "Guías", url: `${SITE_URL}/guias` },
          { name: "Mantenimiento preventivo", url: PAGE_URL },
        ]}
      />
      <article>
        <header className="tc-section !pb-0 !pt-6">
          <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-2 text-sm text-tc-ash">
            <Link href="/" className="inline-flex min-h-11 items-center hover:text-tc-paper">Inicio</Link>
            <span aria-hidden>/</span>
            <Link href="/guias" className="inline-flex min-h-11 items-center hover:text-tc-paper">Guías</Link>
            <span aria-hidden>/</span>
            <span>Mantenimiento preventivo</span>
          </nav>
          <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
            <div>
              <h1 className="tc-display">Mantenimiento Preventivo de Celulares en CABA</h1>
              <p className="mt-5 max-w-[34rem] text-pretty text-[19px] leading-relaxed text-tc-ash">
                El mantenimiento de un celular incluye limpieza interna, revisión de batería y prueba de carga.
                Conviene una revisión cada 6 meses. En Team Celular, Recoleta y Belgrano, el servicio
                tarda entre 2 y 4 horas.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href="/presupuesto-reparacion#solicitar-presupuesto" className="tc-btn tc-btn-primary">Pedir presupuesto</Link>
                <Link href="/contacto" className="tc-link inline-flex min-h-11 items-center text-[17px]">Ver dónde llevarlo ›</Link>
              </div>
              <div className="mt-6"><GuideByline modifiedTime="2026-12-23T00:00:00Z" tone="light" /></div>
            </div>
            <Image
              src="/images/landings/despiece-smartphone-v3.webp"
              alt="Ilustración de un celular desarmado en capas: pantalla, placa, batería y tapa"
              width={1600} height={1333} priority
              sizes="(min-width: 1200px) 520px, (min-width: 1024px) 44vw, 100vw"
              className="tc-fade-edges w-full object-cover"
            />
          </div>
        </header>

        <section className="tc-section grid gap-8 lg:grid-cols-2 lg:gap-14">
          <h2 className="tc-heading">¿Por qué es importante el mantenimiento preventivo?</h2>
          <div className="tc-body space-y-4">
            <p className="text-[19px] leading-relaxed text-tc-silk">
              Sirve para encontrar una falla cuando todavía es chica: una batería que empieza a hincharse, un puerto con
              pelusa o humedad que no llegó a dañar la placa.
            </p>
            <p>
              Si medimos la batería y la carga, sabés si conviene cambiar una pieza ahora o seguir usándolo. Lo hacemos hace más de 15 años, para particulares y para{" "}
              <Link href="/guias/soporte-empresas-servicio-tecnico" className="tc-link underline underline-offset-4">empresas con flotas</Link>.
            </p>
            <p>
              Con espacio libre, el sistema al día y la batería sana, el equipo anda mejor y después es más fácil de vender.
            </p>
          </div>
        </section>

        <section className="tc-section !pt-0">
          <h2 className="tc-heading max-w-3xl">¿Qué debe incluir el mantenimiento preventivo de un celular?</h2>
          <Rows
            className="mt-10"
            items={maintenanceTips.map(({ title, detail, frequency, links }) => ({
              title,
              note: frequency,
              text: (
                <>
                  <p>{detail}</p>
                  {links && (
                    <p className="mt-2 flex flex-wrap gap-x-6">
                      {links.map((link) => (
                        <a key={link.href} href={link.href} className="tc-link inline-flex min-h-11 items-center underline underline-offset-4">{link.label}</a>
                      ))}
                    </p>
                  )}
                </>
              ),
            }))}
          />
        </section>

        <section className="w-full bg-tc-silk text-tc-charcoal">
          <div className="tc-section grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <div>
              <h2 className="tc-heading !text-tc-charcoal">¿Cuánto cuesta el mantenimiento preventivo de celulares en CABA?</h2>
              <p className="mt-5 max-w-lg text-[19px] leading-[1.42] text-tc-graphite">
                Team Celular, en Recoleta y Belgrano, cobra cada servicio cuando lo hace; para empresas, el plan se arma según la flota.
              </p>
            </div>
            <div className="divide-y divide-tc-line self-start rounded-[28px] bg-tc-paper px-5 sm:px-8">
              {maintenancePlan.map((plan) => (
                <div key={plan.title} className="py-6">
                  <h3 className="text-[19px] font-semibold">{plan.title}</h3>
                  <p className="mt-1 text-[clamp(1.4rem,2.4vw,1.75rem)] font-semibold tabular-nums">{plan.price}</p>
                  <p className="mt-2 text-[16px] leading-relaxed text-tc-graphite">{plan.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="tc-section grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
          <Image
            src="/images/guias/fallas/bateria.webp"
            alt="Ilustración de un celular abierto, con la batería en el centro y la placa arriba"
            width={800} height={600} sizes="(min-width: 1024px) 540px, 100vw"
            className="tc-fade-edges aspect-[4/3] w-full object-cover lg:sticky lg:top-28"
          />
          <div>
            <h2 className="tc-heading">¿Cuándo llevar el celular a revisión técnica?</h2>
            <p className="tc-body mt-4">Con cualquiera de estas señales, revisalo antes de que la falla salga más cara:</p>
            <Rows stacked className="mt-6" items={warningSignals.map(({ signal, action }) => ({ title: signal, text: action }))} />
            <p className="tc-body mt-6">
              Si no prende o se reinicia solo, mirá las condiciones y los plazos de la{" "}
              <Link href="/reparaciones/reparacion-placa-caba" className="tc-link underline underline-offset-4">revisión de placa</Link>.
              Si es un iPhone, tenés los precios en la{" "}
              <Link href="/guias/reparacion-iphone-buenos-aires" className="tc-link underline underline-offset-4">guía de reparación de iPhone</Link>.
            </p>
          </div>
        </section>

        <section className="tc-section grid gap-8 !pt-0 lg:grid-cols-2 lg:gap-14">
          <div>
            <h2 className="tc-heading">¿Cómo hacemos el mantenimiento preventivo en Team Celular?</h2>
            <p className="tc-body mt-5">El procedimiento se define según el modelo y el estado del equipo.</p>
          </div>
          <ol className="tc-body list-decimal space-y-3 pl-6 text-[19px] text-tc-silk marker:text-tc-link">
            <li>Medimos batería, carga, sensores y consumo</li>
            <li>Limpiamos con ultrasonido y aire ionizado</li>
            <li>Revisamos la placa bajo microscopio, de 20x a 45x</li>
            <li>Sacamos fotos de cada etapa</li>
            <li>{WARRANTY_SCOPE_MESSAGE}</li>
          </ol>
        </section>

        <section className="tc-section !pt-0">
          <h2 className="tc-heading">Preguntas frecuentes sobre mantenimiento</h2>
          <Rows className="mt-10" items={faqMaintenance.map(({ question, answer }) => ({ title: question, text: answer }))} />
        </section>

        <div className="tc-section !pt-0"><GuideInterlinkSection currentGuide="/guias/mantenimiento-preventivo-celulares" /></div>

        <ClosingCta title="Traelo antes de que falle" text="Contanos qué modelo tenés y hace cuánto lo usás. Te decimos qué conviene revisar y cuánto sale.">
          <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="guide_next_budget_mantenimiento_preventivo_celulares" ctaLocation="guide_article_interlink" ctaVariant="primary" className="tc-btn tc-btn-primary">
            Pedir presupuesto
          </TrackedCtaLink>
          <BranchWhatsAppButton ctaName="guide_next_whatsapp_mantenimiento_preventivo_celulares" ctaLocation="guide_article_interlink" message="Hola Team Celular, necesito información sobre mantenimiento preventivo. Modelo: __." className="tc-btn tc-btn-ghost">
            Consultar por WhatsApp
          </BranchWhatsAppButton>
        </ClosingCta>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqPageJsonLd(faqMaintenance)) }}
        />
      </article>
    </div>
  );
}
