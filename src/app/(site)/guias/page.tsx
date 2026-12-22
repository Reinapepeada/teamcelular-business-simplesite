import Link from "next/link";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import { buildWebsiteMetadata, getSiteUrl } from "@/lib/seoMetadata";
import { ARTICLES, INFO_CATEGORY } from "./articles";
import { FaArrowRight } from "react-icons/fa";
import { ZEKES_GUIDE } from "@/lib/zekesGuide";

const SITE_URL = getSiteUrl();
const PAGE_URL = `${SITE_URL}/guias`;

export const metadata: Metadata = {
  ...buildWebsiteMetadata({
    path: "/guias",
    title: "Guías de Reparación de Celulares en CABA | Team Celular",
    description:
      "Guías de Team Celular con precios por modelo y fallas de pantalla, batería, carga y placa. iPhone, Samsung, Motorola y Xiaomi, escritas en el taller.",
    keywords: [
      "guias reparacion celulares",
      "reparacion iPhone buenos aires",
      "reparacion Samsung galaxy",
      "reparacion Xiaomi redmi poco",
      "cambio bateria celular",
      "cambio pantalla celular",
      "microelectronica moviles",
      "soporte tecnico empresas",
    ],
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    languages: {
      "es-AR": "/guias",
    },
    openGraphTitle: "Guías de Reparación de Celulares en CABA | Team Celular",
    openGraphDescription:
      "Aprende y decide mejor antes de reparar: guias tecnicas reales por marca, falla y nivel de complejidad.",
    openGraphImagePath: "/opengraph-image.png",
    openGraphImageAlt: "Team Celular: guías de reparación de celulares",
    twitterTitle: "Guías de Reparación de Celulares en CABA | Team Celular",
    twitterDescription:
      "Guias claras para iPhone, Samsung y Xiaomi: fallas comunes, criterios tecnicos y siguiente paso recomendado.",
  }),
  authors: [{ name: "Team Celular" }],
  creator: "Team Celular",
  publisher: "Team Celular",
};

export default function GuidesPage() {
  const groups = [
    { id: "por-marca", title: "Por marca", articles: ARTICLES.filter(item => item.category === "Landing por marca") },
    { id: "por-falla", title: "Por falla y tipo de servicio", articles: ARTICLES.filter(item => item.category !== "Landing por marca" && item.category !== INFO_CATEGORY) },
    { id: "accesorios-y-cuidado", title: "Para comprar y cuidar en 2027", articles: ARTICLES.filter(item => item.category === INFO_CATEGORY) },
  ];
  return (
    <div className="mx-auto w-full max-w-[1100px] space-y-10 bg-tc-canvas px-4 py-8 text-tc-silk sm:px-6 sm:py-12">
      <BreadcrumbJsonLd items={[{ name: "Inicio", url: `${SITE_URL}/` }, { name: "Guías", url: PAGE_URL }]} />
      <nav aria-label="Ruta de navegación" className="flex items-center gap-2 text-sm text-tc-ash">
        <Link href="/" className="tc-link inline-flex min-h-11 items-center">Inicio</Link><span aria-hidden>/</span><span aria-current="page">Guías</span>
      </nav>
      <header>
        <h1 className="max-w-[850px] text-balance text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.1] tracking-[-0.025em]">Entendé la falla antes de decidir la reparación.</h1>
        <p className="mt-4 max-w-[65ch] text-[17px] leading-relaxed text-tc-ash">Qué podés revisar, cuándo dejar de usar el equipo y qué datos conviene tener antes de pedir un presupuesto.</p>
        <nav aria-label="Buscar una guía" className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
          <a href="#por-marca" className="tc-link inline-flex min-h-11 items-center">Por marca</a>
          <a href="#por-falla" className="tc-link inline-flex min-h-11 items-center">Por falla</a>
          <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="guides_hero_budget" ctaLocation="guides_hero" ctaVariant="primary" className="tc-link inline-flex min-h-11 items-center">Consultar una falla</TrackedCtaLink>
        </nav>
      </header>

      <div id="guias-destacadas" className="space-y-10 scroll-mt-28">
        {groups.map(group => <section key={group.id} id={group.id} className="scroll-mt-28">
          <h2 className="tc-heading !text-[clamp(1.5rem,3vw,2.25rem)]">{group.title}</h2>
          <ul className="mt-5 grid gap-x-10 md:grid-cols-2">
            {group.articles.map(article => {
              const Icon = article.Icon;
              return <li key={article.href} className="border-t border-tc-smoke py-2">
                <div className="flex items-start gap-4">
                  <Icon aria-hidden className="mt-2 h-6 w-6 shrink-0 text-tc-ash" />
                  <div className="min-w-0">
                    <h3 className="text-[17px] font-semibold leading-snug"><Link href={article.href} className="inline-flex min-h-11 items-center rounded-lg hover:underline underline-offset-4">{article.title}<FaArrowRight aria-hidden className="ml-3 h-4 w-4 shrink-0 text-tc-link" /></Link></h3>
                  </div>
                </div>
              </li>;
            })}
          </ul>
        </section>)}
      </div>
      <nav id="servicios-de-reparacion" aria-label="Servicios de reparación y presupuesto" className="flex scroll-mt-28 flex-wrap items-center gap-x-6 gap-y-2 border-y border-tc-smoke py-4 text-sm">
        <span className="font-semibold">¿Ya sabés qué necesitás?</span>
        <Link href="/reparaciones/cambio-pantalla-caba" className="tc-link inline-flex min-h-11 items-center">Cambio de pantalla</Link>
        <Link href="/reparaciones/cambio-bateria-caba" className="tc-link inline-flex min-h-11 items-center">Cambio de batería</Link>
        <Link href="/reparaciones/cambio-pin-carga-caba" className="tc-link inline-flex min-h-11 items-center">Pin de carga</Link>
      </nav>
      <section className="border-t border-tc-smoke py-6">
        <h2 className="text-2xl font-semibold">¿Necesitás que lo revisemos?</h2>
        <p className="mt-3 max-w-[65ch] text-[17px] leading-relaxed text-tc-ash">Contanos marca, modelo y qué le pasa. Te orientamos para consultar en Recoleta o Belgrano.</p>
        <div className="mt-5 flex flex-wrap items-center gap-5"><Link href="/contacto" className="tc-btn tc-btn-primary">Consultar al taller</Link><Link href="https://wa.me/5491151034595?text=Hola%20Team%20Celular,%20quiero%20asesoria%20tecnica%20para%20reparar%20mi%20celular" className="tc-link inline-flex min-h-11 items-center">WhatsApp directo</Link></div>
      </section>
      <aside aria-labelledby="otras-lecturas" className="border-t border-tc-smoke pt-5 text-sm">
        <h2 id="otras-lecturas" className="font-semibold">Otras lecturas</h2>
        <ul className="mt-2">
          <li><Link href={ZEKES_GUIDE.path} className="tc-link inline-flex min-h-11 items-center underline underline-offset-4">Zeke’s Gadgets, el local con cartel de reparaciones de GTA 6</Link></li>
          <li><Link href="/guias/team-celular-vs-gofix-view-phone" className="tc-link inline-flex min-h-11 items-center underline underline-offset-4">Comparación de talleres: Team Celular, GoFix y View Phone</Link></li>
        </ul>
      </aside>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "CollectionPage", name: "Guias tecnicas de reparacion de celulares",
        description: "Centro de guías técnicas de Team Celular — Paraguay 2451 Recoleta y Amenábar 2032 Belgrano, CABA. Reparación por marca, microelectrónica y soporte corporativo.",
        image: `${SITE_URL}/opengraph-image.png`, provider: { "@id": `${SITE_URL}#organization` },
        hasPart: ARTICLES.map(article => ({ "@type": "Article", headline: article.title, description: article.description, url: `${SITE_URL}${article.href}`, datePublished: article.datePublished, author: { "@type": "Organization", name: "Team Celular" }, keywords: article.keywords.join(", ") })),
      }) }} />
    </div>
  );
}
