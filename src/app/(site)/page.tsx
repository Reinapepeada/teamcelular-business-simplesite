import Image from "next/image";
import Link from "next/link";
import { FPC_GUIDE } from "@/lib/fpcGuide";
import { BsArrowRight, BsBatteryHalf, BsLightningCharge, BsPhone } from "react-icons/bs";
import BannerHome from "@/components/banners/BannerHome";
import GoogleReviewsAPI from "@/components/cards/GoogleReviewsAPI";
import KnowledgeGrid from "@/components/cards/KnowledgeGrid";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import BranchWhatsAppButton from "@/components/cro/BranchSelector";
import BranchMap from "@/components/cards/BranchMap";
import RepairFaqList from "@/components/repairs/RepairFaqList";
import ScreenQuoteDetails from "@/components/repairs/ScreenQuoteDetails";
import { BRANCHES, BUSINESS_PROFILE } from "@/lib/businessProfile";
import { REVIEW_COST_MESSAGE, SCREEN_BATTERY_TIMING_MESSAGE, WARRANTY_SUMMARY_MESSAGE } from "@/lib/copyStandards";
import { HOME_FAQS as faqs } from "@/lib/homeFaqs";
import { buildWebsiteMetadata } from "@/lib/seoMetadata";
import { BRAND_REPAIR_PRICES, PLACA_REVISION_PRICE, PRICES_UPDATED_LABEL, formatArsPrice } from "@/lib/repairPrices";
import { IPHONE_MODELS, IPHONE_PRICES_UPDATED, screenPriceLabel } from "@/app/(site)/reparaciones/iphone/iphoneModels";

// Precios citables de la home: salen de las mismas fuentes que las tablas.
const iphone13 = IPHONE_MODELS.find((m) => m.slug === "13");
const samsungA = BRAND_REPAIR_PRICES.samsung[0];
const motoG = BRAND_REPAIR_PRICES.motorola[0];

export const metadata = buildWebsiteMetadata({
    path: "/",
    title: "Reparación de Celulares en CABA | Recoleta y Belgrano",
    description:
        `Reparación de celulares en Recoleta y Belgrano, CABA. Pantalla, batería, carga y placa sin turno. ${WARRANTY_SUMMARY_MESSAGE}.`,
    keywords: [
        "reparacion de celulares Buenos Aires",
        "reparacion de celulares cerca de mi",
        "arreglo de celulares cerca de mi",
        "servicio tecnico celulares CABA",
        "reparacion de notebooks Buenos Aires",
        "gestion de reparaciones celulares y notebooks",
        "servicio tecnico para empresas",
        "control y diagnostico de equipos",
    ],
    // hreflang reciproco con la version en ingles: sin el par, Google no
    // relaciona las dos paginas y ninguna se muestra al publico correcto.
    languages: { "es-AR": "/", en: "/en/phone-repair-buenos-aires", "x-default": "/" },
    openGraphTitle: "Reparación de Celulares en CABA | Team Celular",
    openGraphDescription:
        `Reparación de celulares en Recoleta y Belgrano, CABA. ${WARRANTY_SUMMARY_MESSAGE}.`,
    openGraphImageAlt: "Team Celular — Reparación de celulares en CABA",
    twitterTitle: "Reparación de Celulares en CABA | Team Celular",
    twitterDescription:
        "Recoleta y Belgrano, CABA. Diagnóstico previo. Lun–Vie 10:30–18:00.",
});

const priorityRepairs = [
    {
        title: "Pantalla",
        description: "Vidrio roto, líneas o touch sin respuesta. Confirmamos modelo y calidad de módulo antes de cotizar.",
        href: "/reparaciones/cambio-pantalla-caba",
        icon: BsPhone,
    },
    {
        title: "Batería",
        description: "Poca autonomía, apagados o temperatura anormal. Primero revisamos el consumo del equipo.",
        href: "/reparaciones/cambio-bateria-caba",
        icon: BsBatteryHalf,
    },
    {
        title: "Puerto de carga",
        description: "Falso contacto, carga lenta o cable que no reconoce. Evitá forzarlo: puede agravar la falla.",
        href: "/reparaciones/cambio-pin-carga-caba",
        icon: BsLightningCharge,
    },
];

export default function Home() {
    const prices = [
        ["Pantalla iPhone 13", iphone13?.screen ? screenPriceLabel(iphone13) : "Consultar"],
        ["Batería iPhone 13", iphone13?.battery ? formatArsPrice(iphone13.battery) : "Consultar"],
        ["Pantalla Samsung Galaxy A", `desde ${formatArsPrice(samsungA.from)}`],
        ["Pantalla Motorola Moto G", `desde ${formatArsPrice(motoG.from)}`],
    ];

    return (
        <div className="w-full bg-tc-canvas text-tc-silk">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        "@context": "https://schema.org",
                        "@type": "FAQPage",
                        mainEntity: faqs.map((faq) => ({
                            "@type": "Question",
                            name: faq.question,
                            acceptedAnswer: { "@type": "Answer", text: faq.answer },
                        })),
                    }),
                }}
            />

            <BannerHome />

            <section aria-labelledby="repairs-title" className="tc-section">
                <div className="tc-reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <h2 id="repairs-title" className="tc-heading max-w-2xl">Empezá por lo que le pasa al equipo</h2>
                    <Link href="/reparaciones" className="tc-link inline-flex items-center gap-1 text-[17px]">
                        Todas las reparaciones <BsArrowRight aria-hidden className="text-sm" />
                    </Link>
                </div>
                <p className="tc-body mt-4 max-w-xl">
                    Estas son las consultas más frecuentes. Si la falla no encaja, no adivines: escribinos y la revisamos.
                </p>
                <div className="mt-8 grid items-center gap-7 lg:grid-cols-2 lg:gap-14">
                    <figure>
                        <Image
                            src="/images/taller/pixel-6-pro-cambio-bateria.webp"
                            alt="Pixel 6 Pro abierto en la mesa del taller con la pantalla levantada y la batería retirada"
                            width={1200} height={1296} sizes="(min-width: 1024px) 540px, 100vw"
                            className="aspect-[5/4] w-full rounded-2xl object-cover"
                        />
                        <figcaption className="mt-2 text-sm text-tc-ash">Cambio de batería de un Google Pixel 6 Pro en el taller.</figcaption>
                    </figure>
                    <div className="divide-y divide-tc-smoke">
                        {priorityRepairs.map(({ icon: Icon, ...repair }) => (
                            <Link key={repair.href} href={repair.href} className="group grid grid-cols-[auto_1fr_auto] items-start gap-4 py-5">
                                <Icon className="mt-1 text-2xl text-tc-link" aria-hidden />
                                <div>
                                    <h3 className="tc-subheading group-hover:underline">{repair.title}</h3>
                                    <p className="tc-body mt-1">{repair.description}</p>
                                </div>
                                <BsArrowRight aria-hidden className="mt-2 text-tc-link" />
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <section id="precios" aria-labelledby="prices-title" className="w-full scroll-mt-24 bg-tc-silk text-tc-charcoal">
                <div className="tc-section grid gap-10 lg:grid-cols-2 lg:items-center">
                    <div>
                        <h2 id="prices-title" className="tc-heading !text-tc-charcoal">¿Cuánto sale reparar un celular en CABA?</h2>
                        <p className="mt-5 max-w-lg text-pretty text-[19px] leading-[1.42] text-tc-graphite">
                            El modelo y el repuesto definen el precio. Te lo confirmamos antes de reparar.
                        </p>
                        <p className="mt-3 max-w-lg text-sm leading-6 text-tc-graphite">
                            Precios orientativos en pesos argentinos. iPhone: vigentes a {IPHONE_PRICES_UPDATED}; Samsung y Motorola: al {PRICES_UPDATED_LABEL}.
                        </p>
                        <p className="mt-4 max-w-lg text-[15px] leading-6 text-tc-graphite">{SCREEN_BATTERY_TIMING_MESSAGE}</p>
                        <ScreenQuoteDetails light />
                        <div className="mt-6 flex flex-col gap-2 text-[17px] text-tc-link-ink">
                            <Link href="/guias/reparacion-iphone-buenos-aires#costos-reparacion-iphone" className="hover:underline">Precios de iPhone por modelo ›</Link>
                            <Link href="/guias/reparacion-samsung-buenos-aires#costos-reparacion-samsung" className="hover:underline">Precios de pantalla y batería Samsung ›</Link>
                            <Link href="/guias/reparacion-motorola-buenos-aires" className="hover:underline">Precios de Motorola ›</Link>
                        </div>
                    </div>
                    <div className="rounded-[28px] bg-tc-paper p-5 sm:p-8">
                    <dl>
                        {prices.map(([label, value]) => (
                            <div key={label} className="grid gap-1 border-b border-tc-line py-4 first:pt-0 last:border-0 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-4">
                                <dt className="text-[17px] text-tc-graphite">{label}</dt>
                                <dd className="text-[21px] font-semibold tabular-nums">{value}</dd>
                            </div>
                        ))}
                    </dl>
                    <p className="mt-5 border-t border-tc-line pt-4 text-sm leading-6 text-tc-graphite">Revisión técnica: {BUSINESS_PROFILE.reviewCostRange}. Revisión de placa: {formatArsPrice(PLACA_REVISION_PRICE)}, descontable si se repara. Te informamos el costo antes del ingreso.</p>
                    </div>
                </div>
            </section>

            <section aria-labelledby="process-title" className="tc-section grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
                <figure className="min-w-0 lg:col-start-1 lg:row-start-1">
                    <video controls playsInline preload="none" width={1280} height={720}
                        poster="/images/guias/fpc/resoldadura-conector-poster.jpg"
                        aria-label="Resoldadura de un conector bajo microscopio" aria-describedby="process-caption"
                        className="h-auto w-full rounded-2xl bg-tc-charcoal">
                        <source src="/videos/guias/fpc/resoldadura-conector-fpc.mp4" type="video/mp4" />
                        <track kind="descriptions" src="/videos/guias/fpc/resoldadura-conector-fpc.vtt" srcLang="es" label="Descripción en español" />
                        <a href="/videos/guias/fpc/resoldadura-conector-fpc.mp4">Abrir el video del taller</a>
                    </video>
                    <figcaption id="process-caption" className="mt-2 text-sm text-tc-ash">El técnico repasa las uniones que fijan el conector a la placa. Video del taller, 50 segundos, sin audio.</figcaption>
                </figure>
                <div className="row-start-1 lg:col-start-2">
                    <h2 id="process-title" className="tc-heading">Una reparación bajo el microscopio</h2>
                    <p className="tc-body mt-4">Cuando un celular pierde contacto entre dos placas, la falla puede estar en el flex o en el conector. Revisamos la pieza y sus soldaduras para saber cuál necesita trabajo.</p>
                    <p className="tc-body mt-3">Con el diagnóstico te decimos si conviene reparar la pieza o cambiarla, cuánto sale y qué plazo tiene. Vos decidís si avanzamos. Al entregar el equipo queda registrado el trabajo.</p>
                    <Link href={FPC_GUIDE.path} className="tc-link mt-3 inline-flex min-h-11 items-center gap-2">Ver las fotos y las pruebas del conector <BsArrowRight aria-hidden /></Link>
                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                        <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="home_process_budget" ctaLocation="home_process" ctaVariant="primary" className="tc-btn tc-btn-primary">
                            Contar la falla
                        </TrackedCtaLink>
                        <BranchWhatsAppButton ctaName="home_process_whatsapp" ctaLocation="home_process" message="Hola Team Celular, quiero consultar por una falla." className="tc-link inline-flex min-h-11 items-center gap-1 text-[17px]">
                            Consultar por WhatsApp <BsArrowRight aria-hidden className="text-sm" />
                        </BranchWhatsAppButton>
                    </div>
                </div>
            </section>

            <div id="opiniones" className="tc-section scroll-mt-24 !pt-0">
                <GoogleReviewsAPI />
            </div>

            <section aria-labelledby="faq-title" className="tc-section">
                <h2 id="faq-title" className="tc-heading">Antes de traer el equipo</h2>
                <div className="mt-8">
                    <RepairFaqList items={faqs} />
                </div>
            </section>

            <section id="sucursales" aria-labelledby="locations-title" className="tc-section scroll-mt-24">
                <h2 id="locations-title" className="tc-heading">¿Dónde reparar un celular cerca de vos?</h2>
                <p className="tc-body mt-4">Lunes a viernes de 10:30 a 18:00, sin turno.</p>
                <div className="tc-stagger mt-10 grid gap-5 md:grid-cols-2">
                    {BRANCHES.map((branch) => (
                        <div key={branch.slug} className="tc-card flex flex-col gap-5 !p-3">
                            <BranchMap
                                address={`${branch.street}, ${branch.neighborhood}, CABA`}
                                name={branch.shortName}
                                className="!rounded-[20px] !border-0"
                            />
                            <div className="flex flex-wrap items-center justify-between gap-2 px-4 pb-4">
                                <p className="text-[17px]">
                                    <span className="font-semibold">{branch.shortName}</span>
                                    <span className="text-tc-ash"> — {branch.street}, {branch.neighborhood}.</span>
                                </p>
                                <Link href={branch.url} className="tc-link text-[17px]">Cómo llegar ›</Link>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            <div className="tc-section !pt-0">
                <KnowledgeGrid />
            </div>

            <section aria-labelledby="final-cta-title" className="tc-section tc-reveal text-center">
                <h2 id="final-cta-title" className="tc-heading mx-auto max-w-3xl">Contanos qué le pasa. Te decimos cómo seguir.</h2>
                <p className="tc-body mx-auto mt-5 max-w-xl">Describí la falla con tus palabras y, si podés, sumá una foto. Con la marca y el modelo te indicamos a qué sucursal acercarte. Respondemos {BUSINESS_PROFILE.responseWindow}.</p>
                <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="home_bottom_budget" ctaLocation="home_bottom" ctaVariant="primary" className="tc-btn tc-btn-primary mt-8">
                    Pedir presupuesto
                </TrackedCtaLink>
            </section>
        </div>
    );
}
