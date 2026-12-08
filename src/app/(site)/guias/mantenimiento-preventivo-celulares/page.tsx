import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  FaBatteryFull,
  FaSync,
  FaSprayCan,
  FaCloud,
  FaTools,
  FaCalendarAlt,
  FaShieldAlt,
  FaCheckCircle,
  FaExclamationTriangle,
  FaTemperatureLow,
  FaClock,
  FaChartLine,
} from "react-icons/fa";
import ArticleSchema from "@/components/seo/ArticleSchema";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import GuideInterlinkSection from "@/components/seo/GuideInterlinkSection";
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
        url: "https://teamcelular.com/images/guias/fallas/placa.webp",
        width: 800,
        height: 600,
        alt: "Inspección de la placa de un celular bajo microscopio",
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
    images: ["https://teamcelular.com/images/guias/fallas/placa.webp"],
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
    Icon: FaBatteryFull,
    frequency: "Cada 3 meses",
  },
  {
    title: "Actualizar software y parches de seguridad",
    detail:
      "Instalá las últimas versiones de iOS o Android para prevenir vulnerabilidades de seguridad, mejorar el rendimiento y acceder a nuevas funcionalidades. Las actualizaciones corrigen bugs que pueden afectar la estabilidad del sistema.",
    Icon: FaSync,
    frequency: "Mensual",
  },
  {
    title: "Limpieza profesional interna y externa",
    detail:
      "Realizamos limpieza interna con aire ionizado, ultrasonido para componentes delicados y reemplazo de adhesivos según el modelo. Abrir o volver a sellar un equipo no garantiza recuperar la resistencia al agua de fábrica.",
    Icon: FaSprayCan,
    frequency: "Cada 6-12 meses",
  },
  {
    title: "Backup automático y protección de datos",
    detail:
      "Configuramos copias de seguridad automáticas en iCloud, Google Drive o soluciones enterprise. Habilitamos autenticación multifactor (2FA) y encriptación para minimizar pérdidas ante robos o fallas.",
    Icon: FaCloud,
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
    Icon: FaBatteryFull,
  },
  {
    signal: "Sobrecalentamiento durante uso normal",
    action: "Revisar procesos en segundo plano y estado de la batería",
    Icon: FaTemperatureLow,
  },
  {
    signal: "Rendimiento lento o apps que se cierran",
    action: "Liberar almacenamiento, actualizar software o formatear dispositivo",
    Icon: FaChartLine,
  },
  {
    signal: "Problemas de carga o conexión inestable",
    action: "Limpiar puerto de carga, verificar cable y adaptador originales",
    Icon: FaExclamationTriangle,
  },
];

// Precios de lo que se cobra en el taller (Fixbee, agosto a noviembre de 2026):
// no hay abonos mensuales, cada servicio se paga cuando se hace.
const maintenancePlan = [
  {
    title: "Revisión técnica",
    description: "Medimos batería, carga, sensores y consumo, y te decimos qué conviene hacer antes de tocar nada.",
    price: BUSINESS_PROFILE.reviewCostRange,
    Icon: FaCalendarAlt,
  },
  {
    title: "Limpieza y mantenimiento",
    description: "Limpieza interna y del puerto de carga, control de batería y prueba completa. Precio según el equipo, confirmado antes de abrirlo.",
    price: "Desde $25.000",
    Icon: FaTools,
  },
  {
    title: "Plan Corporativo - Flotas de Dispositivos",
    description: "Servicio técnico para empresas con flotas: visitas programadas mensuales, equipos de reemplazo (loaner) y reportes técnicos ejecutivos por dispositivo.",
    price: "A convenir según flota",
    Icon: FaShieldAlt,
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
    <div className="flex w-full justify-center px-4 py-8 sm:py-12">
      <ArticleSchema
        title="Mantenimiento Preventivo de Celulares | Team Celular"
        description="Guía completa de mantenimiento preventivo para smartphones: checklist profesional, cuidado de batería, actualización de software y limpieza especializada."
        publishedTime="2024-04-05T00:00:00Z"
        modifiedTime="2026-11-25T00:00:00Z"
        image="https://teamcelular.com/images/guias/fallas/placa.webp"
        url={PAGE_URL}
      />
      <article className="w-full max-w-6xl space-y-16">
        <BreadcrumbJsonLd
          items={[
            { name: "Inicio", url: `${SITE_URL}/` },
            { name: "Guías", url: `${SITE_URL}/guias` },
            { name: "Mantenimiento preventivo", url: PAGE_URL },
          ]}
        />
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-sm text-tc-graphite dark:text-tc-ash">
          <Link href="/" className="hover:text-tc-link-ink dark:hover:text-tc-link transition">
            Inicio
          </Link>
          <span>/</span>
          <Link href="/guias" className="hover:text-tc-link-ink dark:hover:text-tc-link transition">
            Guías
          </Link>
          <span>/</span>
          <span className="text-tc-charcoal dark:text-tc-paper font-semibold">
            Mantenimiento Preventivo
          </span>
        </nav>

        {/* Hero Section */}
        <header className="space-y-6 rounded-2xl border border-tc-paper/15 bg-tc-paper/5 p-6 sm:p-8 dark:border-tc-paper/10 dark:bg-tc-charcoal/30 md:p-10">
          <h1 className="text-[clamp(1.75rem,4.5vw,3rem)] font-semibold tracking-tight text-tc-charcoal dark:text-tc-paper">
            Mantenimiento Preventivo de Celulares en CABA
          </h1>
          <p className="max-w-[65ch] text-lg leading-relaxed text-tc-graphite dark:text-tc-ash">
            Team Celular, en Paraguay 2451 Recoleta CABA, realiza mantenimiento
            preventivo de celulares con limpieza interna por ultrasonido,
            diagnóstico técnico y revisión de batería cada 6 meses. Cada servicio
            dura entre 2 y 4 horas.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contacto"
              className="rounded-full bg-tc-action px-8 py-4 text-lg font-semibold text-tc-paper shadow-lg transition hover:bg-tc-action-hover hover:shadow-xl"
            >
              Agendar servicio preventivo
            </Link>
            <Link
              href="/presupuesto-reparacion"
              className="rounded-full border-2 border-tc-action px-8 py-4 text-lg font-semibold text-tc-link-ink dark:text-tc-link transition hover:bg-tc-action/10"
            >
              Solicitar diagnóstico
            </Link>
          </div>

          <div className="mt-4 flex justify-center">
            <GuideByline modifiedTime="2026-11-25T00:00:00Z" tone="light" />
          </div>
        </header>

        {/* Introducción */}
        <section className="space-y-6 rounded-2xl border border-tc-paper/15 bg-tc-paper/5 p-10 dark:border-tc-paper/10 dark:bg-tc-charcoal/30">
          <h2 className="text-3xl font-bold text-tc-charcoal dark:text-tc-paper">
            ¿Por qué es importante el mantenimiento preventivo?
          </h2>
          <div className="space-y-4 text-lg leading-relaxed text-tc-graphite dark:text-tc-ash">
            <p>
              El mantenimiento preventivo es la estrategia más efectiva para{" "}
              <strong className="text-tc-link-ink dark:text-tc-link">evitar reparaciones costosas</strong> y asegurar que tu smartphone
              rinda al máximo durante toda su vida útil. En <strong>Team Celular</strong> desarrollamos rutinas
              personalizadas basadas en más de 15 años de experiencia atendiendo usuarios particulares y empresas con
              flotas de dispositivos.
            </p>
            <p>
              Un celular bien mantenido puede durar entre <strong className="text-tc-link">4 y 6 años</strong>, mientras
              que uno sin cuidados adecuados suele presentar fallas graves en 18-24 meses. Los principales beneficios del
              mantenimiento preventivo incluyen:
            </p>
            <ul className="ml-6 space-y-2">
              <li className="flex items-start gap-3">
                <FaCheckCircle className="mt-1 text-tc-link-ink dark:text-tc-link flex-shrink-0" />
                <span>
                  <strong>Reducción de costos:</strong> Detectar problemas antes de que se vuelvan críticos puede ahorrarte
                  hasta 70% en reparaciones
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FaCheckCircle className="mt-1 text-tc-link-ink dark:text-tc-link flex-shrink-0" />
                <span>
                  <strong>Mayor rendimiento:</strong> Dispositivos optimizados funcionan 30-40% más rápido y consumen menos batería
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FaCheckCircle className="mt-1 text-tc-link-ink dark:text-tc-link flex-shrink-0" />
                <span>
                  <strong>Protección de datos:</strong> Backups automáticos y actualizaciones de seguridad minimizan riesgos de pérdida
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FaCheckCircle className="mt-1 text-tc-link-ink dark:text-tc-link flex-shrink-0" />
                <span>
                  <strong>Mayor valor de reventa:</strong> Equipos en buen estado conservan hasta 50% más de su valor original
                </span>
              </li>
            </ul>
          </div>
        </section>

        {/* Checklist de Mantenimiento */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-tc-charcoal dark:text-tc-paper">
              ¿Qué debe incluir el mantenimiento preventivo de un celular?
            </h2>
            <p className="mt-3 text-lg text-tc-graphite dark:text-tc-ash">
              Cuatro tareas con frecuencia real para mantener batería, software y conectores en condiciones
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {maintenanceTips.map((tip) => {
              const Icon = tip.Icon;
              return (
                <div
                  key={tip.title}
                  className="group rounded-2xl border border-tc-paper/15 bg-tc-paper/5 p-8 transition hover:-translate-y-1 hover:shadow-xl dark:border-tc-paper/10 dark:bg-tc-charcoal/30"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-tc-action to-tc-action-hover text-3xl text-tc-paper shadow-lg">
                      <Icon />
                    </div>
                    <span className="flex items-center gap-2 rounded-full bg-tc-action px-3 py-1 text-sm font-semibold text-tc-paper">
                      <FaClock />
                      {tip.frequency}
                    </span>
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-tc-link dark:text-tc-link">
                    {tip.title}
                  </h3>
                  <p className="leading-relaxed text-tc-graphite dark:text-tc-ash">
                    {tip.detail}
                  </p>
                  {tip.links && (
                    <div className="mt-3 flex flex-wrap gap-x-4">
                      {tip.links.map((link) => (
                        <a key={link.href} href={link.href} className="tc-link inline-flex min-h-11 items-center underline underline-offset-4">
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Señales de advertencia */}
        <section className="space-y-8 rounded-2xl border border-tc-paper/15 bg-tc-paper/5 p-10 dark:border-tc-paper/10 dark:bg-tc-charcoal/30">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-tc-warning text-3xl text-tc-warning-ink shadow-lg">
              <FaExclamationTriangle />
            </div>
            <h2 className="text-3xl font-bold text-tc-charcoal dark:text-tc-paper">
              ¿Cuándo llevar el celular a revisión técnica?
            </h2>
          </div>
          <p className="text-lg text-tc-graphite dark:text-tc-ash">
            Estos síntomas indican que el equipo necesita diagnóstico antes de que la falla se vuelva más costosa
          </p>
          <div className="grid gap-4 md:grid-cols-2">
            {warningSignals.map((item) => {
              const Icon = item.Icon;
              return (
                <div
                  key={item.signal}
                  className="rounded-xl border border-tc-warning/20 bg-tc-warning/5 p-6 dark:border-tc-warning/30 dark:bg-tc-warning/10"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <Icon className="text-2xl text-tc-warning-ink dark:text-tc-warning" />
                    <h3 className="font-bold text-tc-charcoal dark:text-tc-paper">{item.signal}</h3>
                  </div>
                  <p className="text-sm text-tc-graphite dark:text-tc-ash">
                    <strong className="text-tc-link-ink dark:text-tc-link">Acción recomendada:</strong> {item.action}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Planes de mantenimiento */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-tc-charcoal dark:text-tc-paper">
              ¿Cuánto cuesta el mantenimiento preventivo de celulares en CABA?
            </h2>
            <p className="mt-3 text-lg text-tc-graphite dark:text-tc-ash">
              Team Celular, en Recoleta y Belgrano, cobra cada servicio cuando lo hace; para empresas, el plan se arma según la flota
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {maintenancePlan.map((plan) => {
              const Icon = plan.Icon;
              return (
                <div
                  key={plan.title}
                  className="rounded-2xl border border-tc-paper/15 bg-tc-paper/5 p-8 transition hover:-translate-y-1 hover:shadow-xl dark:border-tc-paper/10 dark:bg-tc-charcoal/30"
                >
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-tc-action/10 text-2xl text-tc-link-ink dark:text-tc-link">
                    <Icon />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-tc-charcoal dark:text-tc-paper">
                    {plan.title}
                  </h3>
                  <p className="mb-4 text-tc-graphite dark:text-tc-ash">{plan.description}</p>
                  <p className="text-2xl font-bold text-tc-link-ink dark:text-tc-link">{plan.price}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Video Section */}
        <section className="overflow-hidden rounded-2xl border border-tc-paper/15 bg-tc-paper/5 dark:border-tc-paper/10 dark:bg-tc-charcoal/30">
          <div className="grid gap-0">
            <div className="order-1 space-y-6 p-10 md:order-2">
              <h2 className="text-3xl font-bold text-tc-charcoal dark:text-tc-paper">
                ¿Cómo hacemos el mantenimiento preventivo en Team Celular?
              </h2>
              <div className="space-y-4 text-lg leading-relaxed text-tc-graphite dark:text-tc-ash">
                <p>
                  En <strong className="text-tc-link-ink dark:text-tc-link">Team Celular</strong> realizamos diagnóstico, limpieza y
                  verificación de componentes. El procedimiento se define según el modelo y el estado del equipo.
                </p>
                <ul className="ml-6 space-y-2 list-disc">
                  <li>Diagnóstico completo con software especializado</li>
                  <li>Limpieza con ultrasonido y aire ionizado</li>
                  <li>Verificación bajo microscopio 20x-45x</li>
                  <li>Reporte fotográfico de cada etapa</li>
                  <li>{WARRANTY_SCOPE_MESSAGE}</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-tc-charcoal dark:text-tc-paper">
              Preguntas frecuentes sobre mantenimiento
            </h2>
            <p className="mt-3 text-lg text-tc-graphite dark:text-tc-ash">
              Respondemos las dudas más comunes de nuestros clientes
            </p>
          </div>
          <div className="space-y-4">
            {faqMaintenance.map((faq, index) => (
              <details
                key={index}
                className="group rounded-2xl border border-tc-paper/15 bg-tc-paper/5 p-6 transition hover:shadow-lg dark:border-tc-paper/10 dark:bg-tc-charcoal/30"
              >
                <summary className="flex min-h-11 items-center cursor-pointer text-lg font-bold text-tc-link group-hover:text-tc-link-ink dark:group-hover:text-tc-link dark:text-tc-link">
                  {faq.question}
                </summary>
                <p className="mt-4 leading-relaxed text-tc-graphite dark:text-tc-ash">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA Final */}
        <section className="rounded-2xl border border-tc-paper/15 bg-gradient-to-br from-tc-action/10 via-tc-paper/5 to-tc-link/10 p-10 text-center dark:border-tc-paper/10 dark:from-tc-charcoal/40 dark:via-tc-charcoal/30 dark:to-tc-charcoal/40 md:p-16">
          <h2 className="mb-6 text-3xl font-bold text-tc-charcoal dark:text-tc-paper">
            Protegé tu inversión con mantenimiento profesional
          </h2>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-tc-graphite dark:text-tc-ash">
            Agendá tu servicio de mantenimiento preventivo y extendé la vida útil de tu smartphone.
            Atención en CABA con más de 15 años de experiencia.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contacto"
              className="rounded-full bg-tc-action px-8 py-4 text-lg font-semibold text-tc-paper shadow-lg transition hover:bg-tc-action-hover"
            >
              Agendar servicio ahora
            </Link>
            <Link
              href="https://wa.me/5491151034595?text=Hola%20Team%20Celular,%20necesito%20información%20sobre%20mantenimiento%20preventivo"
              className="rounded-full border-2 border-tc-link px-8 py-4 text-lg font-semibold text-tc-link transition hover:bg-tc-link/10"
            >
              Consultar por WhatsApp
            </Link>
          </div>
        </section>

        {/* Related Articles */}
        <section className="space-y-6 rounded-2xl border border-tc-paper/15 bg-tc-paper/5 p-10 dark:border-tc-paper/10 dark:bg-tc-charcoal/30">
          <h2 className="text-2xl font-bold text-tc-charcoal dark:text-tc-paper">
            Artículos relacionados
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            <Link
              href="/guias/reparacion-iphone-buenos-aires"
              className="rounded-xl border border-tc-paper/20 bg-tc-paper/10 p-6 transition hover:border-tc-action dark:border-tc-paper/15 dark:bg-tc-charcoal/40"
            >
              <h3 className="mb-2 font-bold text-tc-link-ink dark:text-tc-link">Reparación de iPhone</h3>
              <p className="text-sm text-tc-graphite dark:text-tc-ash">
                Proceso completo de reparación con repuestos originales
              </p>
            </Link>
            <Link
              href="/reparaciones/reparacion-placa-caba"
              className="rounded-xl border border-tc-paper/20 bg-tc-paper/10 p-6 transition hover:border-tc-action dark:border-tc-paper/15 dark:bg-tc-charcoal/40"
            >
              <h3 className="mb-2 font-bold text-tc-link-ink dark:text-tc-link">Revisión de placa</h3>
              <p className="text-sm text-tc-graphite dark:text-tc-ash">
                Si no prende o se reinicia solo: condiciones y plazos
              </p>
            </Link>
            <Link
              href="/guias/soporte-empresas-servicio-tecnico"
              className="rounded-xl border border-tc-paper/20 bg-tc-paper/10 p-6 transition hover:border-tc-action dark:border-tc-paper/15 dark:bg-tc-charcoal/40"
            >
              <h3 className="mb-2 font-bold text-tc-link-ink dark:text-tc-link">Empresas y flotas</h3>
              <p className="text-sm text-tc-graphite dark:text-tc-ash">
                Planes de mantenimiento para empresas con SLA
              </p>
            </Link>
          </div>
        </section>

        <GuideInterlinkSection currentGuide="/guias/mantenimiento-preventivo-celulares" />

        {/* Schema.org structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": faqMaintenance.map((faq) => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": faq.answer,
                },
              })),
            }),
          }}
        />
      </article>
    </div>
  );
}
