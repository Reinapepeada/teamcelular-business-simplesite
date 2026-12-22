import RepairFaqList from "@/components/repairs/RepairFaqList";
import type { ReactNode } from "react";
import Link from "next/link";
import ArticleSchema from "@/components/seo/ArticleSchema";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import GuideByline from "@/components/seo/GuideByline";
import BranchWhatsAppButton from "@/components/cro/BranchSelector";
import ClosingCta from "@/components/brand/ClosingCta";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import { getSiteUrl } from "@/lib/seoMetadata";

export const COMPARISON_DATE = "2026-10-15T00:00:00Z";

export const COMPARISON_LINKS = [
  { href: "/guias/reparacion-pantalla-celular#comparar-pantallas", label: "Pantalla original, OLED o InCell" },
  { href: "/guias/reparar-celular-o-comprar-otro", label: "Reparar o comprar otro celular" },
  { href: "/guias/presupuesto-service-oficial-segunda-opinion", label: "Service oficial o independiente" },
  { href: "/guias/team-celular-vs-gofix-view-phone", label: "Team Celular, GoFix o View Phone" },
];

export function ComparisonTable({ caption, columns, rows }: {
  caption: string;
  columns: string[];
  rows: { label: string; values: ReactNode[] }[];
}) {
  return (
    <>
    <p className="text-sm text-tc-graphite dark:text-tc-ash sm:hidden">Deslizá la tabla hacia los lados para comparar todas las opciones.</p>
    <div role="region" aria-label={caption} tabIndex={0} className="my-6 max-w-full overflow-x-auto rounded-2xl border border-tc-line focus-visible:outline focus-visible:outline-2 focus-visible:outline-tc-link dark:border-tc-paper/20">
      <table className="w-full min-w-[42rem] border-collapse text-left text-sm leading-6">
        <caption className="px-5 py-4 text-left font-semibold text-tc-charcoal dark:text-tc-paper">{caption}</caption>
        <thead className="bg-tc-silk dark:bg-tc-paper/10">
          <tr>{columns.map((column) => <th key={column} scope="col" className="p-4 align-top font-semibold">{column}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-tc-mist dark:divide-tc-paper/15">
          {rows.map((row) => (
            <tr key={row.label}>
              <th scope="row" className="p-4 align-top font-semibold">{row.label}</th>
              {row.values.map((value, index) => <td key={index} className="min-w-44 p-4 align-top">{value}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </>
  );
}

export function ComparisonCta({ guideKey, location }: { guideKey: string; location: string }) {
  return (
    <div className="not-prose my-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName={`comparison_budget_${guideKey}`} ctaLocation={location} ctaVariant="primary" className="tc-btn tc-btn-primary">
        Pedir presupuesto para mi equipo
      </TrackedCtaLink>
      <BranchWhatsAppButton ctaName={`comparison_whatsapp_${guideKey}`} ctaLocation={location} message={`Hola Team Celular, leí la comparativa ${guideKey.replaceAll("_", " ")}. Quiero consultar opciones para mi equipo. Marca y modelo: __. Falla: __.`} className="tc-btn tc-btn-ghost">
        Consultar por WhatsApp
      </BranchWhatsAppButton>
    </div>
  );
}

export default function ComparisonGuidePage({ path, title, description, faq, children, publishedTime = COMPARISON_DATE }: {
  path: string;
  title: string;
  description: string;
  faq: { question: string; answer: string }[];
  children: ReactNode;
  publishedTime?: string;
}) {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}${path}`;
  const guideKey = path.split("/").at(-1)!.replaceAll("-", "_");
  return (
    <div className="w-full bg-tc-paper px-4 py-10 text-tc-graphite dark:bg-tc-canvas dark:text-tc-ash sm:px-6">
      <ArticleSchema title={title} description={description} publishedTime={publishedTime} modifiedTime={COMPARISON_DATE} image={`${siteUrl}/images/reparacion_placa.webp`} url={url} about={[title, "Reparación de celulares en CABA"]} />
      <BreadcrumbJsonLd items={[{ name: "Inicio", url: siteUrl }, { name: "Guías", url: `${siteUrl}/guias` }, { name: title, url }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", "@id": `${url}#faq`, mainEntity: faq.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) }).replace(/</g, "\\u003c") }} />
      <article className="mx-auto max-w-5xl space-y-10">
        <nav aria-label="Ruta de navegación" className="text-sm"><Link href="/">Inicio</Link> / <Link href="/guias">Guías</Link></nav>
        <header className="space-y-5 border-b border-tc-mist pb-10 dark:border-tc-paper/20">
          <p className="tc-eyebrow">Decisiones de reparación · Recoleta y Belgrano, CABA</p>
          <h1 className="tc-display max-w-4xl">{title}</h1>
          <p className="max-w-3xl text-lg leading-8">{description}</p>
          <GuideByline modifiedTime={COMPARISON_DATE} tone="light" />
          <p className="text-sm leading-6">Publicamos esta guía desde Team Celular, un taller independiente. Nuestra participación comercial está identificada en las comparaciones.</p>
          <ComparisonCta guideKey={guideKey} location="comparison_hero" />
        </header>
        <div className="space-y-10 text-base leading-8 [&_h2]:mb-4 [&_h2]:text-[clamp(1.6rem,3.2vw,2.25rem)] [&_h2]:font-semibold [&_h2]:leading-[1.1] [&_h2]:text-tc-silk [&_h3]:mb-2 [&_h3]:mt-6 [&_h3]:text-lg [&_h3]:font-semibold [&_p]:my-4 [&_a:not(.tc-btn)]:text-tc-link-ink [&_a:not(.tc-btn)]:underline [&_a:not(.tc-btn)]:underline-offset-4 dark:[&_a:not(.tc-btn)]:text-tc-link [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:space-y-3 [&_ol]:pl-6">
          {children}
        </div>
        <section id="faq" className="space-y-3">
          <h2 className="tc-heading">Preguntas frecuentes</h2>
          <RepairFaqList items={faq} />
        </section>
        <aside className="border-y border-tc-mist py-8 dark:border-tc-paper/20">
          <h2 className="text-xl font-semibold text-tc-canvas dark:text-tc-paper">Comparativas técnicas para decidir</h2>
          <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3">{COMPARISON_LINKS.filter((item) => !item.href.startsWith(path)).map((item) => <li key={item.href}><Link className="inline-flex min-h-11 items-center text-tc-link-ink underline dark:text-tc-link" href={item.href}>{item.label}</Link></li>)}</ul>
          <p className="mt-5"><Link className="inline-flex min-h-11 items-center text-tc-link-ink underline dark:text-tc-link" href="/reparaciones">Ver servicios de reparación en CABA</Link></p>
        </aside>
      </article>
      <div className="-mx-4 mt-6 sm:-mx-6">
        <ClosingCta title="Contanos qué equipo tenés y qué le pasa" text="Te atendemos en Paraguay 2451, Recoleta, y Amenábar 2032, Belgrano, de lunes a viernes de 10:30 a 18:00.">
          <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName={`comparison_budget_${guideKey}`} ctaLocation="comparison_footer" ctaVariant="primary" className="tc-btn tc-btn-primary">
            Pedir presupuesto para mi equipo
          </TrackedCtaLink>
          <BranchWhatsAppButton ctaName={`comparison_whatsapp_${guideKey}`} ctaLocation="comparison_footer" message={`Hola Team Celular, leí la comparativa ${guideKey.replaceAll("_", " ")}. Quiero consultar opciones para mi equipo. Marca y modelo: __. Falla: __.`} className="tc-btn tc-btn-ghost">
            Consultar por WhatsApp
          </BranchWhatsAppButton>
        </ClosingCta>
      </div>
    </div>
  );
}
