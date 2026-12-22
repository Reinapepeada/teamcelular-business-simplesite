import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import { faqPageJsonLd, serializeJsonLd } from "@/lib/jsonLd";
import { BRAND_REPAIR_PRICES, CHARGING_PORT_PRICE } from "@/lib/repairPrices";
import { buildWebsiteMetadata, getSiteUrl } from "@/lib/seoMetadata";
import { BRANCHES, businessId } from "@/lib/businessProfile";
import {
  IPHONE_PRICES_UPDATED_EN,
  formatArs,
  getIphoneModel,
  lowestScreenPrice,
} from "@/app/(site)/reparaciones/iphone/iphoneModels";
import { NOTEBOOK_PRICES } from "@/app/(site)/reparaciones/serviceConfigs";

const SITE_URL = getSiteUrl();
const PAGE_PATH = "/en/phone-repair-buenos-aires";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;

/**
 * Página en inglés. Search Console registra 136 impresiones en 28 días para
 * "phone repair" desde Argentina, en posición 1.1 y con cero clicks: son
 * angloparlantes en Buenos Aires que ven un resultado en español y no entran.
 * La posición ya está ganada; lo único que faltaba era el idioma.
 */
export const metadata: Metadata = buildWebsiteMetadata({
  path: PAGE_PATH,
  title: "Phone Repair Buenos Aires | Same-Day, English Spoken",
  description:
    "iPhone and Android repair in Buenos Aires: screens in 2–4 hours, batteries in 1–2, no appointment. Recoleta and Belgrano, English spoken.",
  keywords: [
    "phone repair buenos aires",
    "iphone repair buenos aires",
    "english speaking phone repair argentina",
    "cell phone repair recoleta",
    "screen replacement buenos aires",
  ],
  languages: {
    en: PAGE_PATH,
    "es-AR": "/",
    "x-default": "/",
  },
  locale: "en_US",
  openGraphTitle: "Phone Repair in Buenos Aires | Team Celular",
  openGraphDescription:
    "Same-day screen and battery repair in Recoleta and Belgrano. English spoken.",
});

const priced = ["11", "12", "13", "14", "14-pro-max", "15", "16"] as const;

const androidPriced = [
  { name: "Samsung Galaxy A / M", screen: BRAND_REPAIR_PRICES.samsung[0].from, battery: BRAND_REPAIR_PRICES.samsung[2].from },
  { name: "Samsung Galaxy S / Ultra", screen: BRAND_REPAIR_PRICES.samsung[1].from, battery: BRAND_REPAIR_PRICES.samsung[3].from },
  { name: "Motorola Moto E / G", screen: BRAND_REPAIR_PRICES.motorola[0].from, battery: BRAND_REPAIR_PRICES.motorola[3].from },
  { name: "Xiaomi Redmi / Note / Poco", screen: BRAND_REPAIR_PRICES.xiaomi[0].from, battery: BRAND_REPAIR_PRICES.xiaomi[2].from },
];

const iphone13 = getIphoneModel("13");
const FAQS = [
  ...(iphone13?.battery ? [{
    question: "How much does it cost to replace an iPhone screen or battery in Buenos Aires?",
    answer: `It depends on the model. For an iPhone 13, Team Celular charges from ARS ${lowestScreenPrice(iphone13)!.toLocaleString("en-US")} for the screen and ARS ${iphone13.battery.toLocaleString("en-US")} for the battery, with a 90-day written warranty.`,
  }] : []),
  {
    question: "Do I need an appointment?",
    answer: "No. Walk in during opening hours and we will look at the phone. Sending a message first only helps us confirm we have the part in stock.",
  },
  {
    question: "How long does a screen replacement take?",
    answer: "Usually 2 to 4 hours depending on the model and stock. If you are short on time, message us before coming so we can check availability.",
  },
  {
    question: "My phone got wet and will not turn on. Is it worth trying?",
    answer: "Often yes, but it needs board-level work rather than a part swap: cleaning, inspection under a microscope and component repair. Bring it switched off and do not charge it. We will tell you honestly if it cannot be recovered.",
  },
  {
    question: "Do you repair laptops and MacBooks?",
    answer: `Yes, at our Recoleta lab (Paraguay 2451). We repair HP, Lenovo, Dell, Asus, Acer and MacBook laptops: cleaning, Windows, SSD upgrades, hinges and board repair. The inspection costs ARS ${NOTEBOOK_PRICES.revision.from.toLocaleString("en-US")} to ${NOTEBOOK_PRICES.revision.to.toLocaleString("en-US")}, and we send you a quote before we repair anything.`,
  },
  {
    question: "Do you fix tablets and iPads?",
    answer: "Yes, in Recoleta and Belgrano: glass, screen, battery and charging port. We confirm the part and the price for your exact model before starting.",
  },
  {
    question: "Can I pay by card?",
    answer: "Yes, including three interest-free instalments. Cash is also accepted.",
  },
];

export default function PhoneRepairEnglishPage() {
  const recoleta = BRANCHES.find((branch) => branch.slug === "recoleta");
  const belgrano = BRANCHES.find((branch) => branch.slug === "belgrano");

  const serviceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${PAGE_URL}#service`,
    name: "Phone repair in Buenos Aires",
    serviceType: "Mobile phone repair",
    url: PAGE_URL,
    areaServed: [
      { "@type": "City", name: "Buenos Aires" },
      { "@type": "City", name: "CABA" },
    ],
    provider: { "@id": businessId("organization") },
  };

  return (
    // El <html> lo renderiza el root layout con lang="es" y no puede variar por
    // ruta. Sin este lang="en" en el subarbol, la pagina se declara en español
    // mientras su hreflang dice ingles: señales contradictorias justo en el eje
    // que esta pagina existe para servir, y lectores de pantalla en voz errada.
    <section lang="en" className="w-full max-w-5xl px-6 py-14 pb-24 md:px-8">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Phone repair in Buenos Aires", url: PAGE_URL },
        ]}
      />

      <header>
        <span className="inline-flex rounded-full bg-tc-action px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-tc-paper">
          English spoken
        </span>
        <h1 className="mt-6 text-4xl font-bold tracking-tight text-tc-charcoal dark:text-tc-paper md:text-5xl">
          Phone repair in Buenos Aires
        </h1>

        <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-tc-ash">
          Walk-in phone repairs in Recoleta (Paraguay 2451) and Belgrano (Amenábar 2032).
          English spoken. Monday to Friday, 10:30–18:00. We confirm the part, price and timing before you approve the repair.
        </p>

        <div className="mt-8 flex flex-wrap gap-4">
          <TrackedCtaLink
            href={`https://wa.me/5491151034595?text=${encodeURIComponent(
              "Hi Team Celular, I need a phone repair in Buenos Aires. My phone and the problem:"
            )}`}
            ctaName="en_phone_repair_whatsapp"
            ctaLocation="en_hero"
            ctaVariant="whatsapp"
            external
            className="inline-flex min-h-12 items-center rounded-full bg-tc-action px-8 py-4 text-base font-semibold text-tc-paper shadow-lg transition hover:bg-tc-action-hover"
          >
            WhatsApp us in English
          </TrackedCtaLink>
          <TrackedCtaLink
            href="/presupuesto-reparacion#solicitar-presupuesto"
            ctaName="en_phone_repair_budget"
            ctaLocation="en_hero"
            ctaVariant="primary"
            className="inline-flex min-h-12 items-center rounded-full border-2 border-tc-action px-8 py-4 text-base font-semibold text-tc-link-ink dark:text-tc-link transition hover:bg-tc-action/10"
          >
            Request a quote
          </TrackedCtaLink>
        </div>
        <p className="mt-5 max-w-[65ch] text-sm leading-6 text-tc-ash">
          Technical inspection: ARS 15,000–25,000. Board inspection: ARS 45,000, with a report in up to 72 business hours.
          The inspection is charged even if you decline the repair, and deducted if you proceed.
          Board repairs take weeks; the repair price and timing are confirmed in writing.
        </p>
        <details className="mt-4 max-w-[65ch]">
          <summary className="tc-link min-h-11 cursor-pointer py-3">Repair times, parts and warranty</summary>
          <p className="mt-2 leading-relaxed text-tc-ash">
            Screen replacements usually take 2–4 hours and batteries 1–2 hours when the part is in stock, subject to diagnosis.
            We offer a 90-day written commercial warranty on iPhone part replacements and charging port replacements for all brands. Screen and battery replacements for other brands fall outside that commercial warranty. Your statutory rights still apply. We confirm coverage in writing before you approve the repair.
            Alejandro Biarrieta, the founding technician, speaks English. We work on iPhone, Samsung, Motorola,
            Xiaomi and other brands, including phones bought abroad. We also clean water-damaged boards in-house.
          </p>
        </details>
      </header>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-tc-charcoal dark:text-tc-paper">
          Where are you located?
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[recoleta, belgrano].map((branch) =>
            branch ? (
              <article
                key={branch.slug}
                className="rounded-2xl border border-tc-mist bg-tc-paper p-6 dark:border-tc-graphite dark:bg-tc-charcoal"
              >
                <h3 className="text-lg font-semibold text-tc-charcoal dark:text-tc-silk">
                  {branch.neighborhood}
                </h3>
                <p className="mt-2 text-tc-graphite dark:text-tc-ash">{branch.street}</p>
                <p className="mt-1 text-sm text-tc-graphite dark:text-tc-ash">
                  Monday to Friday, 10:30–18:00
                </p>
                <a
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block font-semibold text-tc-link-ink dark:text-tc-link hover:underline"
                >
                  Open in Google Maps →
                </a>
              </article>
            ) : null
          )}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-tc-charcoal dark:text-tc-paper">
          How much does a repair cost?
        </h2>
        <p className="mt-3 text-tc-graphite dark:text-tc-ash">
          Prices in Argentine pesos, current as of {IPHONE_PRICES_UPDATED_EN}. Payment in
          cash, card, or three interest-free instalments.
        </p>
        <div className="mt-6 divide-y divide-tc-mist rounded-2xl border border-tc-mist bg-tc-paper dark:divide-tc-graphite dark:border-tc-graphite dark:bg-tc-charcoal">
          {priced.map((slug) => {
            const model = getIphoneModel(slug);
            if (!model) return null;
            return (
              <div key={slug} className="grid grid-cols-3 gap-4 px-6 py-4 text-sm">
                <span className="font-semibold text-tc-charcoal dark:text-tc-silk">
                  {model.name}
                </span>{" "}
                <span className="text-tc-graphite dark:text-tc-ash">
                  Screen {model.screen ? `${model.screenAlternative ? "from " : ""}${formatArs(lowestScreenPrice(model) ?? model.screen)}` : "on request"}
                </span>{" "}
                <span className="text-tc-graphite dark:text-tc-ash">
                  Battery {model.battery ? formatArs(model.battery) : "on request"}
                </span>
              </div>
            );
          })}
          {androidPriced.map((row) => (
            <div key={row.name} className="grid grid-cols-3 gap-4 px-6 py-4 text-sm">
              <span className="font-semibold text-tc-charcoal dark:text-tc-silk">{row.name}</span>{" "}
              <span className="text-tc-graphite dark:text-tc-ash">Screen from {formatArs(row.screen)}</span>{" "}
              <span className="text-tc-graphite dark:text-tc-ash">Battery from {formatArs(row.battery)}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-tc-graphite dark:text-tc-ash">
          Charging port replacement, any brand: {formatArs(CHARGING_PORT_PRICE.from)} to {formatArs(CHARGING_PORT_PRICE.to)}. For other brands and models, we confirm the inspection fee before accepting the phone. Send us the model and
          the fault on WhatsApp and we will give you a figure before you come.
        </p>
      </section>

      <section className="mt-12 rounded-2xl border border-tc-mist bg-tc-paper p-8 dark:border-tc-graphite dark:bg-tc-charcoal">
        <h2 className="text-2xl font-bold text-tc-charcoal dark:text-tc-paper">
          Can you repair a phone bought outside Argentina?
        </h2>
        <p className="mt-4 leading-relaxed text-tc-graphite dark:text-tc-ash">
          Yes. Where the phone was purchased does not change the technical work, only parts
          availability for some models, which we confirm before you leave the phone with us.
          If your phone is still under manufacturer warranty, check its coverage and service options
          before authorizing an independent repair. We confirm the coverage for your repair in writing before you approve the quote.
        </p>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold text-tc-charcoal dark:text-tc-paper">
          Common questions
        </h2>
        <div className="mt-6 space-y-5">
          {FAQS.map((item) => (
            <div key={item.question}>
              <h3 className="font-semibold text-tc-charcoal dark:text-tc-silk">{item.question}</h3>
              <p className="mt-1 text-tc-graphite dark:text-tc-ash">{item.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <p className="mt-12 text-sm text-tc-graphite dark:text-tc-ash">
        ¿Preferís leer esta página en español?{" "}
        <Link href="/" className="font-semibold text-tc-link-ink dark:text-tc-link hover:underline">
          Ir a la versión en español
        </Link>
      </p>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd([serviceJsonLd, faqPageJsonLd(FAQS, "en")]) }}
      />
    </section>
  );
}
