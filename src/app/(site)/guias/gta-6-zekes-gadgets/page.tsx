import Image from "next/image";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import { serializeJsonLd } from "@/lib/jsonLd";
import { buildWebsiteMetadata, getSiteUrl } from "@/lib/seoMetadata";
import { ZEKES_GUIDE } from "@/lib/zekesGuide";

const { path, publishedTime } = ZEKES_GUIDE;
const imageDirectory = "/images/guias/zekes-gadgets";
const title = "Zeke’s Gadgets en GTA 6, el local con cartel de reparaciones";
const description = "Encontrá Zeke’s Gadgets en GTA 6, mirá el cartel «We Do Repairs» y aprendé a comprar fundas y escuchar la radio a pie con auriculares.";
const siteUrl = getSiteUrl();
const articleUrl = siteUrl + path;
const ogImage = imageDirectory + "/opengraph.jpg";
const officialVideo = "https://www.youtube.com/watch?v=tJbzMqJGH4k&t=1070s";
const map = "https://gtaforever.com/gta-6/map/electronics/zekes-gadgets/";
const shopGuide = "https://thegameswiki.com/gta6/wiki/zekes-gadgets";
const radioGuide = "https://thegameswiki.com/gta6/wiki/how-to-listen-to-music-outside-your-car";
const license = "https://creativecommons.org/licenses/by/3.0/";

export const metadata = buildWebsiteMetadata({
  path,
  title: title + " | Team Celular",
  description,
  ogType: "article",
  openGraphTitle: "Zeke’s Gadgets, el cartel de reparaciones de GTA 6",
  openGraphImagePath: ogImage,
  openGraphImageAlt: "Zeke’s Gadgets en GTA 6, con el cartel We Do Repairs. Guía de Team Celular.",
});

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  mainEntityOfPage: articleUrl,
  datePublished: publishedTime,
  dateModified: publishedTime,
  inLanguage: "es-AR",
  image: [siteUrl + imageDirectory + "/fachada.webp", siteUrl + ogImage],
  author: { "@type": "Organization", name: "Team Celular", url: siteUrl },
  publisher: { "@type": "Organization", name: "Team Celular", url: siteUrl },
  citation: [officialVideo, map, shopGuide, radioGuide],
};

export default function ZekesGadgetsGuide() {
  return (
    <article className="mx-auto w-full max-w-[1000px] space-y-10 bg-tc-canvas px-4 py-8 text-tc-silk sm:px-6 sm:py-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(articleSchema) }} />
      <BreadcrumbJsonLd items={[
        { name: "Inicio", url: siteUrl },
        { name: "Guías", url: siteUrl + "/guias" },
        { name: "Zeke’s Gadgets en GTA 6", url: articleUrl },
      ]} />

      <header className="space-y-5">
        <Link href="/guias" className="tc-link inline-flex min-h-11 items-center text-sm">← Guías de Team Celular</Link>
        <h1 className="text-balance text-[clamp(1.85rem,5vw,3.5rem)] font-semibold leading-[1.12] tracking-[-0.025em]">{title}</h1>
        <p className="max-w-[70ch] text-lg leading-relaxed text-tc-ash">
          En Hamlet hay una tienda de electrónica de GTA 6 llamada Zeke’s Gadgets. En la vidriera del video oficial se lee
          «We Do Repairs» y aparecen anunciados celulares, cámaras y notebooks. En partida, el local vende fundas y auriculares.
          Ponerte los auriculares te permite escuchar la radio del juego mientras vas a pie.
        </p>
        <p className="text-sm text-tc-ash">Team Celular · <time dateTime={publishedTime}>8 de diciembre de 2026</time></p>
      </header>

      <figure>
        <Image src={imageDirectory + "/fachada.webp"} alt="Fachada amarilla de Zeke’s Gadgets con el cartel azul We Do Repairs sobre la entrada" width={1440} height={810} sizes="(max-width: 640px) calc(100vw - 32px), (max-width: 1000px) calc(100vw - 48px), 952px" preload className="h-auto w-full rounded-xl" />
        <figcaption className="mt-3 text-sm leading-6 text-tc-ash">
          La fachada que muestra Rockstar. En la vidriera también hay un horario de atención y carteles de ofertas.
          {" "}<a href={officialVideo} className="tc-link">An Extended Look, 17:50 · © Rockstar Games</a>.
        </figcaption>
      </figure>

      <section className="max-w-[72ch] space-y-4 leading-relaxed text-tc-ash">
        <h2 className="tc-heading !text-2xl">¿Dónde queda Zeke’s Gadgets?</h2>
        <p>
          Buscá <strong>Excelsior Plaza, en Hamlet</strong>, al norte de Key Lento. El local está sobre Cicada Avenue,
          al sur del Ammu-Nation del pueblo. En el mapa, abrí <strong>Estilo → Electrónica</strong> y buscá el ícono
          naranja de auriculares. Si la zona sigue cubierta, primero pasá por Hamlet para descubrirla.
          {" "}<a href={map} className="tc-link">Ver Zeke’s Gadgets en el mapa de Leonida</a>.
        </p>
        <p>
          El cartel de reparaciones se ve en el video de Rockstar. Los menús de compra documentados muestran accesorios.
          La reparación del celular del personaje queda sin confirmar.
          {" "}<a href={shopGuide} className="tc-link">Ficha del local y menú de compra</a>.
        </p>
      </section>

      <section className="space-y-5">
        <h2 className="tc-heading !text-2xl">¿Qué podés comprar en la tienda?</h2>
        <p className="max-w-[72ch] leading-relaxed text-tc-ash">
          Interactuá con las vitrinas para ver los accesorios. Las fundas cambian el aspecto del teléfono.
          Los auriculares Clef vienen en varios colores y hay opciones de vincha e intraurales.
        </p>
        <div className="grid gap-6 sm:grid-cols-2">
          <figure>
            <Image src={imageDirectory + "/fundas.webp"} alt="Menú Phone Cases de GTA 6 con una funda negra seleccionada y opciones de colores" width={960} height={540} sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1000px) 46vw, 464px" className="h-auto w-full rounded-lg border border-tc-smoke" />
            <figcaption className="mt-2 text-sm leading-6 text-tc-ash">
              Fundas y colores en el menú Phone Cases. Fotograma de <a href="https://www.youtube.com/watch?v=4t4n1Q0yeIg" className="tc-link">Ftug</a>,
              editado por GTA Forever. <a href={license} className="tc-link">CC BY 3.0</a> · © Rockstar Games.
            </figcaption>
          </figure>
          <figure>
            <Image src={imageDirectory + "/auriculares.webp"} alt="Jason probándose unos auriculares blancos de vincha frente a la estantería de Zeke’s Gadgets" width={960} height={540} sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1000px) 46vw, 464px" className="h-auto w-full rounded-lg border border-tc-smoke" />
            <figcaption className="mt-2 text-sm leading-6 text-tc-ash">
              Jason probándose unos Clef de vincha en Zeke’s Gadgets. Fotograma de <a href="https://www.youtube.com/watch?v=SU-rNiXO9lc" className="tc-link">H4Community</a>,
              editado por GTA Forever. <a href={license} className="tc-link">CC BY 3.0</a> · © Rockstar Games.
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="max-w-[72ch] space-y-4 leading-relaxed text-tc-ash">
        <h2 className="tc-heading !text-2xl">¿Cómo escuchás la radio a pie?</h2>
        <ol className="list-decimal space-y-2 pl-6">
          <li>Comprá unos auriculares en la tienda y salí a la calle.</li>
          <li>En PS5, abrí la rueda con L1 y pasá a los objetos con R1. En Xbox, usá LB y RB.</li>
          <li>Seleccioná el ícono de los auriculares y equipalos con ✕ en PS5 o A en Xbox.</li>
          <li>Mantené apretada la flecha izquierda de la cruceta para abrir la radio. Prendela con ✕ o A y cambiá de estación con L1/R1 o LB/RB.</li>
        </ol>
        <p><a href={radioGuide} className="tc-link">Controles y equipamiento en The Games Wiki</a>.</p>
      </section>

      <aside className="space-y-4 border-t border-tc-smoke pt-6">
        <h2 className="tc-heading !text-2xl">Del cartel al banco de trabajo</h2>
        <p className="max-w-[72ch] leading-relaxed text-tc-ash">
          En Team Celular, en Recoleta y Belgrano, revisamos qué pieza falló antes de cotizar. Por ejemplo, un iPhone 16 Pro Max
          que llegó golpeado tenía la pantalla en corto y también un daño en el circuito de imagen. Después de recuperar la imagen,
          pudimos detectar otra falla en la cámara frontal.
          {" "}<Link href="/guias/caso-iphone-16-pro-max-golpe-pantalla-camara" className="tc-link">Leé el caso del laboratorio</Link>.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="zekes_guide_repair_budget" ctaLocation="zekes_guide_end" ctaVariant="primary" className="tc-btn tc-btn-primary">Consultar por mi celular</TrackedCtaLink>
          <Link href="/reparaciones/cambio-pantalla-caba" className="tc-link inline-flex min-h-11 items-center">Cambio de pantalla en CABA</Link>
        </div>
      </aside>
    </article>
  );
}
