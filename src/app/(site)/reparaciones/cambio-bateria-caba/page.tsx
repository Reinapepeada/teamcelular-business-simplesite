import Link from "next/link";
import { SiApple } from "react-icons/si";
import ServiceLandingPage, {
  buildServiceMetadata,
} from "../serviceLanding";
import { SERVICE_CONFIGS } from "../serviceConfigs";
import {
  IPHONE_MODELS,
  IPHONE_PRICES_UPDATED,
} from "../iphone/iphoneModels";
import { formatArsPrice } from "@/lib/repairPrices";
import DeliveryTimes from "@/components/seo/DeliveryTimes";

const config = SERVICE_CONFIGS["cambio-bateria-caba"];

export const metadata = buildServiceMetadata(config);

const PRICED = IPHONE_MODELS.filter((m): m is typeof m & { battery: number } => m.battery !== null);
// Agrupa por generación ("11", "12"...) en el orden de la lista.
const GENERATIONS = [...new Set(PRICED.map((m) => m.slug.split("-")[0]))].map((gen) => ({
  gen,
  from: Math.min(...PRICED.filter((m) => m.slug.split("-")[0] === gen).map((m) => m.battery)),
}));
const cheapest = PRICED.reduce((a, b) => (b.battery < a.battery ? b : a));
const priciest = PRICED.reduce((a, b) => (b.battery > a.battery ? b : a));

export default function CambioBateriaCabaPage() {
  return (
    <ServiceLandingPage config={config}>
      <section className="tc-section" aria-labelledby="bateria-iphone-precios">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="tc-eyebrow flex items-center gap-2">
              <SiApple aria-hidden className="h-4 w-4" />
              Precios de iPhone
            </p>
            <h2 id="bateria-iphone-precios" className="tc-heading mt-3">
              ¿Desde cuánto sale la batería de iPhone?
            </h2>
            <p className="tc-body mt-5">
              Desde {formatArsPrice(cheapest.battery)} en un {cheapest.name} hasta {formatArsPrice(priciest.battery)} en un{" "}
              {priciest.name}. El cambio tarda 1 a 2 horas con stock e incluye 90 días de garantía escrita.
            </p>
            <p className="mt-4 text-[15px] leading-6 text-tc-ash">
              Precios publicados de {IPHONE_PRICES_UPDATED}. Antes de cambiarla medimos la salud y el consumo: si el problema es una app o la placa, te lo decimos.
            </p>
          </div>
          <div className="rounded-[28px] bg-tc-charcoal px-5 sm:px-7">
            <dl className="divide-y divide-tc-smoke">
              {GENERATIONS.map(({ gen, from }) => (
                <div key={gen} className="flex items-baseline justify-between gap-4 py-4">
                  <dt className="text-[17px] text-tc-ash">iPhone {gen}</dt>{" "}
                  <dd className="text-[17px] font-semibold tabular-nums text-tc-silk">desde {formatArsPrice(from)}</dd>
                </div>
              ))}
            </dl>
            <p className="border-t border-tc-smoke py-5">
              <Link href="/reparaciones/cambio-bateria-iphone-caba" className="tc-link inline-flex min-h-11 items-center">
                Cambio de batería de iPhone: precio de cada modelo ›
              </Link>
            </p>
          </div>
        </div>
      </section>
      <DeliveryTimes repair="battery" />
    </ServiceLandingPage>
  );
}
