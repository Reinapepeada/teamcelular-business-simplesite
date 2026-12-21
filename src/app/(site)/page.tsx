import Image from "next/image";
import Link from "next/link";
import { FPC_GUIDE } from "@/lib/fpcGuide";
import { BatteryIcon, ChargePortIcon, InspectIcon, ScreenIcon, ScrewdriverIcon, ShopIcon, WarrantyIcon } from "@/components/icons/RepairIcons";
import BannerHome from "@/components/banners/BannerHome";
import AnimatedIsotipo from "@/components/brand/AnimatedIsotipo";
import PlayOnView from "@/components/brand/PlayOnView";
import RepairStoryPhone from "@/components/brand/RepairStoryPhone";
import GoogleReviewsAPI from "@/components/cards/GoogleReviewsAPI";
import KnowledgeGrid from "@/components/cards/KnowledgeGrid";
import LoopVideo from "@/components/cards/LoopVideo";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import BranchWhatsAppButton from "@/components/cro/BranchSelector";
import BranchMap from "@/components/cards/BranchMap";
import { REPAIR_BRANDS } from "@/components/repairs/RepairBrandLinks";
import { BRANCHES, BUSINESS_PROFILE } from "@/lib/businessProfile";
import { WARRANTY_SUMMARY_MESSAGE } from "@/lib/copyStandards";
import { HOME_FAQS as faqs, type HomeFaq } from "@/lib/homeFaqs";
import { buildWebsiteMetadata } from "@/lib/seoMetadata";
import { BRAND_REPAIR_PRICES, PRICES_UPDATED_LABEL, formatArsPrice } from "@/lib/repairPrices";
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
        icon: ScreenIcon,
    },
    {
        title: "Batería",
        description: "Poca autonomía, apagados o temperatura anormal. Primero revisamos el consumo del equipo.",
        href: "/reparaciones/cambio-bateria-caba",
        icon: BatteryIcon,
    },
    {
        title: "Puerto de carga",
        description: "Falso contacto, carga lenta o cable que no reconoce. Evitá forzarlo: puede agravar la falla.",
        href: "/reparaciones/cambio-pin-carga-caba",
        icon: ChargePortIcon,
    },
];

const steps = [
    { Icon: ShopIcon, title: "Traés el equipo", text: `Sin turno. ${BUSINESS_PROFILE.hours.text}.` },
    { Icon: InspectIcon, title: "Lo revisamos", text: "Te decimos qué tiene y cuánto sale antes de arreglarlo." },
    { Icon: ScrewdriverIcon, title: "Lo reparamos", text: "Muchos arreglos salen en el día. El plazo te lo decimos antes." },
    { Icon: WarrantyIcon, title: "Te lo llevás", text: `Con garantía escrita de hasta ${BUSINESS_PROFILE.warrantyDays} días.` },
];

// Cifras fijas y resaltadas: un número que cambia mientras se lee confunde.
function Figure({ children }: { readonly children: React.ReactNode }) {
    return <strong className="font-semibold text-tc-link">{children}</strong>;
}

// Cada pregunta frecuente se responde en el bloque donde aparece la duda, a la vista.
// El FAQPage de arriba lista las mismas preguntas y respuestas.
// swipe: en celular las preguntas van en una fila que se desliza, para no alargar la sección; en compu, lista.
function Answers({ section, light = false, swipe = false, className = "" }: {
    readonly section: HomeFaq["section"] | readonly HomeFaq["section"][];
    readonly light?: boolean;
    readonly swipe?: boolean;
    readonly className?: string;
}) {
    const sections: readonly HomeFaq["section"][] = typeof section === "string" ? [section] : section;
    return (
        <dl className={`${swipe ? "max-lg:-mx-4 max-lg:flex max-lg:snap-x max-lg:snap-mandatory max-lg:scroll-px-4 max-lg:gap-3 max-lg:overflow-x-auto max-lg:px-4 max-lg:pb-3 sm:max-lg:-mx-6 sm:max-lg:scroll-px-6 sm:max-lg:px-6 lg:space-y-5" : "space-y-5"} ${className}`}>
            {sections.flatMap((s) => faqs.filter((faq) => faq.section === s)).map((faq) => (
                <div key={faq.question} id={faq.id} data-faq-index={faqs.indexOf(faq) + 1}
                    className={`scroll-mt-24 ${swipe ? "max-lg:w-[85%] max-lg:max-w-sm max-lg:shrink-0 max-lg:snap-start max-lg:rounded-2xl max-lg:bg-tc-paper max-lg:p-5" : ""}`}>
                    <dt className={`font-display text-[22px] font-semibold leading-tight ${light ? "text-tc-charcoal" : "text-tc-silk"}`}>{faq.question}</dt>
                    <dd className={`mt-1.5 max-w-[65ch] text-[16px] leading-relaxed ${light ? "text-tc-graphite" : "text-tc-ash"}`}>{faq.answer}</dd>
                </div>
            ))}
        </dl>
    );
}

export default function Home() {
    const prices = [
        ["Pantalla iPhone 13", iphone13?.screen ? screenPriceLabel(iphone13) : "Consultar"],
        ["Batería iPhone 13", iphone13?.battery ? `desde ${formatArsPrice(iphone13.battery)}` : "Consultar"],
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

            <section aria-label="Team Celular en números" className="tc-section grid items-center gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
                {/* Corrido a la izquierda en móvil: los pines suman ancho a la izquierda y el cuadrado se veía descentrado. */}
                <div className="relative mx-auto w-44 max-lg:-translate-x-[6%] sm:w-56 lg:w-72">
                    {/* Halo azul fijo detrás del isotipo: brillo sin filtros que repinten en cada cuadro. */}
                    <div aria-hidden className="tc-halo absolute -inset-1/4 rounded-full bg-[radial-gradient(closest-side,rgb(47_107_255/0.45),transparent)]" />
                    <AnimatedIsotipo className="relative h-auto w-full" />
                </div>
                <p className="tc-reveal text-pretty text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.2] text-tc-silk">
                    Hace más de <Figure>15 años</Figure> que reparamos celulares. En el último año entregamos <Figure>7 de cada 10</Figure> pines de carga el mismo día.
                    Y cada arreglo lleva garantía escrita de hasta <Figure>{BUSINESS_PROFILE.warrantyDays} días</Figure>.
                </p>
            </section>

            <section aria-labelledby="repairs-title" className="tc-section">
                <div className="tc-reveal flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                    <h2 id="repairs-title" className="tc-heading max-w-2xl">Pantalla, batería y carga: lo que más nos traen</h2>
                    <Link href="/reparaciones" className="tc-link inline-flex min-h-11 items-center text-[17px]">Todas las reparaciones</Link>
                </div>
                <div className="mt-8 grid items-start gap-7 lg:grid-cols-2 lg:gap-14">
                    <div className="grid gap-2">
                        <Image
                            src="/images/landings/cambio-bateria-concepto-20261220.webp"
                            alt="Ilustración de una batería nueva junto a una hinchada, mientras una espátula despega el adhesivo dentro de un celular abierto"
                            width={1254} height={1254} sizes="(min-width: 1024px) 540px, 100vw"
                            className="tc-fade-edges tc-zoom aspect-square w-full object-cover lg:aspect-[3/2]"
                        />
                        {/* En móvil va una sola imagen para no alargar la sección. */}
                        <Image
                            src="/images/landings/puerto-carga-concepto-20261220.webp"
                            alt="Ilustración de una pinza y un soldador fino sobre el conector de carga USB-C de un celular abierto"
                            width={1254} height={1254} sizes="540px"
                            className="tc-fade-edges tc-zoom hidden aspect-[3/2] w-full object-cover object-[center_65%] lg:block"
                        />
                    </div>
                    <div>
                        <div className="divide-y divide-tc-smoke">
                            {priorityRepairs.map(({ icon: Icon, ...repair }) => (
                                <Link key={repair.href} href={repair.href} className="group grid grid-cols-[auto_1fr] items-start gap-4 py-5">
                                    <Icon className="h-10 w-10 text-tc-link" />
                                    <div>
                                        <h3 className="tc-subheading group-hover:underline">{repair.title}</h3>
                                        <p className="tc-body mt-1">{repair.description}</p>
                                    </div>
                                </Link>
                            ))}
                        </div>
                        <p className="tc-body mt-5 border-t border-tc-smoke pt-5">Si la falla no encaja en ninguna, no adivines: escribinos y la revisamos.</p>
                        <Answers section="reparaciones" className="mt-5" />
                    </div>
                </div>
            </section>

            <section id="precios" aria-labelledby="prices-title" className="w-full scroll-mt-24 bg-tc-silk text-tc-charcoal">
                {/* En celular: precios primero, después las preguntas en fila deslizable y las marcas. En compu, dos columnas. */}
                <div className="tc-section grid gap-6 max-lg:!py-12 lg:grid-cols-2 lg:gap-x-10">
                    <div className="lg:col-start-1 lg:row-start-1">
                        <h2 id="prices-title" className="tc-heading !text-tc-charcoal">¿Cuánto sale reparar un celular en CABA?</h2>
                        <p className="mt-5 max-w-lg text-pretty text-[19px] leading-[1.42] text-tc-graphite">
                            El modelo y el repuesto definen el precio. Te lo confirmamos antes de reparar.
                        </p>
                    </div>
                    <div className="rounded-[28px] bg-tc-paper p-4 sm:p-8 lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:self-center">
                    <dl>
                        {prices.map(([label, value]) => (
                            <div key={label} className="grid grid-cols-[1fr_auto] items-baseline gap-4 border-b border-tc-line py-3 first:pt-0 last:border-0 sm:py-4">
                                <dt className="text-balance text-[16px] text-tc-graphite sm:text-[17px]">{label}</dt>
                                {/* "desde" más chico: deja lugar al rubro para que entre en una línea en el celular. */}
                                <dd className="whitespace-nowrap text-[19px] font-semibold tabular-nums sm:text-[21px]">
                                    {value.startsWith("desde ") ? <><span className="text-[15px] font-normal text-tc-graphite">desde</span> {value.slice(6)}</> : value}
                                </dd>
                            </div>
                        ))}
                    </dl>
                    <p className="mt-4 text-sm leading-6 text-tc-graphite">
                        Precios orientativos en pesos argentinos. iPhone: vigentes a {IPHONE_PRICES_UPDATED}; Samsung y Motorola: al {PRICES_UPDATED_LABEL}.
                    </p>
                    </div>
                    <Answers section={["precios", "revision"]} light swipe className="lg:col-start-1 lg:row-start-2 lg:max-w-lg" />
                    {/* Logo y no palabra, como en el pie: el nombre completo queda en aria-label y title. */}
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 lg:col-start-1 lg:row-start-3">
                        <p className="text-[17px] text-tc-graphite">Precios por marca:</p>
                        {[
                            { slug: "iphone", href: "/guias/reparacion-iphone-buenos-aires#costos-reparacion-iphone", label: "Precios de iPhone por modelo" },
                            { slug: "samsung", href: "/guias/reparacion-samsung-buenos-aires#costos-reparacion-samsung", label: "Precios de pantalla y batería Samsung" },
                            { slug: "motorola", href: "/guias/reparacion-motorola-buenos-aires", label: "Precios de Motorola" },
                        ].map(({ slug, href, label }) => {
                            const Icon = REPAIR_BRANDS.find((brand) => brand.slug === slug)!.Icon;
                            return (
                                <Link key={slug} href={href} aria-label={label} title={label}
                                    className="inline-flex min-h-11 items-center text-tc-charcoal transition-colors hover:text-tc-link-ink">
                                    <Icon aria-hidden viewBox={slug === "samsung" ? "0 9 24 6" : "0 0 24 24"}
                                        className={slug === "samsung" ? "h-5 w-[4.5rem]" : "h-7 w-7"} />
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section aria-labelledby="steps-title" className="tc-section">
                <h2 id="steps-title" className="tc-heading tc-reveal max-w-2xl">Qué pasa con tu celular desde que lo dejás</h2>
                {/* El celular cuenta lo mismo que los pasos y cada paso se enciende cuando la animación llega a él. */}
                <PlayOnView className="tc-story mt-12 grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
                    <RepairStoryPhone />
                    <ol className="grid gap-10">
                        {steps.map(({ Icon, title, text }, i) => (
                            <li key={title} className="tc-story-step relative grid grid-cols-[3.5rem_1fr] items-start gap-x-5">
                                {i < steps.length - 1 && (
                                    <span aria-hidden className="absolute -bottom-8 left-7 top-16 w-0.5 -translate-x-1/2 bg-tc-smoke">
                                        <span className="tc-story-fill block h-full w-full bg-tc-electric" />
                                    </span>
                                )}
                                <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-tc-smoke bg-tc-canvas text-tc-link">
                                    <span aria-hidden className="tc-story-ring absolute -inset-px rounded-full border-2 border-tc-electric bg-tc-electric/15 shadow-[0_0_28px_rgba(47,107,255,0.55)]" />
                                    <Icon className="relative h-9 w-9" />
                                </span>
                                <div className="pt-2.5">
                                    <h3 className="tc-subheading">{title}</h3>
                                    <p className="tc-body mt-1">{text}</p>
                                </div>
                            </li>
                        ))}
                    </ol>
                </PlayOnView>
            </section>

            <section aria-labelledby="process-title" className="tc-section grid items-center gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-start lg:gap-14">
                {/* El video acompaña el texto mientras se lee, en vez de quedar centrado con aire arriba. */}
                <figure className="min-w-0 lg:sticky lg:top-28 lg:col-start-1 lg:row-start-1">
                    <LoopVideo
                        loopSrc="/videos/guias/fpc/resoldadura-conector-fpc-loop.mp4"
                        fullSrc="/videos/guias/fpc/resoldadura-conector-fpc.mp4"
                        poster="/images/guias/fpc/resoldadura-conector-poster.jpg"
                        trackSrc="/videos/guias/fpc/resoldadura-conector-fpc.vtt"
                        label="Resoldadura de un conector bajo microscopio"
                        describedBy="process-caption"
                        playLabel="Ver el video completo"
                    />
                    <figcaption id="process-caption" className="mt-2 text-sm text-tc-ash">El técnico repasa las uniones que fijan el conector a la placa. Video del taller, 50 segundos, sin audio.</figcaption>
                </figure>
                <div className="row-start-1 lg:col-start-2">
                    <h2 id="process-title" className="tc-heading">Una reparación bajo el microscopio</h2>
                    <p className="tc-body mt-4">Cuando un celular pierde contacto entre dos placas, la falla puede estar en el flex o en el conector. Revisamos la pieza y sus soldaduras para saber cuál necesita trabajo.</p>
                    <Link href={FPC_GUIDE.path} className="tc-link mt-3 inline-flex min-h-11 items-center">Ver las fotos y las pruebas del conector</Link>
                    <Answers section="proceso" className="mt-6 border-t border-tc-smoke pt-6" />
                    <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                        <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="home_process_budget" ctaLocation="home_process" ctaVariant="primary" className="tc-btn tc-btn-primary">
                            Contar la falla
                        </TrackedCtaLink>
                        <BranchWhatsAppButton ctaName="home_process_whatsapp" ctaLocation="home_process" message="Hola Team Celular, quiero consultar por una falla." className="tc-link inline-flex min-h-11 items-center text-[17px]">
                            Consultar por WhatsApp
                        </BranchWhatsAppButton>
                    </div>
                </div>
            </section>

            <div id="opiniones" className="tc-section scroll-mt-24 !pt-0">
                <GoogleReviewsAPI />
            </div>

            {/* data-home-branches: el pie oculta sus sucursales en la home, porque acá ya están con los mapas. */}
            <section id="sucursales" data-home-branches aria-labelledby="locations-title" className="tc-section scroll-mt-24">
                <h2 id="locations-title" className="tc-heading">¿Dónde reparar un celular cerca de vos?</h2>
                <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-14">
                    <ul className="divide-y divide-tc-smoke border-y border-tc-smoke lg:order-2">
                        {BRANCHES.map((branch) => (
                            <li key={branch.slug} className="grid gap-4 py-6 sm:grid-cols-[1fr_1.4fr] sm:items-center sm:gap-8">
                                <div>
                                    <p className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-none">{branch.shortName}</p>
                                    <p className="tc-body mt-3">{branch.street}, {branch.neighborhood}.</p>
                                    <Link href={branch.url} className="tc-link mt-1 inline-flex min-h-11 items-center text-[17px]">Cómo llegar</Link>
                                </div>
                                <BranchMap
                                    address={`${branch.street}, ${branch.neighborhood}, CABA`}
                                    name={branch.shortName}
                                    className="!rounded-[20px] !border-0"
                                />
                            </li>
                        ))}
                    </ul>
                    <Answers section="sucursales" />
                </div>
            </section>

            <div className="tc-section !pt-0">
                <KnowledgeGrid />
            </div>

            <section aria-labelledby="final-cta-title" className="tc-section tc-reveal grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
                <Image
                    src="/images/landings/celular-reparado-concepto-20261220.webp"
                    alt="Ilustración de un celular cerrado y encendido sobre la mesa de trabajo, con las herramientas a un costado"
                    width={1254} height={1254} sizes="(min-width: 1024px) 540px, 100vw"
                    className="tc-fade-edges tc-zoom aspect-square w-full object-cover lg:order-2"
                />
                <div>
                <h2 id="final-cta-title" className="tc-heading max-w-3xl">Pedí presupuesto con marca, modelo y falla</h2>
                <p className="tc-body mt-5 max-w-xl">Contanos qué le pasa al equipo. Si tenés una foto, sumala. Respondemos {BUSINESS_PROFILE.responseWindow}.</p>
                <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="home_bottom_budget" ctaLocation="home_bottom" ctaVariant="primary" className="tc-btn tc-btn-primary mt-8">
                    Pedir presupuesto
                </TrackedCtaLink>
                </div>
            </section>
        </div>
    );
}
