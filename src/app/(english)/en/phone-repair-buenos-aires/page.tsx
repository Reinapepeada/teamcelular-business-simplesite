import { paymentPrices } from "@/app/(site)/reparaciones/iphone/iphoneModels";
import type { Metadata } from "next";
import Link from "next/link";
import ClosingCta from "@/components/brand/ClosingCta";
import Rows from "@/components/brand/Rows";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import { faqPageJsonLd, serializeJsonLd } from "@/lib/jsonLd";
import { BRAND_REPAIR_PRICES, CHARGING_PORT_PRICE, IPHONE_CHARGING_FLEX_PRICE, POPULAR_REPAIR_PRICES } from "@/lib/repairPrices";
import { buildWebsiteMetadata, getSiteUrl } from "@/lib/seoMetadata";
import { BRANCHES, businessId } from "@/lib/businessProfile";
import {
  IPHONE_PRICES_UPDATED_EN,
  getIphoneModel,
  lowestScreenPrice,
} from "@/app/(site)/reparaciones/iphone/iphoneModels";
import { NOTEBOOK_PRICES } from "@/app/(site)/reparaciones/serviceConfigs";

const SITE_URL = getSiteUrl();
const PAGE_PATH = "/en/phone-repair-buenos-aires";
const PAGE_URL = `${SITE_URL}${PAGE_PATH}`;
// "$45.000" se lee como 45 dólares en inglés: acá los precios van como "ARS 45,000".
const ars = (value: number) => `ARS ${value.toLocaleString("en-US")}`;
const DESCRIPTION = `Walk-in phone repair in Recoleta and Belgrano, Buenos Aires. Screens from ${ars(BRAND_REPAIR_PRICES.samsung[0].from)} for Android and ${ars(POPULAR_REPAIR_PRICES[0].from)} for iPhone. English spoken.`;

/**
 * Página en inglés. Search Console registra 136 impresiones en 28 días para
 * "phone repair" desde Argentina, en posición 1.1 y con cero clicks: son
 * angloparlantes en Buenos Aires que ven un resultado en español y no entran.
 * La posición ya está ganada; lo único que faltaba era el idioma.
 */
export const metadata: Metadata = buildWebsiteMetadata({
  path: PAGE_PATH,
  title: "Phone Repair Buenos Aires | Walk-In, English Spoken",
  description: DESCRIPTION,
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
  openGraphDescription: DESCRIPTION,
});

const IPHONE_PAYMENT_EN = "Prices are for cash. You can also pay by bank transfer or in three interest-free instalments.";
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
    answer: `It depends on the model. For an iPhone 13, Team Celular charges from ${ars(lowestScreenPrice(iphone13)!)} for the screen and from ${ars(iphone13.battery)} for the battery, with a 90-day written warranty. ${IPHONE_PAYMENT_EN}`,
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
    answer: `Yes. Bring it to either shop: Recoleta (Paraguay 2451) or Belgrano (Amenábar 2032). We repair HP, Lenovo, Dell, Asus, Acer and MacBook laptops: cleaning, Windows, SSD upgrades, hinges and board repair. The inspection costs ARS ${NOTEBOOK_PRICES.revision.toLocaleString("en-US")}, deducted if you go ahead with the repair, and we send you a quote before we repair anything.`,
  },
  {
    question: "Do you fix tablets and iPads?",
    answer: "Yes, in Recoleta and Belgrano: glass, screen, battery and charging port. We confirm the part and the price for your exact model before starting.",
  },
  {
    question: "Can I pay by card?",
    answer: `Yes, in three interest-free instalments. We also take cash and bank transfer. ${IPHONE_PAYMENT_EN}`,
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
    <div className="w-full overflow-x-clip bg-tc-canvas text-tc-silk">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: `${SITE_URL}/` },
          { name: "Phone repair in Buenos Aires", url: PAGE_URL },
        ]}
      />

      <header className="tc-section !pb-0">
        <p className="tc-eyebrow">English spoken</p>
        <h1 className="tc-display mt-4">
          Phone repair in Buenos Aires
        </h1>

        <p className="mt-5 max-w-[42rem] text-[19px] leading-relaxed text-tc-ash">
          We are a walk-in cell phone repair shop with two locations: Recoleta (Paraguay 2451) and Belgrano (Amenábar 2032).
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
            className="tc-btn tc-btn-primary"
          >
            WhatsApp us in English
          </TrackedCtaLink>
          <TrackedCtaLink
            href="/presupuesto-reparacion#solicitar-presupuesto"
            ctaName="en_phone_repair_budget"
            ctaLocation="en_hero"
            ctaVariant="primary"
            className="tc-btn tc-btn-ghost"
          >
            Request a quote
          </TrackedCtaLink>
        </div>
        <p className="mt-5 max-w-[65ch] text-sm leading-6 text-tc-ash">
          Technical inspection: ARS 25,000. Board inspection: ARS 45,000–65,000, with a report in up to 72 business hours. Either one is deducted if you go ahead with the repair.
          The inspection is charged even if you decline the repair, and deducted if you proceed.
          Board repairs take weeks; the repair price and timing are confirmed in writing.
        </p>
        <details className="mt-4 max-w-[65ch]">
          <summary className="tc-link min-h-11 cursor-pointer py-3">Repair times, parts and warranty</summary>
          <p className="mt-2 leading-relaxed text-tc-ash">
            Screen replacements usually take 2–4 hours and batteries 1–2 hours if you reserve with a deposit. Both depend on stock and diagnosis.
            We offer a 90-day written commercial warranty on iPhone part replacements and charging port replacements for all brands. Screen and battery replacements for other brands have a 30-day written warranty. Your statutory rights apply on top of both. We confirm coverage in writing before you approve the repair.
            Alejandro Biarrieta, the founding technician, speaks English. We work on iPhone, Samsung, Motorola,
            Xiaomi and other brands, including phones bought abroad. We also clean boards after water damage.
          </p>
        </details>
      </header>

      <section className="tc-section !pb-0">
        <h2 className="tc-heading">
          Where are your repair shops?
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {[recoleta, belgrano].map((branch) =>
            branch ? (
              <article
                key={branch.slug}
                className="border-t border-tc-smoke pt-5"
              >
                <h3 className="tc-subheading">
                  {branch.neighborhood}
                </h3>
                <p className="mt-2 text-tc-ash">{branch.street}</p>
                <p className="mt-1 text-sm text-tc-ash">
                  Monday to Friday, 10:30–18:00
                </p>
                <a
                  href={branch.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-block font-semibold text-tc-link hover:underline"
                >
                  Open in Google Maps →
                </a>
              </article>
            ) : null
          )}
        </div>
      </section>

      <section className="tc-section !pb-0">
        <h2 className="tc-heading">
          How much does a repair cost?
        </h2>
        <p className="mt-3 text-tc-ash">
          Prices in Argentine pesos, current as of {IPHONE_PRICES_UPDATED_EN}. {IPHONE_PAYMENT_EN}
        </p>
        <div className="mt-8 divide-y divide-tc-smoke border-y border-tc-smoke">
          {priced.map((slug) => {
            const model = getIphoneModel(slug);
            if (!model) return null;
            return (
              <div key={slug} className="grid gap-x-4 gap-y-1 py-4 text-[17px] sm:grid-cols-3">
                <span className="font-semibold text-tc-silk">
                  {model.name}
                </span>{" "}
                <span className="text-tc-ash">
                  Screen {model.screen ? `${model.screenAlternative ? "from " : ""}${ars(lowestScreenPrice(model) ?? model.screen)}` : "on request"}
                </span>{" "}
                <span className="text-tc-ash">
                  Battery {model.battery ? `${model.batteryAmpsentrix ? "from " : ""}${ars(model.battery)}` : "on request"}
                </span>
              </div>
            );
          })}
          {androidPriced.map((row) => (
            <div key={row.name} className="grid gap-x-4 gap-y-1 py-4 text-[17px] sm:grid-cols-3">
              <span className="font-semibold text-tc-silk">{row.name}</span>{" "}
              <span className="text-tc-ash">Screen from {ars(row.screen)} cash<span className="block text-sm">Bank transfer: {ars(paymentPrices(row.screen).transfer)}</span><span className="block text-sm">3 instalments: {ars(paymentPrices(row.screen).installments)}</span></span>{" "}
              <span className="text-tc-ash">Battery from {ars(row.battery)} cash<span className="block text-sm">Bank transfer: {ars(paymentPrices(row.battery).transfer)}</span><span className="block text-sm">3 instalments: {ars(paymentPrices(row.battery).installments)}</span></span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-tc-ash">
          Charging port replacement: {ars(CHARGING_PORT_PRICE.from)} to {ars(CHARGING_PORT_PRICE.to)} on Android and {ars(IPHONE_CHARGING_FLEX_PRICE.from)} to {ars(IPHONE_CHARGING_FLEX_PRICE.to)} on iPhone 11 to 17. For other brands and models, we confirm the inspection fee before accepting the phone. Send us the model and
          the fault on WhatsApp and we will give you a figure before you come.
        </p>
      </section>

      <section className="tc-section grid gap-6 !pb-0 lg:grid-cols-2 lg:gap-14">
        <h2 className="tc-heading">
          Can you repair a phone bought outside Argentina?
        </h2>
        <p className="tc-body">
          Yes. Where the phone was purchased does not change the technical work, only parts
          availability for some models, which we confirm before you leave the phone with us.
          If your phone is still under manufacturer warranty, check its coverage and service options
          before authorizing an independent repair. We confirm the coverage for your repair in writing before you approve the quote.
        </p>
      </section>

      <section className="tc-section !pb-0">
        <h2 className="tc-heading">
          Common questions
        </h2>
        <Rows className="mt-8" items={FAQS.map(({ question, answer }) => ({ title: question, text: answer }))} />
      </section>

      <p lang="es" className="tc-section !py-10 text-sm text-tc-ash">
        ¿Preferís leer esta página en español?{" "}
        <Link href="/" className="tc-link font-semibold">Ir a la versión en español</Link>
      </p>

      <ClosingCta title="Tell us your phone model" text="Send us the model and the problem. We confirm price and timing before you come in.">
        <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="en_phone_repair_bottom_budget" ctaLocation="en_bottom" ctaVariant="primary" className="tc-btn tc-btn-primary">
          Request a quote
        </TrackedCtaLink>
      </ClosingCta>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd([serviceJsonLd, faqPageJsonLd(FAQS, "en")]) }}
      />
    </div>
  );
}
