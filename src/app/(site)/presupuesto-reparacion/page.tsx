import RepairWorkNotes from "@/components/repairs/RepairWorkNotes";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import RepairsForm from "@/components/forms/RepairsForm";
import BranchWhatsAppButton from "@/components/cro/BranchSelector";
import { BUDGET_RESPONSE_MESSAGE, REVIEW_COST_MESSAGE, SCREEN_BATTERY_TIMING_MESSAGE, WARRANTY_SCOPE_MESSAGE, WARRANTY_SUMMARY_MESSAGE } from "@/lib/copyStandards";
import { buildWebsiteMetadata, getSiteUrl } from "@/lib/seoMetadata";
import GuideByline from "@/components/seo/GuideByline";
import { INFO_GUIDES } from "@/lib/infoGuides";
import { BATTERY_PRICE_FLOOR, BRAND_REPAIR_PRICES, CHARGING_PORT_PRICE, PLACA_REVISION_PRICE, PRICES_UPDATED, formatArsPrice } from "@/lib/repairPrices";
import { FaWhatsapp } from "react-icons/fa";
import { BsCheckCircleFill } from "react-icons/bs";

const SITE_URL = getSiteUrl();
const PAGE_URL = `${SITE_URL}/presupuesto-reparacion`;

export const metadata = buildWebsiteMetadata({
    path: "/presupuesto-reparacion",
    title: "Presupuesto de Reparación de Celulares | Team Celular",
    description:
        `Pedí presupuesto de reparación en CABA. Respondemos por WhatsApp en hasta 2 horas hábiles. ${WARRANTY_SUMMARY_MESSAGE}.`,
    keywords: [
        "presupuesto reparación celulares",
        "servicio técnico celulares buenos aires",
        "presupuesto iphone pantalla",
        "arreglo celular recoleta",
        "microelectronica caba",
        "retiro reparación celulares",
    ],
    languages: {
        "es-AR": "/presupuesto-reparacion",
    },
    openGraphTitle:
        "Presupuesto Reparación Celulares en CABA | Team Celular",
    openGraphDescription:
        `Pedí presupuesto para reparar tu celular en Recoleta o Belgrano. ${WARRANTY_SUMMARY_MESSAGE}.`,
    openGraphImageAlt: "Laboratorio de Team Celular en CABA",
    twitterTitle: "Presupuesto Reparación Celulares CABA | Team Celular",
    twitterDescription:
        "Consultá por WhatsApp: respondemos en hasta 2 horas hábiles. Pantalla, batería, carga y placa en Recoleta y Belgrano.",
});

const workNotes = [
    {
        title: "Tu consulta por WhatsApp",
        description: "Tocás la falla y, si lo sabés, el modelo. Se abre WhatsApp con el mensaje listo.",
    },
    {
        title: "La respuesta del taller",
        description: BUDGET_RESPONSE_MESSAGE,
    },
    {
        title: "Plazo y cobertura en sucursal",
        description:
            `Recoleta (Paraguay 2451) o Belgrano (Amenábar 2032), sin turno. ${SCREEN_BATTERY_TIMING_MESSAGE} Cobertura informada en el presupuesto.`,
    },
];

const stats = [
    { value: "Hasta 2 h hábiles", label: "para responderte" },
    { value: "2-4 h", label: "pantalla con stock; batería en 1-2 h, según diagnóstico" },
    { value: "Por escrito", label: "cobertura en el presupuesto" },
    { value: "15+ años", label: "de trayectoria" },
];

const promises = [
    ["Sin compromiso", "Si no te conviene el precio, no pagás nada por preguntar."],
    ["Sin turno", "Lunes a viernes de 10:30 a 18:00 en las dos sucursales."],
    ["Precio antes de tocarlo", "Nunca intervenimos el equipo sin tu confirmación."],
];

const faqs = [
    {
        question: "¿Cuánto sale arreglar un celular?",
        answer: `Depende del modelo y de la falla. El cambio de pantalla arranca en ${formatArsPrice(BRAND_REPAIR_PRICES.samsung[0].from)}, el de batería en ${formatArsPrice(BATTERY_PRICE_FLOOR)} y el de pin de carga en ${formatArsPrice(CHARGING_PORT_PRICE.from)}.`,
    },
    {
        question: "¿Cuánto demora el presupuesto?",
        answer: BUDGET_RESPONSE_MESSAGE,
    },
    {
        question: "¿La revisión técnica tiene costo?",
        answer: `Sí. ${REVIEW_COST_MESSAGE} La revisión de placa cuesta ${formatArsPrice(PLACA_REVISION_PRICE)}, se cobra aunque no se repare y se descuenta si se repara. Te lo informamos antes de ingresar el equipo.`,
    },
    {
        question: "¿Qué garantía ofrecen?",
        answer: WARRANTY_SCOPE_MESSAGE,
    },
    {
        question: "¿Puedo mandar fotos o videos de la falla?",
        answer: "Sí. Una vez que se abre WhatsApp podés mandar fotos, videos o audios con lo que le pasa al equipo.",
    },
];

export default function PresupuestoReparacionPage() {
    return (
        <section className="w-full">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-6 sm:gap-14 sm:px-6 sm:py-10 lg:px-8">
                <BreadcrumbJsonLd
                    items={[
                        { name: "Inicio", url: `${SITE_URL}/` },
                        { name: "Presupuesto", url: PAGE_URL },
                    ]}
                />

                <nav className="flex items-center gap-2 text-sm text-tc-graphite dark:text-tc-ash">
                    <Link href="/" className="transition hover:text-tc-link-ink dark:hover:text-tc-link">
                        Inicio
                    </Link>
                    <span>/</span>
                    <span className="font-semibold text-tc-charcoal dark:text-tc-silk">Presupuesto</span>
                </nav>

                <header
                    className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-x-12 lg:gap-y-6"
                >
                    <div className="lg:col-start-1">
                        <h1 className="tc-display text-tc-charcoal dark:text-tc-silk">
                            Presupuesto de reparación de celulares en CABA
                        </h1>
                        <p className="mt-4 text-lg leading-8 text-tc-graphite dark:text-tc-ash">
                            Decinos qué le pasa a tu celular. Respondemos por WhatsApp en hasta 2 horas hábiles y confirmamos el precio según el diagnóstico.
                            Team Celular repara en{" "}
                            <strong className="text-tc-charcoal dark:text-tc-silk">Paraguay 2451, Recoleta</strong> y{" "}
                            <strong className="text-tc-charcoal dark:text-tc-silk">Amenábar 2032, Belgrano</strong>.
                        </p>
                        <p className="mt-2 text-tc-graphite dark:text-tc-ash">{WARRANTY_SUMMARY_MESSAGE}.</p>
                    </div>

                    <div className="order-last lg:order-none lg:col-start-1">
                        <ul className="space-y-3">
                            {promises.map(([title, text]) => (
                                <li key={title} className="flex items-start gap-3">
                                    <BsCheckCircleFill
                                        className="mt-1 shrink-0 text-tc-success-ink dark:text-tc-success"
                                        aria-hidden
                                    />
                                    <span className="text-tc-graphite dark:text-tc-ash">
                                        <strong className="text-tc-charcoal dark:text-tc-silk">{title}.</strong> {text}
                                    </span>
                                </li>
                            ))}
                        </ul>
                        <div className="mt-6">
                            <GuideByline modifiedTime={PRICES_UPDATED} tone="light" />
                        </div>
                    </div>

                    <article
                        id="solicitar-presupuesto"
                        className="bg-tc-charcoal scroll-mt-24 rounded-[28px] p-5 lg:col-start-2 lg:row-span-2 lg:row-start-1 sm:p-8">
                        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.14em] text-tc-link-ink dark:text-tc-link">
                            Te toma 20 segundos
                        </p>
                        <RepairsForm />
                    </article>
                </header>

                <dl className="grid grid-cols-2 gap-y-6 border-y border-tc-mist py-6 dark:border-tc-graphite/70 md:grid-cols-4">
                    {stats.map((stat) => (
                        <div key={stat.label} className="flex flex-col-reverse text-center">
                            <dt className="text-sm text-tc-graphite dark:text-tc-ash">{stat.label}</dt>
                            <dd className="text-3xl font-semibold text-tc-charcoal dark:text-tc-silk">{stat.value}</dd>
                        </div>
                    ))}
                </dl>

                <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
                    <h2 className="text-2xl font-semibold text-tc-charcoal dark:text-tc-silk sm:text-3xl">
                        ¿Qué pasa después de pedir el presupuesto?
                    </h2>
                    <RepairWorkNotes notes={workNotes} />
                </section>

                <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
                    <div>
                        <h2 className="text-2xl font-semibold text-tc-charcoal dark:text-tc-silk sm:text-3xl">
                            Preguntas frecuentes
                        </h2>
                        <Link href="/reparaciones/cambio-pantalla-caba" className="tc-link mt-3 inline-flex min-h-11 items-center underline underline-offset-4">
                            Ver cuánto sale arreglar la pantalla
                        </Link>
                        <Link href={INFO_GUIDES.modoReparacion.path} className="tc-link flex min-h-11 w-fit items-center underline underline-offset-4">
                            Cómo dejar el celular sin dar la clave
                        </Link>
                    </div>
                    <div className="divide-y divide-tc-mist dark:divide-tc-graphite/70">
                        {faqs.map((faq) => (
                            <details key={faq.question} className="group py-4 first:pt-0">
                                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-tc-charcoal dark:text-tc-silk">
                                    {faq.question}
                                    <span aria-hidden className="text-xl text-tc-link-ink dark:text-tc-link transition group-open:rotate-45">
                                        +
                                    </span>
                                </summary>
                                <p className="mt-2 text-sm leading-6 text-tc-graphite dark:text-tc-ash">{faq.answer}</p>
                            </details>
                        ))}
                    </div>
                </section>

                <section className="flex flex-col items-start gap-5 rounded-[28px] bg-tc-charcoal p-6 text-tc-paper dark:bg-tc-smoke sm:flex-row sm:items-center sm:justify-between sm:p-10">
                    <div>
                        <h2 className="text-2xl font-semibold sm:text-3xl">¿Preferís escribirnos directo?</h2>
                        <p className="mt-2 text-tc-ash">Mandanos una foto del equipo y te decimos cuánto sale.</p>
                    </div>
                    <BranchWhatsAppButton
                        ctaName="budget_bottom_whatsapp"
                        ctaLocation="presupuesto_bottom"
                        message="Hola! Necesito un presupuesto."
                        className="tc-btn tc-btn-primary shrink-0"
                    >
                        <FaWhatsapp aria-hidden />
                        Escribir por WhatsApp
                    </BranchWhatsAppButton>
                </section>

                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "Service",
                            "@id": `${PAGE_URL}#service`,
                            name: "Presupuesto de reparación de celulares en CABA",
                            serviceType:
                                "Presupuesto y diagnóstico de reparación de celulares",
                            url: PAGE_URL,
                            areaServed: [
                                { "@type": "City", name: "Recoleta" },
                                { "@type": "City", name: "Belgrano" },
                                { "@type": "City", name: "CABA" },
                                { "@type": "City", name: "Buenos Aires" },
                            ],
                            provider: { "@id": `${SITE_URL}#organization` },
                            offers: {
                                "@type": "Offer",
                                priceCurrency: "ARS",
                                availability: "https://schema.org/InStock",
                                url: PAGE_URL,
                                description:
                                    "Revisión técnica arancelada. Rango informado antes del ingreso del equipo.",
                                priceSpecification: {
                                    "@type": "PriceSpecification",
                                    priceCurrency: "ARS",
                                    minPrice: 15000,
                                    maxPrice: 25000,
                                },
                            },
                        }),
                    }}
                />


                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "FAQPage",
                            mainEntity: faqs.map((faq) => ({
                                "@type": "Question",
                                name: faq.question,
                                acceptedAnswer: {
                                    "@type": "Answer",
                                    text: faq.answer,
                                },
                            })),
                        }),
                    }}
                />
            </div>
        </section>
    );
}
