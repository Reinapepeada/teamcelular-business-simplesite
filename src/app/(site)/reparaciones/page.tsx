import type { Metadata } from "next";
import Link from "next/link";
import { FaShieldAlt, FaStopwatch, FaTools } from "react-icons/fa";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import { REVIEW_COST_MESSAGE, WARRANTY_SCOPE_MESSAGE, WARRANTY_SUMMARY_MESSAGE } from "@/lib/copyStandards";
import { buildWebsiteMetadata, getSiteUrl } from "@/lib/seoMetadata";
import { IPHONE_MODELS_WITH_PAGE, getIphoneModel } from "./iphone/iphoneModels";

const SITE_URL = getSiteUrl();

const REPAIR_SERVICES = [
  {
    title: "Virus y publicidad invasiva",
    description:
      "Anuncios que tapan la pantalla o apps que no podés borrar. Limpieza conservando tus datos o reinstalación con backup.",
    href: "/reparaciones/eliminar-virus-celular-caba",
  },
  {
    title: "Cambio de batería",
    description:
      "Se descarga al mediodía, se apaga con 20% o está hinchada. En la mayoría de los modelos sale en el día.",
    href: "/reparaciones/cambio-bateria-caba",
  },
  {
    title: "Batería de iPhone",
    description:
      "Precio de cada modelo, del iPhone 11 al 16 Pro Max. Tarda 1 a 2 horas si el repuesto está en stock.",
    href: "/reparaciones/cambio-bateria-iphone-caba",
  },
  {
    title: "Cambio de pantalla",
    description:
      "Vidrio astillado, líneas, manchas o touch que no responde. Cambiamos el módulo completo, nunca solo el vidrio.",
    href: "/reparaciones/cambio-pantalla-caba",
  },
  {
    title: "Pin de carga",
    description:
      "Carga solo si movés el cable, carga lento o no reconoce el cargador. Primero vemos si es el pin o la placa.",
    href: "/reparaciones/cambio-pin-carga-caba",
  },
  {
    title: "Cámara frontal o trasera",
    description:
      "Fotos borrosas, no enfoca, vibra o queda en negro. Cambiamos el módulo o el vidrio del lente.",
    href: "/reparaciones/cambio-camara-caba",
  },
  {
    title: "Micrófono y parlante",
    description:
      "No te escuchan en las llamadas, el audio sale bajo o con ruido. Suele ser flex, módulo o suciedad en la rejilla.",
    href: "/reparaciones/reparacion-audio-celular-caba",
  },
  {
    title: "Celular mojado",
    description:
      "Se cayó al agua o le entró humedad. No lo cargues: traelo apagado y lo abrimos para frenar la corrosión.",
    href: "/reparaciones/recuperacion-celular-mojado-caba",
  },
  {
    title: "Revisión de placa",
    description:
      "No prende, se reinicia solo o quedó en loop. Revisión de placa por $45.000, que se descuenta si se repara.",
    href: "/reparaciones/reparacion-placa-caba",
  },
  {
    title: "Flex y botones",
    description:
      "Botón de encendido o volumen que no responde, flex de carga cortado. Diagnóstico y cambio del flex.",
    href: "/reparaciones/cambio-flex-caba",
  },
  {
    title: "Tapa trasera",
    description:
      "Tapa de vidrio rota o levantada. Si se levantó sola, revisamos la batería antes de cerrar.",
    href: "/reparaciones/cambio-tapa-caba",
  },
  {
    title: "Notebooks y MacBook",
    description:
      "Se calienta, está lenta, no prende o se rompió la bisagra. Limpieza, SSD, Windows y placa en Recoleta.",
    href: "/reparaciones/reparacion-notebook-caba",
  },
  {
    title: "Tablets e iPad",
    description:
      "Vidrio o pantalla rota, batería que no dura o tablet que no carga. Revisión y presupuesto antes de reparar.",
    href: "/reparaciones/reparacion-tablets-caba",
  },
];

const ROUTE_SELECTOR = [
  {
    title: "No sé bien qué tiene",
    description:
      "Contanos qué hace el equipo (o qué dejó de hacer) y te decimos si hace falta revisarlo antes de pasarte un precio.",
    href: "/presupuesto-reparacion#solicitar-presupuesto",
    cta: "Contar qué le pasa",
  },
  {
    title: "No prende o se mojó",
    description:
      "Humedad, reinicios o equipos que no encienden van directo a laboratorio. También hacemos segunda opinión si ya te dijeron que no tiene arreglo.",
    href: "/reparaciones/reparacion-placa-caba",
    cta: "Ver reparación de placa",
  },
  {
    title: "Ya sé qué necesito",
    description:
      "Si tenés marca, modelo y falla, pedí el precio por formulario o WhatsApp y te respondemos en hasta 2 horas hábiles.",
    href: "/presupuesto-reparacion#solicitar-presupuesto",
    cta: "Pedir presupuesto",
  },
];

export const metadata: Metadata = buildWebsiteMetadata({
  path: "/reparaciones",
  title: "Reparaciones de Celular por Tipo de Falla en CABA",
  description:
    `Pantalla, batería, pin de carga y placa en CABA. Consultá tiempos y qué incluye cada reparación. ${WARRANTY_SUMMARY_MESSAGE}.`,
  robots: {
    index: true,
    follow: true,
  },
  languages: {
    "es-AR": "/reparaciones",
  },
  openGraphTitle: "Reparaciones por Tipo de Falla en CABA | Team Celular",
  openGraphDescription:
    `Buscá la falla de tu celular y mirá qué incluye la reparación. ${WARRANTY_SUMMARY_MESSAGE}.`,
  openGraphImageAlt: "Team Celular - Reparaciones en CABA",
  twitterTitle: "Reparaciones por Tipo de Falla en CABA | Team Celular",
  twitterDescription:
    "Pantalla, batería, carga, cámara, audio, mojado y placa.",
});

export default function ReparacionesPage() {
  const whatsappUrl =
    "https://wa.me/5491151034595?text=Hola%21%20Quiero%20pedir%20un%20presupuesto%20de%20reparaci%C3%B3n.";

  return (
    <section className="w-full max-w-6xl px-6 py-14 pb-28 md:px-8 md:pb-20">
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", url: `${SITE_URL}/` },
          { name: "Reparaciones", url: `${SITE_URL}/reparaciones` },
        ]}
      />

      <header className="relative overflow-hidden text-tc-paper py-6 md:py-10">
        <div
          aria-hidden
          className="hidden"
        />
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <h1 className="tc-display mt-4">
            Reparaciones por tipo de falla en CABA
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-tc-ash">
            Team Celular tiene dos talleres en CABA: <strong>Recoleta (Paraguay 2451)</strong> y <strong>Belgrano (Amenábar 2032)</strong>. iPhone,
            Samsung, Motorola, Xiaomi y más marcas con diagnóstico técnico. {WARRANTY_SUMMARY_MESSAGE}. Te detallamos la cobertura en el presupuesto.
          </p>
          <p className="mt-3 text-sm text-tc-ash">
            Si buscás el servicio general, entrá por{" "}
            <Link href="/" className="font-semibold underline underline-offset-4">
              reparación de celulares en CABA
            </Link>
            . Si necesitás segunda opinión o placa compleja, te conviene{" "}
            <Link href="/reparaciones/reparacion-placa-caba" className="font-semibold underline underline-offset-4">
              reparación de placa
            </Link>
            .
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/presupuesto-reparacion#solicitar-presupuesto"
              className="tc-btn tc-btn-primary"
            >
              Pedir presupuesto
            </Link>
            <TrackedCtaLink
              href={whatsappUrl}
              ctaName="reparaciones_hero_whatsapp"
              ctaLocation="reparaciones_hero"
              ctaVariant="whatsapp"
              external
              target="_blank"
              className="tc-btn tc-btn-ghost"
            >
              WhatsApp directo
            </TrackedCtaLink>
            <Link
              href="/sucursales"
              className="tc-btn tc-btn-ghost"
            >
              Ver sucursales
            </Link>
          </div>
        </div>
      </header>

      <section className="bg-tc-charcoal mt-10 divide-y divide-tc-mist rounded-[28px] dark:divide-tc-graphite/60">
        <div className="flex items-start gap-3 p-5">
          <FaTools className="mt-1 shrink-0 text-tc-link-ink dark:text-tc-link" />
          <p className="text-tc-graphite dark:text-tc-ash">
            <strong className="text-tc-charcoal dark:text-tc-silk">Primero confirmamos la falla.</strong>{" "}
            Un celular que no carga puede ser el pin, el flex o la placa; no te
            cobramos un repuesto que no hacía falta.
          </p>
        </div>
        <div className="flex items-start gap-3 p-5">
          <FaStopwatch className="mt-1 shrink-0 text-tc-link-ink dark:text-tc-link" />
          <p className="text-tc-graphite dark:text-tc-ash">
            <strong className="text-tc-charcoal dark:text-tc-silk">¿Cuánto sale revisarlo?</strong>{" "}
            {REVIEW_COST_MESSAGE}
          </p>
        </div>
        <div className="flex items-start gap-3 p-5">
          <FaShieldAlt className="mt-1 shrink-0 text-tc-link-ink dark:text-tc-link" />
          <p className="text-tc-graphite dark:text-tc-ash">
            <strong className="text-tc-charcoal dark:text-tc-silk">Cobertura de la reparación.</strong>{" "}
            {WARRANTY_SCOPE_MESSAGE}
          </p>
        </div>
      </section>

      <section className="bg-tc-charcoal mt-8 rounded-[28px] p-8">
        <h2 className="text-2xl font-semibold text-tc-charcoal dark:text-tc-silk">
          ¿No encontrás tu falla en la lista?
        </h2>
        <p className="mt-2 text-tc-graphite dark:text-tc-ash">
          Pasa seguido: el celular hace algo raro y no sabés a qué servicio
          corresponde. Empezá por acá.
        </p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {ROUTE_SELECTOR.map((item) => (
            <article
              key={item.title}
              className="bg-tc-charcoal rounded-xl p-5"
            >
              <h3 className="text-base font-semibold text-tc-charcoal dark:text-tc-silk">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-tc-graphite dark:text-tc-ash">
                {item.description}
              </p>
              <Link
                href={item.href}
                className="mt-4 inline-flex min-h-11 items-center text-sm font-semibold text-tc-link-ink dark:text-tc-link underline-offset-4 hover:underline"
              >
                {item.cta}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-10" aria-labelledby="reparaciones-iphone-modelos">
        <h2 id="reparaciones-iphone-modelos" className="text-2xl font-semibold text-tc-charcoal dark:text-tc-silk">
          Reparación de iPhone por modelo
        </h2>
        <p className="mt-3 text-tc-graphite dark:text-tc-ash">
          Elegí tu equipo para ver precios de pantalla y batería, qué funciones
          revisar y cómo consultar por otra falla.
        </p>
        <ul className="mt-4 flex flex-wrap gap-3">
          {IPHONE_MODELS_WITH_PAGE.map((slug) => (
            <li key={slug}>
              <Link href={`/reparaciones/iphone/${slug}`} className="tc-btn tc-btn-ghost">
                {getIphoneModel(slug)?.name}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-10 grid gap-6 md:grid-cols-2">
        {REPAIR_SERVICES.map((service) => (
          <Link
            key={service.href}
            href={service.href}
            className="bg-tc-charcoal group rounded-[28px] p-8 transition"
          >
            <h2 className="text-2xl font-semibold text-tc-charcoal transition group-hover:text-tc-link-ink dark:group-hover:text-tc-link dark:text-tc-silk">
              {service.title}
            </h2>
            <p className="mt-3 text-tc-graphite dark:text-tc-ash">{service.description}</p>
            <p className="mt-6 text-sm font-semibold text-tc-link-ink dark:text-tc-link">Ver servicio →</p>
          </Link>
        ))}
      </section>

      <section className="bg-tc-charcoal mt-10 rounded-[28px] p-8 text-center">
        <h2 className="text-2xl font-semibold text-tc-charcoal dark:text-tc-silk">
          ¿Lo querés tener arreglado hoy?
        </h2>
        <p className="mt-3 text-tc-graphite dark:text-tc-ash">
          Mandanos marca, modelo y qué le pasa. Pantalla y batería suelen salir
          en 2 a 4 horas si el repuesto está en stock.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link
            href="/presupuesto-reparacion#solicitar-presupuesto"
            className="tc-btn tc-btn-primary"
          >
            Ir al formulario
          </Link>
          <TrackedCtaLink
            href={whatsappUrl}
            ctaName="reparaciones_bottom_whatsapp"
            ctaLocation="reparaciones_bottom"
            ctaVariant="whatsapp"
            external
            target="_blank"
            className="rounded-full border border-tc-link px-8 py-4 font-semibold text-tc-link transition hover:bg-tc-link/10"
          >
            WhatsApp directo
          </TrackedCtaLink>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            "@id": `${SITE_URL}/reparaciones#collection`,
            name: "Reparaciones de celulares en CABA",
            url: `${SITE_URL}/reparaciones`,
            about: "Reparación de celulares en Ciudad Autónoma de Buenos Aires",
            hasPart: REPAIR_SERVICES.map((s) => ({
              "@type": "WebPage",
              name: s.title,
              url: `${SITE_URL}${s.href}`,
            })),
          }),
        }}
      />
    </section>
  );
}
