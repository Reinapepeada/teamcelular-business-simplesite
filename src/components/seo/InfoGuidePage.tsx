import type { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";
import { BsBoxArrowUpRight } from "react-icons/bs";
import ArticleSchema from "@/components/seo/ArticleSchema";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import GuideByline from "@/components/seo/GuideByline";
import RepairFaqList from "@/components/repairs/RepairFaqList";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import BranchWhatsAppButton from "@/components/cro/BranchSelector";
import { getSiteUrl } from "@/lib/seoMetadata";
import type { InfoGuide } from "@/lib/infoGuides";

/** Sección con ancla: el índice de la guía enlaza a cada `id`. */
export function GuideSection({ id, title, icon, children }: { id: string; title: string; icon?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 space-y-5">
      <h2 className="tc-heading !text-2xl flex items-start gap-3 text-tc-silk">{icon ? <span aria-hidden className="mt-1 shrink-0 text-tc-link">{icon}</span> : null}{title}</h2>
      {children}
    </section>
  );
}

/** Banda clara para datos duros: una por guía, como pide DESIGN.md. */
export function DataBand({ label, title, children }: { label: string; title: string; children: ReactNode }) {
  return (
    <div className="space-y-4 rounded-[28px] bg-tc-silk p-5 text-tc-charcoal sm:p-7 [&_a]:!text-tc-link-ink">
      <p className="text-xs uppercase tracking-[0.12em]">{label}</p>
      <h3 className="text-xl font-semibold leading-tight">{title}</h3>
      {children}
    </div>
  );
}

/** Mención del servicio o de la tienda dentro del texto, sin botón relleno. */
export function ShopNote({ title, children }: { title: string; children: ReactNode }) {
  return (
    <aside className="rounded-[28px] bg-tc-charcoal p-5 sm:p-6">
      <p className="font-semibold text-tc-silk">{title}</p>
      <div className="mt-2 space-y-3 text-[15px]">{children}</div>
    </aside>
  );
}

export default function InfoGuidePage({ guide, eyebrow, lead, keyPoints, toc, faq, links, sources, related, children }: {
  guide: InfoGuide;
  eyebrow: string;
  lead: ReactNode;
  keyPoints: string[];
  toc: { href: string; label: string }[];
  faq: { question: string; answer: string }[];
  /** Páginas oficiales para hacer el trámite o la consulta, no las fuentes del texto. */
  links?: { href: string; label: string; note: string }[];
  sources: { href: string; label: string }[];
  related: { href: string; label: string }[];
  children: ReactNode;
}) {
  const siteUrl = getSiteUrl();
  const url = `${siteUrl}${guide.path}`;
  const guideKey = guide.path.split("/").at(-1)!.replaceAll("-", "_");
  return (
    <article className="mx-auto w-full max-w-[808px] space-y-10 bg-tc-canvas px-4 py-8 text-tc-ash sm:px-6 sm:py-12 [&_p]:leading-7 [&_li]:leading-7 [&_a:not(.tc-btn)]:text-tc-link [&_a:not(.tc-btn)]:underline [&_a:not(.tc-btn)]:underline-offset-4">
      <ArticleSchema title={guide.title} description={guide.description} publishedTime={guide.publishedTime} modifiedTime={guide.publishedTime} image={guide.image ? `${siteUrl}${guide.image.path}` : undefined} url={url} about={[...guide.about]} />
      <BreadcrumbJsonLd items={[{ name: "Inicio", url: `${siteUrl}/` }, { name: "Guías", url: `${siteUrl}/guias` }, { name: guide.label, url }]} />
      <nav aria-label="Ruta de navegación" className="flex flex-wrap items-center gap-2 text-sm text-tc-ash">
        <Link href="/guias" className="inline-flex min-h-11 items-center">Guías</Link>
        <span aria-hidden>/</span><span aria-current="page">{guide.label}</span>
      </nav>
      <header className="space-y-5">
        <p className="tc-eyebrow">{eyebrow}</p>
        <h1 className="text-balance text-[clamp(1.75rem,4.5vw,3rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-tc-silk">{guide.title}</h1>
        <div className="space-y-4 text-[17px] text-tc-silk">{lead}</div>
        <div><GuideByline modifiedTime={guide.publishedTime} /><p className="mt-1 text-xs text-tc-ash">Lectura de {guide.readingTime}</p></div>
      </header>
      {guide.image?.illustrative && (
        <Image
          src={guide.image.path}
          alt={guide.image.alt}
          width={guide.image.width}
          height={guide.image.height}
          sizes="(max-width: 808px) 100vw, 724px"
          className="h-auto w-full rounded-xl"
        />
      )}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
        <p className="text-tc-silk">¿Tu celular ya tiene un problema?</p>
        <BranchWhatsAppButton ctaName={`info_guide_top_whatsapp_${guideKey}`} ctaLocation="info_guide_top" message={`Hola Team Celular, leí la guía «${guide.label}» y tengo una consulta. Marca y modelo: __.`} className="tc-btn tc-btn-primary">Consultar por WhatsApp</BranchWhatsAppButton>
      </div>
      <div className="rounded-[28px] bg-tc-charcoal p-5 sm:p-6">
        <h2 className="text-sm font-semibold text-tc-silk">Si tenés un minuto</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 marker:text-tc-link">
          {keyPoints.map((point) => <li key={point}>{point}</li>)}
        </ul>
        <nav aria-label="En esta guía" className="mt-4 flex flex-wrap gap-x-6 gap-y-1 border-t border-tc-smoke pt-3">
          {toc.map((item) => <a key={item.href} href={item.href} className="inline-flex min-h-11 items-center">{item.label}</a>)}
        </nav>
      </div>
      {children}
      {links ? (
        <section id="enlaces-utiles" className="scroll-mt-24">
          <h2 className="tc-heading !text-2xl text-tc-silk">Enlaces útiles</h2>
          <ul className="mt-5 divide-y divide-tc-smoke border-y border-tc-smoke">
            {links.map((link) => (
              <li key={link.href} className="flex gap-3 py-3">
                <BsBoxArrowUpRight aria-hidden className="mt-2 shrink-0 text-tc-link" />
                <p><a href={link.href} rel="noopener noreferrer">{link.label}</a><span className="block text-sm text-tc-ash">{link.note}</span></p>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <section id="preguntas" className="scroll-mt-24">
        <h2 className="tc-heading !text-2xl text-tc-silk">Preguntas que nos hacen en el mostrador</h2>
        <div className="mt-5"><RepairFaqList items={faq} /></div>
      </section>
      <section className="space-y-3 border-t border-tc-smoke pt-6 text-sm">
        <h2 className="font-semibold text-tc-silk">De dónde salen los datos</h2>
        <ul className="list-disc space-y-1 pl-5">
          {sources.map((source) => <li key={source.href}><a href={source.href} rel="noopener noreferrer">{source.label}</a></li>)}
        </ul>
      </section>
      <footer className="space-y-4 border-t border-tc-smoke pt-6">
        <h2 className="text-xl font-semibold text-tc-silk">¿Tu celular ya tiene un problema?</h2>
        <p>Contanos marca, modelo y qué le pasa. Atendemos en Paraguay 2451, Recoleta, y Amenábar 2032, Belgrano, de lunes a viernes de 10:30 a 18:00.</p>
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName={`info_guide_budget_${guideKey}`} ctaLocation="info_guide_footer" ctaVariant="primary" className="tc-btn tc-btn-primary">Pedir presupuesto</TrackedCtaLink>
          <BranchWhatsAppButton ctaName={`info_guide_whatsapp_${guideKey}`} ctaLocation="info_guide_footer" message={`Hola Team Celular, leí la guía «${guide.label}» y tengo una consulta. Marca y modelo: __.`} className="tc-btn tc-btn-ghost">Consultar por WhatsApp</BranchWhatsAppButton>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-1 text-sm">
          {related.map((item) => <li key={item.href}><Link href={item.href} prefetch={false} className="inline-flex min-h-11 items-center">{item.label}</Link></li>)}
        </ul>
      </footer>
    </article>
  );
}
