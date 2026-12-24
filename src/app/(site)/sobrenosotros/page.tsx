import { WARRANTY_SCOPE_MESSAGE } from "@/lib/copyStandards";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ClosingCta from "@/components/brand/ClosingCta";
import Rows from "@/components/brand/Rows";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { getSiteUrl } from "@/lib/seoMetadata";
import { TECHNICAL_AUTHOR, businessId } from "@/lib/businessProfile";

export const metadata: Metadata = {
    title: "Sobre Team Celular | Laboratorio en Recoleta, CABA",
    description:
        "Team Celular repara celulares y placas hace más de 15 años. Taller familiar con locales en Recoleta (Paraguay 2451) y Belgrano (Amenábar 2032), CABA.",
    keywords: [
        "sobre team celular",
        "empresa familiar reparacion celulares",
        "15 años experiencia técnica",
        "laboratorio microelectronica caba",
        "historia team celular",
    ],
    alternates: {
        canonical: "https://teamcelular.com/sobrenosotros",
    },
    openGraph: {
        title: "Sobre Team Celular | Laboratorio de Celulares en Recoleta",
        description:
            "Team Celular repara celulares y placas hace más de 15 años. Taller familiar con locales en Recoleta (Paraguay 2451) y Belgrano (Amenábar 2032), CABA.",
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
        description: "Team Celular repara celulares y placas hace más de 15 años. Taller familiar con locales en Recoleta (Paraguay 2451) y Belgrano (Amenábar 2032), CABA.",
        images: ["https://teamcelular.com/images/empresaFamiliar.webp"],
    },
};

const timeline = [
    {
        year: "2009",
        location: "Venezuela",
        title: "Nuestros comienzos",
        description:
            "Empezamos arreglando celulares en un taller familiar.",
    },
    {
        year: "2012",
        location: "Venezuela",
        title: "Reparación de placas",
        description:
            "Sumamos microelectrónica para tomar fallas de placa que otros talleres rechazaban.",
    },
    {
        year: "2015",
        location: "Panamá",
        title: "Segundo país",
        description:
            "Abrimos también en Panamá.",
    },
    {
        year: "2018",
        location: "Argentina",
        title: "Llegada a Buenos Aires",
        description:
            "Abrimos el laboratorio de Recoleta, en Paraguay 2451. Sigue siendo el principal.",
    },
    {
        year: "2025",
        location: "Recoleta · Belgrano",
        title: "Segundo taller",
        description:
            "Abrimos la sucursal de Belgrano, en Amenábar 2032.",
    },
];

const values = [
    {
        title: "Medimos antes de cambiar",
        description:
            "Si no carga, primero descartamos el cable y la suciedad del conector. Recién después hablamos de cambiar una pieza.",
    },
    {
        title: "Con qué trabajamos",
        description:
            "Microscopio, estación de soldadura y fuente de laboratorio.",
    },
    {
        title: "Precio antes de reparar",
        description:
            "Te decimos qué tiene, cuánto sale y qué riesgo hay. Si no te cierra, te lo llevás y pagás solo la revisión.",
    },
    {
        title: "Cobertura por tipo de reparación",
        description:
            WARRANTY_SCOPE_MESSAGE,
    },
];

const differentiators = [
    {
        title: "Banco antiestático",
        description: "Trabajamos con protección ESD para que una descarga no dañe la placa.",
    },
    {
        title: "Microsoldadura",
        description: "Reparamos placas, pines de carga y flex bajo microscopio.",
    },
    {
        title: "Repuestos identificados",
        description: "Te decimos qué repuesto es y qué opciones hay para tu modelo antes de colocarlo.",
    },
    {
        title: "Avisos por WhatsApp",
        description: "Te escribimos cuando está listo o si aparece algo que no estaba en el presupuesto.",
    },
];

const stats = [
    { value: "15+", label: "Años de experiencia" },
    { value: "10.000+", label: "Equipos reparados" },
    { value: "2", label: "Talleres en CABA" },
];

export default function SobreNosotrosPage() {
    const SITE_URL = getSiteUrl();

    return (
        <div className="w-full overflow-x-clip bg-tc-canvas text-tc-silk">
            <BreadcrumbJsonLd
                items={[
                    { name: "Inicio", url: `${SITE_URL}/` },
                    { name: "Sobre nosotros", url: `${SITE_URL}/sobrenosotros` },
                ]}
            />
            <header className="tc-section !pb-0 !pt-6">
                <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-2 text-sm text-tc-ash">
                    <Link href="/" className="inline-flex min-h-11 items-center hover:text-tc-paper">Inicio</Link>
                    <span aria-hidden>/</span>
                    <span>Sobre nosotros</span>
                </nav>
                <h1 className="tc-display mt-6 max-w-5xl">
                    Reparamos celulares hace más de 15 años, en Recoleta y Belgrano
                </h1>
                <p className="mt-6 max-w-[42rem] text-pretty text-[19px] leading-relaxed text-tc-ash">
                    Team Celular es un laboratorio familiar con más de 15 años reparando celulares y microelectrónica,
                    con sucursales en Recoleta (Paraguay 2451) y Belgrano (Amenábar 2032), CABA. Primero encontramos la
                    falla, después te pasamos el precio.
                </p>
                <Image
                    src="/images/empresaFamiliar.webp"
                    alt="Las cuatro personas de la familia que lleva Team Celular, en el local"
                    width={1280} height={960} priority
                    sizes="(min-width: 1200px) 1168px, 100vw"
                    className="mt-10 aspect-[4/3] w-full rounded-[28px] object-cover object-[50%_30%] md:aspect-[2/1]"
                />
            </header>

            <dl className="tc-section grid gap-10 sm:grid-cols-3">
                {stats.map((stat) => (
                    <div key={stat.label} className="flex flex-col-reverse justify-end">
                        <dt className="tc-body mt-1">{stat.label}</dt>
                        <dd className="tc-display">{stat.value}</dd>
                    </div>
                ))}
            </dl>

            <section className="tc-section grid gap-8 !pt-0 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
                <div>
                    <h2 className="tc-heading">Nuestra historia</h2>
                    <p className="tc-body mt-5">Empezó en un taller familiar en Venezuela y hoy trabaja en dos barrios de Buenos Aires.</p>
                </div>
                <ol className="divide-y divide-tc-smoke border-y border-tc-smoke">
                    {timeline.map((event) => (
                        <li key={event.year} className="grid gap-2 py-6 sm:grid-cols-[7rem_1fr] sm:gap-8">
                            <p className="tc-subheading tabular-nums">{event.year}</p>
                            <div>
                                <h3 className="tc-subheading">{event.title}</h3>
                                <p className="mt-1 text-[15px] text-tc-link">{event.location}</p>
                                <p className="tc-body mt-2">{event.description}</p>
                            </div>
                        </li>
                    ))}
                </ol>
            </section>

            <section id="alejandro-biarrieta" className="w-full scroll-mt-24 bg-tc-silk text-tc-charcoal">
                <div className="tc-section grid gap-8 lg:grid-cols-2 lg:gap-14">
                    <div>
                        <h2 className="tc-heading !text-tc-charcoal">Quién repara y escribe las guías</h2>
                        <p className="mt-5 text-[19px] font-semibold">
                            {TECHNICAL_AUTHOR.name}, {TECHNICAL_AUTHOR.jobTitle.toLowerCase()}
                        </p>
                    </div>
                    <div className="space-y-4 text-[17px] leading-relaxed text-tc-graphite">
                        <p>{TECHNICAL_AUTHOR.description} Se formó con {TECHNICAL_AUTHOR.training.join(", ")}.</p>
                        <p>
                            Especialidades: {TECHNICAL_AUTHOR.knowsAbout.join(" · ")}. Escribe y revisa las{" "}
                            <Link href="/guias" className="text-tc-link-ink underline underline-offset-4">guías técnicas</Link> del sitio.
                        </p>
                        <p>
                            También atiende en inglés:{" "}
                            <Link href="/en/phone-repair-buenos-aires" hrefLang="en" lang="en" className="text-tc-link-ink underline underline-offset-4">phone repair in Buenos Aires</Link>.
                        </p>
                        <a href={TECHNICAL_AUTHOR.sameAs[0]} target="_blank" rel="noopener noreferrer me" className="inline-flex min-h-11 items-center text-tc-link-ink underline underline-offset-4">
                            Perfil en LinkedIn
                        </a>
                    </div>
                </div>
            </section>

            <section className="tc-section">
                <h2 className="tc-heading">Cómo trabajamos</h2>
                <Rows className="mt-10" items={values.map(({ title, description }) => ({ title, text: description }))} />
            </section>

            <section className="tc-section grid items-start gap-8 !pt-0 lg:grid-cols-2 lg:gap-14">
                <Image
                    src="/images/landings/laboratorio-concepto-20261221.webp"
                    alt="Ilustración de un banco de trabajo con microscopio y estación de soldado"
                    width={1254} height={1254}
                    sizes="(min-width: 1024px) 540px, 100vw"
                    className="tc-fade-edges aspect-square w-full object-cover lg:sticky lg:top-28"
                />
                <div>
                    <h2 className="tc-heading">En el taller</h2>
                    <Rows stacked className="mt-8" items={differentiators.map(({ title, description }) => ({ title, text: description }))} />
                </div>
            </section>

            <ClosingCta title="Vení a conocer el taller" text="Estamos en Recoleta (Paraguay 2451) y Belgrano (Amenábar 2032), de lunes a viernes de 10:30 a 18:00, sin turno.">
                <Link href="/contacto" className="tc-btn tc-btn-primary">Cómo llegar</Link>
                <Link href="/presupuesto-reparacion" className="tc-link inline-flex min-h-11 items-center text-[17px]">Solicitar presupuesto ›</Link>
            </ClosingCta>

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
    );
}

