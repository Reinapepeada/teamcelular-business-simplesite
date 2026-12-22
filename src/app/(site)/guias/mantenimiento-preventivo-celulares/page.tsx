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
    "Qué incluye un mantenimiento de celular: limpieza con ultrasonido, revisión de batería y placa. Cada cuánto conviene y cuánto dura.",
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
    modifiedTime: "2026-11-25T00:00:00Z",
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
      "Revisá los ciclos de carga cada 3 meses y evitá descensos por debajo del 20%. Si la salud de la batería cae bajo 80%, es momento de programar un reemplazo preventivo para evitar apagones inesperados y pérdida de datos.",
    frequency: "Cada 3 meses",
  },
  {
    title: "Actualizar software y parches de seguridad",
    detail:
      "Instalá las últimas versiones de iOS o Android para prevenir vulnerabilidades de seguridad, mejorar el rendimiento y acceder a nuevas funcionalidades. Las actualizaciones corrigen bugs que pueden afectar la estabilidad del sistema.",
    frequency: "Mensual",
  },
  {
    title: "Limpieza profesional interna y externa",
    detail:
      "Realizamos limpieza interna con aire ionizado, ultrasonido para componentes delicados y reemplazo de adhesivos según el modelo. Abrir o volver a sellar un equipo no garantiza recuperar la resistencia al agua de fábrica.",
    frequency: "Cada 6-12 meses",
  },
  {
    title: "Backup automático y protección de datos",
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
    signal: "Batería que se descarga rápidamente",
    action: "Verificar salud de la batería y apps con alto consumo de energía",
  },
  {
    signal: "Sobrecalentamiento durante uso normal",
    action: "Revisar procesos en segundo plano y estado de la batería",
  },
  {
    signal: "Rendimiento lento o apps que se cierran",
    action: "Liberar almacenamiento, actualizar software o formatear dispositivo",
  },
  {
    signal: "Problemas de carga o conexión inestable",
    action: "Limpiar puerto de carga, verificar cable y adaptador originales",
  },
];

// Precios de lo que se cobra en el taller (Fixbee, agosto a noviembre de 2026):
// no hay abonos mensuales, cada servicio se paga cuando se hace.
const maintenancePlan = [
  {
    title: "Revisión técnica",
    description: "Medimos batería, carga, sensores y consumo, y te decimos qué conviene hacer antes de tocar nada.",
    price: BUSINESS_PROFILE.reviewCostRange,
  },
  {
    title: "Limpieza y mantenimiento",
    description: "Limpieza interna y del puerto de carga, control de batería y prueba completa. Precio según el equipo, confirmado antes de abrirlo.",
    price: "Desde $25.000",
  },
  {
    title: "Plan Corporativo - Flotas de Dispositivos",
    description: "Servicio técnico para empresas con flotas: visitas programadas mensuales, equipos de reemplazo (loaner) y reportes técnicos ejecutivos por dispositivo.",
    price: "A convenir según flota",
  },
];

const faqMaintenance = [
  {
    question: "¿Cada cuánto tiempo debo hacer mantenimiento preventivo?",
    answer:
      "Recomendamos una revisión completa cada 6 meses para usuarios particulares. Para empresas con flotas de dispositivos, sugerimos inspecciones trimestrales con reportes de estado por equipo. Si notás caída de rendimiento, problemas de carga o sobrecalentamiento, agendá una revisión antes del período establecido.",
  },
  {
    question: "¿Qué incluye el servicio de limpieza profesional?",
    answer:
      "Nuestro servicio incluye: apertura del dispositivo en ambiente controlado ESD, limpieza de placa lógica con ultrasonido, remoción de polvo y residuos con aire ionizado, limpieza de conectores (Lightning/USB-C) con IPA 99%, reemplazo de adhesivos según el modelo y verificación de los componentes bajo microscopio. Abrir o volver a sellar el equipo no garantiza recuperar la resistencia al agua de fábrica.",
  },
  {
    question: "¿El mantenimiento preventivo anula la garantía del fabricante?",
    answer:
      "Si tu equipo tiene garantía de fábrica, consultá sus condiciones antes de autorizar un mantenimiento en un taller independiente.",
  },
  {
    question: "¿Ofrecen planes de mantenimiento para empresas?",
    answer:
      "Sí, diseñamos planes corporativos según el tamaño de la flota y la criticidad operativa. Incluimos: visitas programadas mensuales/trimestrales, equipos de reemplazo durante mantenimientos, reportes técnicos con métricas de salud por dispositivo, capacitación de usuarios y soporte prioritario vía WhatsApp Business y email.",
  },
  {
    question: "¿Puedo hacer mantenimiento preventivo en casa?",
    answer:
      "Algunas tareas básicas sí: limpieza externa con paño de microfibra, actualización de software, configuración de backups automáticos y monitoreo de salud de batería desde ajustes del sistema. Para limpieza interna, reemplazo de componentes o diagnóstico de placa, consultá a un servicio técnico: abrir el equipo puede dañarlo o afectar su resistencia al agua.",
  },
];

export default function PreventiveMaintenanceGuide() {
  return (
    <div className="w-full overflow-x-clip bg-tc-canvas text-tc-silk">
      <ArticleSchema
        title="Mantenimiento Preventivo de Celulares | Team Celular"
        description="Guía completa de mantenimiento preventivo para smartphones: checklist profesional, cuidado de batería, actualización de software y limpieza especializada."
        publishedTime="2024-04-05T00:00:00Z"
        modifiedTime="2026-11-25T00:00:00Z"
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
                Team Celular, en Paraguay 2451 Recoleta CABA, realiza mantenimiento
                preventivo de celulares con limpieza interna por ultrasonido,
                diagnóstico técnico y revisión de batería cada 6 meses. Cada servicio
                dura entre 2 y 4 horas.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <Link href="/presupuesto-reparacion#solicitar-presupuesto" className="tc-btn tc-btn-primary">Pedir presupuesto</Link>
                <Link href="/contacto" className="tc-link inline-flex min-h-11 items-center text-[17px]">Ver dónde llevarlo ›</Link>
              </div>
              <div className="mt-6"><GuideByline modifiedTime="2026-11-25T00:00:00Z" tone="light" /></div>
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
              También te ayuda a decidir con datos. Si medimos la batería y la carga, sabés si conviene cambiar una pieza
              ahora o seguir usándolo. Lo hacemos hace más de 15 años, para particulares y para{" "}
              <Link href="/guias/soporte-empresas-servicio-tecnico" className="tc-link underline underline-offset-4">empresas con flotas</Link>.
            </p>
            <p>
              Un equipo con espacio libre, el sistema al día y la batería sana responde mejor. Y si después lo querés
              vender, un celular cuidado y con todo funcionando es más fácil de revender.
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
            <li>Diagnóstico completo con software especializado</li>
            <li>Limpieza con ultrasonido y aire ionizado</li>
            <li>Verificación bajo microscopio 20x-45x</li>
            <li>Reporte fotográfico de cada etapa</li>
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
