import { WARRANTY_SCOPE_MESSAGE } from "@/lib/copyStandards";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { getSiteUrl } from "@/lib/seoMetadata";
import { TECHNICAL_AUTHOR, businessId } from "@/lib/businessProfile";
import {
    FaAward,
    FaCertificate,
    FaCheckCircle,
    FaClock,
    FaGlobe,
    FaHandshake,
    FaHeart,
    FaLightbulb,
    FaMapMarkerAlt,
    FaMicroscope,
    FaShieldAlt,
    FaStar,
    FaTools,
    FaUsers,
} from "react-icons/fa";

export const metadata: Metadata = {
    title: "Sobre Team Celular | Laboratorio en Recoleta, CABA",
    description:
        "Team Celular, Paraguay 2451 Recoleta. Laboratorio familiar, 15+ años en reparación de celulares y microelectrónica con presupuesto antes de reparar.",
    keywords: [
        "sobre team celular",
        "empresa familiar reparacion celulares",
        "15 años experiencia técnica",
        "laboratorio microelectronica caba",
        "servicio tecnico certificado",
        "historia team celular",
    ],
    alternates: {
        canonical: "https://teamcelular.com/sobrenosotros",
    },
    openGraph: {
        title: "Sobre Team Celular | Laboratorio de Celulares en Recoleta",
        description:
            "Team Celular, Paraguay 2451 Recoleta CABA. Laboratorio familiar con más de 15 años en reparación de celulares y microelectrónica con presupuesto previo.",
        type: "website",
        url: "https://teamcelular.com/sobrenosotros",
        locale: "es_AR",
        images: [
            {
                url: "https://teamcelular.com/images/empresaFamiliar.webp",
                width: 1200,
                height: 630,
                alt: "Team Celular - Empresa Familiar",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Sobre Team Celular | Laboratorio en Recoleta, CABA",
        description: "Laboratorio familiar en Paraguay 2451 Recoleta. Más de 15 años en reparación de celulares y microelectrónica con presupuesto previo.",
        images: ["https://teamcelular.com/images/empresaFamiliar.webp"],
    },
};

const timeline = [
    {
        year: "2009",
        location: "Venezuela",
        title: "Nuestros comienzos",
        description:
            "Empezamos como un taller familiar especializado en reparación de dispositivos móviles.",
    },
    {
        year: "2012",
        location: "Venezuela",
        title: "Expansión técnica",
        description:
            "Sumamos microelectrónica y reparación a nivel placa para resolver fallas que otros no tomaban.",
    },
    {
        year: "2015",
        location: "Panamá",
        title: "Internacionalizacion",
        description:
            "Abrimos una operación en Panamá y consolidamos metodología y trazabilidad.",
    },
    {
        year: "2018",
        location: "Argentina",
        title: "Llegada a Buenos Aires",
        description:
            "Instalamos nuestro laboratorio principal en Recoleta y profundizamos foco en service premium.",
    },
    {
        year: "2025",
        location: "Recoleta · Belgrano",
        title: "Expansión en CABA",
        description:
            "Con miles de equipos reparados, abrimos segunda sucursal en Belgrano (Amenábar 2032) para cubrir más de CABA con el mismo nivel técnico.",
    },
];

const values = [
    {
        icon: FaAward,
        title: "Diagnóstico antes que cambio",
        description:
            "Medimos y evaluamos antes de recomendar. No cambiamos piezas por descarte.",
    },
    {
        icon: FaLightbulb,
        title: "Equipamiento real de laboratorio",
        description:
            "Microscopios, estaciones de soldadura y herramientas de precisión para trabajo fino.",
    },
    {
        icon: FaHandshake,
        title: "Presupuesto claro antes de avanzar",
        description:
            "Te explicamos la falla, el costo y el riesgo antes de tocar el equipo.",
    },
    {
        icon: FaShieldAlt,
        title: "Cobertura por tipo de reparación",
        description:
            WARRANTY_SCOPE_MESSAGE,
    },
];

const differentiators = [
    {
        icon: FaCertificate,
        title: "Protocolos ESD",
        description: "Proteccion antiestatica y trazabilidad en el banco de trabajo.",
    },
    {
        icon: FaMicroscope,
        title: "Microsoldadura",
        description: "Placa, pin de carga y flex a nivel componente, bajo microscopio.",
    },
    {
        icon: FaTools,
        title: "Equipamiento profesional",
        description: "Laboratorio preparado para reparaciones finas y controles reales.",
    },
    {
        icon: FaCheckCircle,
        title: "Repuestos de confianza",
        description: "Trabajamos con proveedores certificados y alternativas premium.",
    },
    {
        icon: FaUsers,
        title: "Empresa familiar",
        description: "Trato cercano y seguimiento personalizado en cada caso.",
    },
    {
        icon: FaStar,
        title: "Experiencia internacional",
        description: "Más de 15 años reparando en Venezuela, Panamá y Argentina.",
    },
];

const stats = [
    { icon: FaClock, value: "15+", label: "Años de experiencia" },
    { icon: FaUsers, value: "10.000+", label: "Equipos reparados" },
    { icon: FaGlobe, value: "3", label: "Países" },
    { icon: FaStar, value: "Google", label: "Opiniones de clientes" },
];

export default function SobreNosotrosPage() {
    const SITE_URL = getSiteUrl();

    return (
        <section className="w-full">
            <BreadcrumbJsonLd
                items={[
                    { name: "Inicio", url: `${SITE_URL}/` },
                    { name: "Sobre nosotros", url: `${SITE_URL}/sobrenosotros` },
                ]}
            />
            <div className="mx-auto flex w-full max-w-[100rem] flex-col gap-12 px-4 py-12 sm:px-6 lg:px-8">
                <nav className="flex items-center gap-2 text-sm text-tc-graphite dark:text-tc-ash">
                    <Link href="/" className="transition hover:text-tc-link-ink dark:hover:text-tc-link">
                        Inicio
                    </Link>
                    <span>/</span>
                    <span className="font-semibold text-tc-charcoal dark:text-tc-silk">
                        Sobre nosotros
                    </span>
                </nav>

                <header className="rounded-3xl border border-tc-mist dark:border-tc-graphite/70 bg-tc-paper dark:bg-tc-charcoal p-8 shadow-lg md:p-12">
                    <div className="mx-auto max-w-4xl text-center">
                        <span className="inline-flex rounded-full bg-tc-action/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-tc-link-ink dark:text-tc-link">
                            Empresa familiar
                        </span>
                        <h1 className="mt-6 text-4xl font-black tracking-tight text-tc-charcoal dark:text-tc-silk md:text-5xl">
                            Más de 15 años reparando celulares con criterio
                            técnico y cobertura informada en el presupuesto
                        </h1>
                        <p className="mt-4 text-lg leading-8 text-tc-graphite dark:text-tc-ash">
                            Team Celular es un laboratorio familiar con más de 15 años reparando
                            celulares y microelectrónica, con sucursales en Recoleta (Paraguay 2451) y Belgrano (Amenábar 2032), CABA. La propuesta sigue siendo
                            la misma: diagnóstico honesto, repuestos de calidad y
                            cobertura informada en el presupuesto.
                        </p>
                    </div>

                    <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {stats.map((stat) => {
                            const Icon = stat.icon;
                            return (
                                <article
                                    key={stat.label}
                                    className="rounded-2xl border border-tc-mist dark:border-tc-graphite/70 bg-tc-silk dark:bg-tc-smoke/70 p-6 text-center"
                                >
                                    <Icon className="mx-auto text-3xl text-tc-link-ink dark:text-tc-link" />
                                    <p className="mt-3 text-3xl font-black text-tc-charcoal dark:text-tc-silk">
                                        {stat.value}
                                    </p>
                                    <p className="mt-1 text-sm text-tc-graphite dark:text-tc-ash">
                                        {stat.label}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                </header>

                <section className="relative overflow-hidden rounded-3xl border border-tc-mist dark:border-tc-graphite/70 bg-tc-paper dark:bg-tc-charcoal shadow-lg">
                    <div className="relative h-[360px] w-full md:h-[500px]">
                        <Image
                            src="/images/empresaFamiliar.webp"
                            alt="Team Celular - Empresa familiar"
                            fill
                            className="object-cover"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-tc-canvas/80 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 bg-tc-canvas/80 p-8 text-tc-paper md:p-10">
                            <h2 className="text-3xl font-bold">
                                Una historia de trabajo técnico sostenido
                            </h2>
                            <p className="mt-2 max-w-2xl text-base leading-7 text-tc-silk">
                                Pasamos por distintos mercados y etapas, pero el
                                foco siempre fue el mismo: resolver bien y generar
                                confianza a largo plazo.
                            </p>
                        </div>
                    </div>
                </section>

                <section className="space-y-6">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-tc-charcoal dark:text-tc-silk">
                            Nuestra historia
                        </h2>
                        <p className="mt-2 text-lg text-tc-graphite dark:text-tc-ash">
                            Hitos que marcaron como evoluciono el taller.
                        </p>
                    </div>
                    <div className="grid gap-6 lg:grid-cols-2">
                        {timeline.map((event) => (
                            <article
                                key={`${event.year}-${event.title}`}
                                className="rounded-3xl border border-tc-mist dark:border-tc-graphite/70 bg-tc-paper dark:bg-tc-charcoal p-6 shadow-md"
                            >
                                <div className="flex items-center justify-between gap-4">
                                    <span className="text-3xl font-black text-tc-link-ink dark:text-tc-link">
                                        {event.year}
                                    </span>
                                    <div className="flex items-center gap-2 text-sm text-tc-graphite dark:text-tc-ash">
                                        <FaMapMarkerAlt />
                                        <span>{event.location}</span>
                                    </div>
                                </div>
                                <h3 className="mt-4 text-xl font-bold text-tc-charcoal dark:text-tc-silk">
                                    {event.title}
                                </h3>
                                <p className="mt-3 text-sm leading-6 text-tc-graphite dark:text-tc-ash">
                                    {event.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </section>

                <section
                    id="alejandro-biarrieta"
                    className="scroll-mt-24 rounded-3xl border border-tc-mist bg-tc-paper p-8 shadow-md dark:border-tc-graphite/70 dark:bg-tc-charcoal"
                >
                    <h2 className="text-3xl font-bold text-tc-charcoal dark:text-tc-silk">
                        Quién repara y escribe las guías
                    </h2>
                    <p className="mt-4 text-lg font-semibold text-tc-charcoal dark:text-tc-silk">
                        {TECHNICAL_AUTHOR.name}, {TECHNICAL_AUTHOR.jobTitle.toLowerCase()}
                    </p>
                    <p className="mt-3 leading-7 text-tc-graphite dark:text-tc-ash">
                        {TECHNICAL_AUTHOR.description} Se formó con {TECHNICAL_AUTHOR.training.join(", ")}.
                    </p>
                    <p className="mt-3 leading-7 text-tc-graphite dark:text-tc-ash">
                        Especialidades: {TECHNICAL_AUTHOR.knowsAbout.join(" · ")}. Escribe y revisa las{" "}
                        <Link href="/guias" className="text-tc-link-ink underline underline-offset-4 dark:text-tc-link">
                            guías técnicas
                        </Link>{" "}
                        del sitio.
                    </p>
                    <a
                        href={TECHNICAL_AUTHOR.sameAs[0]}
                        target="_blank"
                        rel="noopener noreferrer me"
                        className="mt-4 inline-flex min-h-11 items-center text-tc-link-ink underline underline-offset-4 dark:text-tc-link"
                    >
                        Perfil en LinkedIn
                    </a>
                </section>

                <section className="space-y-6">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-tc-charcoal dark:text-tc-silk">
                            Nuestros valores
                        </h2>
                        <p className="mt-2 text-lg text-tc-graphite dark:text-tc-ash">
                            Principios que se ven en cada presupuesto y en cada
                            reparación.
                        </p>
                    </div>
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
                        {values.map((value) => {
                            const Icon = value.icon;
                            return (
                                <article
                                    key={value.title}
                                    className="rounded-3xl border border-tc-mist dark:border-tc-graphite/70 bg-tc-paper dark:bg-tc-charcoal p-6 shadow-md"
                                >
                                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-tc-action/10 text-tc-link-ink dark:text-tc-link">
                                        <Icon className="text-2xl" />
                                    </div>
                                    <h3 className="mt-5 text-xl font-bold text-tc-charcoal dark:text-tc-silk">
                                        {value.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-6 text-tc-graphite dark:text-tc-ash">
                                        {value.description}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                </section>

                <section className="space-y-6">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-tc-charcoal dark:text-tc-silk">
                            Por qué elegirnos
                        </h2>
                        <p className="mt-2 text-lg text-tc-graphite dark:text-tc-ash">
                            Lo que hace distinta la experiencia de Team Celular.
                        </p>
                    </div>
                    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                        {differentiators.map((item) => {
                            const Icon = item.icon;
                            return (
                                <article
                                    key={item.title}
                                    className="rounded-3xl border border-tc-mist dark:border-tc-graphite/70 bg-tc-paper dark:bg-tc-charcoal p-6 shadow-md"
                                >
                                    <div className="flex items-start gap-4">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-tc-action/10 text-tc-link-ink dark:text-tc-link">
                                            <Icon className="text-xl" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-tc-charcoal dark:text-tc-silk">
                                                {item.title}
                                            </h3>
                                            <p className="mt-2 text-sm leading-6 text-tc-graphite dark:text-tc-ash">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </section>

                <section className="grid gap-8 md:grid-cols-2">
                    <article className="rounded-3xl border border-tc-action/20 bg-tc-paper dark:bg-tc-charcoal p-8 shadow-md">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-tc-action text-tc-paper">
                                <FaHeart className="text-xl" />
                            </div>
                            <h2 className="text-2xl font-bold text-tc-charcoal dark:text-tc-silk">
                                Nuestra misión
                            </h2>
                        </div>
                        <p className="mt-5 leading-7 text-tc-graphite dark:text-tc-ash">
                            Brindar soluciones técnicas confiables para equipos
                            que la gente necesita recuperar rápido y bien. Nos
                            enfocamos en calidad de ejecucion, claridad comercial
                            y seguimiento real.
                        </p>
                    </article>

                    <article className="rounded-3xl border border-tc-link/20 bg-tc-paper dark:bg-tc-charcoal p-8 shadow-md">
                        <div className="flex items-center gap-3">
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-tc-action text-tc-paper">
                                <FaGlobe className="text-xl" />
                            </div>
                            <h2 className="text-2xl font-bold text-tc-charcoal dark:text-tc-silk">
                                Nuestra visión
                            </h2>
                        </div>
                        <p className="mt-5 leading-7 text-tc-graphite dark:text-tc-ash">
                            Ser referencia en soluciones técnicas para celulares,
                            microelectrónica y soporte especializado en Buenos
                            Aires, con una experiencia sobria, confiable y medible.
                        </p>
                    </article>
                </section>

                <section className="rounded-3xl border border-tc-mist dark:border-tc-graphite/70 bg-tc-paper dark:bg-tc-charcoal p-10 text-center shadow-lg">
                    <h2 className="text-3xl font-bold text-tc-charcoal dark:text-tc-silk">
                        Queres conocer nuestro laboratorio?
                    </h2>
                    <p className="mx-auto mt-4 max-w-2xl text-lg leading-8 text-tc-graphite dark:text-tc-ash">
                        Dos laboratorios en CABA: Recoleta (Paraguay 2451) y Belgrano (Amenábar 2032). Vení cuando quieras y te mostramos cómo trabajamos.
                    </p>
                    <div className="mt-6 flex flex-wrap justify-center gap-4">
                        <Link
                            href="/contacto"
                            className="inline-flex min-h-12 items-center justify-center rounded-full bg-tc-action px-6 py-3 text-sm font-semibold text-tc-paper shadow-lg transition hover:bg-tc-action-hover"
                        >
                            Visitanos
                        </Link>
                        <Link
                            href="/presupuesto-reparacion"
                            className="inline-flex min-h-12 items-center justify-center rounded-full border border-tc-link px-6 py-3 text-sm font-semibold text-tc-link transition hover:bg-tc-link/10"
                        >
                            Solicitar presupuesto
                        </Link>
                        <Link
                            href="/guias"
                            className="inline-flex min-h-12 items-center justify-center rounded-full border border-tc-action px-6 py-3 text-sm font-semibold text-tc-link-ink dark:text-tc-link transition hover:bg-tc-action/10"
                        >
                            Ver guías técnicas
                        </Link>
                    </div>
                </section>

                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify({
                            "@context": "https://schema.org",
                            "@type": "AboutPage",
                            name: "Sobre Nosotros - Team Celular",
                            description:
                                "Historia y valores de Team Celular, empresa familiar con más de 15 años de experiencia en reparación de dispositivos móviles",
                            url: "https://teamcelular.com/sobrenosotros",
                            mainEntity: {
                                "@type": "Organization",
                                "@id": businessId("organization"),
                                name: "Team Celular",
                                foundingDate: "2009",
                                // Venezuela y Panamá son historia de la empresa: hoy opera solo en Argentina.
                                description:
                                    "Empresa familiar especializada en reparación de celulares y microelectrónica, con dos talleres en CABA, Argentina",
                                location: [
                                    {
                                        "@type": "Place",
                                        name: "Team Celular Recoleta",
                                        address: {
                                            "@type": "PostalAddress",
                                            streetAddress: "Paraguay 2451",
                                            addressLocality: "Ciudad Autónoma de Buenos Aires",
                                            addressRegion: "CABA",
                                            addressCountry: "AR",
                                        },
                                    },
                                    {
                                        "@type": "Place",
                                        name: "Team Celular Belgrano",
                                        address: {
                                            "@type": "PostalAddress",
                                            streetAddress: "Amenábar 2032",
                                            addressLocality: "Ciudad Autónoma de Buenos Aires",
                                            addressRegion: "CABA",
                                            addressCountry: "AR",
                                        },
                                    },
                                ],
                                areaServed: [{ "@type": "Country", name: "Argentina" }],
                            },
                        }),
                    }}
                />
            </div>
        </section>
    );
}

