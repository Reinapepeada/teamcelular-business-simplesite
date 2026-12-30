import Image from "next/image";
import Link from "next/link";
import { BsWhatsapp } from "react-icons/bs";
import { FaRegCalendarCheck } from "react-icons/fa";
import HeroReviews from "@/components/banners/HeroReviews";
import AnimatedIsotipo from "@/components/brand/AnimatedIsotipo";
import GlassScreen from "@/components/brand/GlassScreen";
import BranchMaps from "@/components/cards/BranchMaps";
import GoogleReviewsAPI from "@/components/cards/GoogleReviewsAPI";
import BranchWhatsAppButton from "@/components/cro/BranchSelector";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import { InspectIcon, BatteryIcon, WarrantyIcon } from "@/components/icons/RepairIcons";
import RepairBrandLinks from "@/components/repairs/RepairBrandLinks";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { BUSINESS_PROFILE } from "@/lib/businessProfile";
import { PRICE_REFERENCE_MESSAGE } from "@/lib/copyStandards";
import { faqPageJsonLd, serializeJsonLd } from "@/lib/jsonLd";
import { formatArsPrice, otherPaymentsLabel } from "@/lib/repairPrices";
import { getSiteUrl } from "@/lib/seoMetadata";
import { WORKSHOP_PERIOD } from "@/lib/workshopStats";
import { IPHONE_MODELS, IPHONE_MODELS_WITH_PAGE, IPHONE_PRICES_UPDATED, batteryPrefix } from "../iphone/iphoneModels";
import { batteryPaymentOptions } from "@/components/repairs/IphonePaymentOptions";
import { SERVICE_CONFIGS } from "../serviceConfigs";
import { buildServiceMetadata, type ServiceFaq } from "../serviceLanding";

const config = SERVICE_CONFIGS["cambio-bateria-iphone-caba"];
const SITE_URL = getSiteUrl();
const PAGE_URL = `${SITE_URL}/reparaciones/${config.slug}`;
const WHATSAPP = "Hola Team Celular, quiero cambiar la batería de mi iPhone. Modelo: ";

export const metadata = buildServiceMetadata(config);

const WITH_PAGE = new Set<string>(IPHONE_MODELS_WITH_PAGE);
const PRICED = IPHONE_MODELS.filter((m): m is typeof m & { battery: number } => m.battery !== null);
// Agrupa por generación ("11", "12"...) en el orden de la lista.
const GENERATIONS = [...new Set(PRICED.map((m) => m.slug.split("-")[0]))].map((gen) => ({
  gen,
  models: PRICED.filter((m) => m.slug.split("-")[0] === gen),
}));

const [priceFaq, timeFaq, unknownPartFaq, dataFaq, officialFaq, paymentFaq] = config.faqs;
const HIGHLIGHT_ICONS = [InspectIcon, BatteryIcon, WarrantyIcon];

const WHEN_TO_CHANGE = [
  ["Se apaga con carga", "Traelo a revisar. Medimos el consumo antes de cambiarla, porque también puede ser la placa."],
  ["Tiene menos del 80 % de capacidad", "Es la referencia de diseño de Apple: 500 ciclos completos en iPhone 14 y anteriores, 1000 en iPhone 15 y posteriores. Si además no llega al final del día, conviene cambiarla."],
  ["El iPhone recomienda reemplazarla", "Desde el iPhone 15, la misma pantalla de batería te avisa."],
  ["Se levantó la pantalla o la tapa", "Puede estar hinchada. Apagalo, no lo cargues y traelo cuanto antes."],
] as const;

// Preguntas a la vista en el bloque donde aparece la duda, como en la portada.
function Answers({ items, light = false, className = "" }: { readonly items: readonly ServiceFaq[]; readonly light?: boolean; readonly className?: string }) {
  return (
    <dl className={className}>
      {items.map(({ q, a }) => (
        <div key={q}>
          <dt className={`font-display text-[22px] font-semibold leading-tight ${light ? "text-tc-charcoal" : "text-tc-silk"}`}>{q}</dt>{" "}
          <dd className={`mt-1.5 max-w-[65ch] text-[16px] leading-relaxed ${light ? "text-tc-graphite" : "text-tc-ash"}`}>{a}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function CambioBateriaIphoneCabaPage() {
  return (
    <div className="w-full overflow-x-clip bg-tc-canvas text-tc-silk">
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", url: `${SITE_URL}/` },
          { name: "Reparaciones", url: `${SITE_URL}/reparaciones` },
          { name: config.breadcrumbLabel, url: PAGE_URL },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd({
            "@context": "https://schema.org",
            "@type": "Service",
            "@id": `${PAGE_URL}#service`,
            name: config.serviceName,
            serviceType: config.serviceType,
            description: config.serviceDescription,
            url: PAGE_URL,
            areaServed: { "@type": "AdministrativeArea", name: "Ciudad Autónoma de Buenos Aires (CABA)" },
            provider: { "@id": `${SITE_URL}#organization` },
            // Los mismos precios que se ven en la tabla.
            offers: PRICED.flatMap((m) => batteryPaymentOptions(m).map(({ name, cash }) => ({
              "@type": "Offer",
              name: `${name} para ${m.name}, colocada`,
              price: cash,
              priceCurrency: "ARS",
              url: `${PAGE_URL}#precios`,
            }))),
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqPageJsonLd(config.faqs.map(({ q, a }) => ({ question: q, answer: a })))) }}
      />

      <section className="mx-auto grid max-w-[1200px] items-center gap-8 px-4 pt-10 sm:px-6 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div className="tc-intro">
          <h1 className="text-balance text-[clamp(2.85rem,6vw,5.5rem)] font-semibold leading-[1.02]">{config.h1}</h1>
          <p className="mt-5 max-w-[34rem] text-pretty text-[19px] leading-relaxed text-tc-ash">{config.intro}</p>
          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            <BranchWhatsAppButton ctaName="service_hero_whatsapp" ctaLocation={`service_hero_${config.slug}`} message={WHATSAPP} className="tc-btn tc-btn-primary">
              <BsWhatsapp aria-hidden /> Consultar por WhatsApp
            </BranchWhatsAppButton>
            <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="service_hero_budget" ctaLocation={`service_hero_${config.slug}`} ctaVariant="primary" className="tc-link inline-flex min-h-11 items-center gap-2 text-[17px] hover:no-underline">
              <FaRegCalendarCheck aria-hidden /> Pedir presupuesto por formulario
            </TrackedCtaLink>
          </div>
          <HeroReviews />
          <p className="mt-6 text-[15px] leading-relaxed text-tc-ash">
            Sin turno en Recoleta y Belgrano. {BUSINESS_PROFILE.hours.text}. <a href="#precios" className="tc-link underline underline-offset-4">Ver precio de tu modelo</a>
          </p>
        </div>
        <Image
          src="/images/landings/cambio-bateria-concepto-20261220.webp"
          alt="Ilustración de una batería nueva junto a una hinchada, mientras una espátula despega el adhesivo dentro de un celular abierto"
          width={1254} height={1254} priority
          sizes="(min-width: 1200px) 520px, (min-width: 1024px) 44vw, 100vw"
          className="tc-fade-edges aspect-square w-full object-cover"
        />
      </section>

      <section id="precios" aria-labelledby="precios-title" className="mt-14 w-full scroll-mt-24 bg-tc-silk text-tc-charcoal">
        <div className="tc-section grid gap-8 max-lg:!py-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
          <div>
            <h2 id="precios-title" className="tc-heading !text-tc-charcoal">{priceFaq.q}</h2>
            <p className="mt-5 max-w-lg text-pretty text-[19px] leading-[1.42] text-tc-graphite">{priceFaq.a}</p>
            <Answers items={[paymentFaq, officialFaq]} light className="mt-8 space-y-5" />
          </div>
          <div className="self-start rounded-[28px] bg-tc-paper p-4 sm:p-8">
            <p className="border-b border-tc-line pb-4 text-sm leading-6 text-tc-graphite">
              {PRICE_REFERENCE_MESSAGE} Actualizados el {IPHONE_PRICES_UPDATED}, en pesos argentinos. Si tu modelo no está, también te lo cotizamos.
            </p>
            {GENERATIONS.map(({ gen, models }) => (
              <div key={gen} className="border-b border-tc-line py-4 last:border-0 last:pb-0 sm:grid sm:grid-cols-[7rem_1fr] sm:gap-6">
                <h3 className="text-[19px] font-semibold">iPhone {gen}</h3>
                <dl className="mt-2 sm:mt-0">
                  {models.map((m) => (
                    <div key={m.slug} className="flex items-baseline justify-between gap-4 py-1">
                      <dt className="text-[16px] text-tc-graphite">
                        {WITH_PAGE.has(m.slug)
                          ? <Link href={`/reparaciones/iphone/${m.slug}`} className="inline-flex min-h-8 items-center text-tc-link-ink underline underline-offset-4">{m.name}</Link>
                          : <span className="inline-flex min-h-8 items-center">{m.name}</span>}
                      </dt>{" "}
                      <dd className="whitespace-nowrap text-right text-[19px] font-semibold tabular-nums">
                        {batteryPrefix(m)}{formatArsPrice(m.battery)}{" "}
                        {m.battery ? <span className="block whitespace-pre-line text-sm font-normal text-tc-graphite">{otherPaymentsLabel(m.battery, m.battery, "3 cuotas sin interés")}</span> : null}
                        {m.batteryAmpsentrix && <span className="block text-sm font-normal text-tc-graphite">Ampsentrix: {formatArsPrice(m.batteryAmpsentrix)}</span>}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="cuando-title" className="tc-section grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
        <Image
          src="/images/guias/fallas/bateria.webp"
          alt="Ilustración de un celular abierto, con la batería en el centro y la placa arriba"
          width={800} height={600} sizes="(min-width: 1024px) 540px, 100vw"
          className="tc-fade-edges tc-zoom aspect-[4/3] w-full object-cover lg:sticky lg:top-28"
        />
        <div>
          <h2 id="cuando-title" className="tc-heading">¿Cuándo conviene cambiar la batería del iPhone?</h2>
          <p className="tc-body mt-4">Mirá la capacidad máxima en Configuración &gt; Batería. Si pasa algo de esto, conviene revisarla:</p>
          <dl className="mt-5 divide-y divide-tc-smoke">
            {WHEN_TO_CHANGE.map(([sign, advice]) => (
              <div key={sign} className="py-5">
                <dt className="tc-subheading">{sign}</dt>{" "}
                <dd className="tc-body mt-1">{advice}</dd>
              </div>
            ))}
          </dl>
          <p className="border-t border-tc-smoke pt-5 text-[14px] leading-6 text-tc-ash">
            Fuente: Apple, <a href="https://support.apple.com/es-lamr/106348" rel="noopener noreferrer" className="tc-link underline underline-offset-4">condición de la batería y ciclos</a>. Más detalle en{" "}
            <Link href="/guias/salud-bateria-celular-2027" className="tc-link underline underline-offset-4">cómo ver la salud de la batería</Link>.
          </p>
        </div>
      </section>

      <section aria-label="Cambios de batería de iPhone en números" className="tc-section grid items-center gap-10 !pt-0 lg:grid-cols-[3fr_2fr] lg:gap-16">
        <div className="relative mx-auto w-44 max-lg:-translate-x-[6%] sm:w-56 lg:order-2 lg:w-72">
          <AnimatedIsotipo />
        </div>
        <div className="tc-reveal">
          <p className="text-pretty text-[clamp(1.75rem,3.4vw,2.75rem)] font-semibold leading-[1.2] text-tc-silk">
            Entregamos <strong className="font-semibold text-tc-link">19 de 35</strong> cambios de batería de iPhone el mismo día.
          </p>
          <p className="mt-3 text-[15px] text-tc-ash">Órdenes de Recoleta y Belgrano {WORKSHOP_PERIOD}.</p>
          <Answers items={[timeFaq]} className="mt-6" />
        </div>
      </section>

      <section aria-labelledby="cambio-title" className="tc-section !pt-0">
        <h2 id="cambio-title" className="tc-heading tc-reveal max-w-2xl">Qué hacemos antes, durante y después del cambio</h2>
        <ol className="tc-stagger mt-10 grid gap-8 md:grid-cols-3">
          {config.highlights.map(({ title, desc }, i) => {
            const Icon = HIGHLIGHT_ICONS[i];
            return (
              <li key={title}>
                <Icon className="h-10 w-10 text-tc-link" />
                <h3 className="tc-subheading mt-4">{title}</h3>
                <p className="tc-body mt-1">{desc}</p>
              </li>
            );
          })}
        </ol>
        <Answers items={[unknownPartFaq, dataFaq]} className="mt-10 grid gap-8 border-t border-tc-smoke pt-8 lg:grid-cols-2 lg:gap-14" />
        <Link href="/guias/asistente-de-reparacion-iphone" className="tc-link mt-4 inline-flex min-h-11 items-center">Qué significa cada etiqueta de piezas del iPhone</Link>
      </section>

      <div id="opiniones" className="tc-section scroll-mt-24 !pt-0">
        <GoogleReviewsAPI />
      </div>

      <section id="sucursales" data-home-branches aria-labelledby="sucursales-title" className="tc-section scroll-mt-24 !pt-0">
        <h2 id="sucursales-title" className="tc-heading">¿Dónde cambiar la batería del iPhone en CABA?</h2>
        <BranchMaps />
      </section>

      <section aria-label="Otras marcas" className="tc-section !pt-0">
        <p className="text-[15px] text-tc-ash">{config.brandsText}</p>
        <RepairBrandLinks dividers={false} />
      </section>

      <section aria-labelledby="cierre-title">
        <GlassScreen>
          <h2 id="cierre-title" className="tc-display mx-auto max-w-2xl">Pedí el precio para tu iPhone</h2>
          <p className="tc-body mx-auto mt-5 max-w-md text-balance !text-tc-silk">{config.closingDescription}</p>
          <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="service_bottom_form" ctaLocation={`service_bottom_${config.slug}`} ctaVariant="primary" className="tc-btn tc-btn-primary mt-9">
            Pedir presupuesto
          </TrackedCtaLink>
        </GlassScreen>
      </section>
    </div>
  );
}
