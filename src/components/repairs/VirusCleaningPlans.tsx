import { BsCheckCircleFill } from "react-icons/bs";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import { formatArsPrice } from "@/lib/repairPrices";
import { VIRUS_CLEANING_PLANS, VIRUS_CLEANING_PRICE_DATE } from "@/lib/virusCleaning";
import { BUSINESS_PROFILE } from "@/lib/businessProfile";

const WHATSAPP_URL = `${BUSINESS_PROFILE.whatsapp}?text=`;

export default function VirusCleaningPlans() {
  return (
    <section id="precios" className="w-full scroll-mt-24 rounded-[28px] bg-tc-silk p-5 dark:bg-tc-charcoal sm:p-8">
      <h2 className="text-2xl font-bold tracking-tight text-tc-charcoal dark:text-tc-paper md:text-3xl">
        ¿Cuánto cuesta sacar un virus del celular en CABA?
      </h2>
      <p className="mt-3 max-w-3xl text-[15px] leading-7 text-tc-graphite dark:text-tc-ash">
        Limpieza simple conservando tus datos: {formatArsPrice(VIRUS_CLEANING_PLANS[0].price)}.{" "}
        Reinstalación con backup: {formatArsPrice(VIRUS_CLEANING_PLANS[1].price)}.{" "}
        Te explicamos cuál corresponde antes de avanzar.
      </p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {VIRUS_CLEANING_PLANS.map((plan) => (
          <article
            key={plan.id}
            className={
              plan.recommended
                ? "rounded-2xl bg-tc-indigo p-6 text-tc-paper lg:p-8"
                : "rounded-2xl border border-tc-mist bg-tc-paper p-6 dark:border-tc-smoke dark:bg-tc-charcoal"
            }
          >
            {plan.recommended && (
              <p className="mb-3 inline-block rounded-full bg-tc-paper/15 px-3 py-1 text-xs font-bold uppercase tracking-wide">
                Si hace falta reinstalar
              </p>
            )}
            <h3
              className={`text-lg font-bold ${plan.recommended ? "" : "text-tc-charcoal dark:text-tc-paper"}`}
            >
              {plan.name}
            </h3>
            <p
              className={`mt-2 text-3xl font-extrabold tracking-tight ${plan.recommended ? "lg:text-4xl" : "text-tc-charcoal dark:text-tc-paper"}`}
            >
              {formatArsPrice(plan.price)}
            </p>
            <p
              className={`mt-1 text-sm font-semibold ${plan.recommended ? "text-tc-success" : "text-tc-graphite dark:text-tc-ash"}`}
            >
              {plan.data}
            </p>

            <ul
              className={`mt-4 divide-y text-sm leading-6 ${plan.recommended ? "divide-tc-paper/15" : "divide-tc-silk text-tc-graphite dark:divide-tc-smoke dark:text-tc-ash"}`}
            >
              {plan.includes.map((item) => (
                <li key={item} className="flex gap-2 py-2">
                  <BsCheckCircleFill
                    className={`mt-1 h-4 w-4 shrink-0 ${plan.recommended ? "text-tc-success" : "text-tc-link-ink dark:text-tc-link"}`}
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>

            <p
              className={`mt-4 text-[13px] leading-6 ${plan.recommended ? "text-tc-silk" : "text-tc-graphite dark:text-tc-ash"}`}
            >
              {plan.fit}
            </p>

            <TrackedCtaLink
              href={`${WHATSAPP_URL}${encodeURIComponent(`Hola Team Celular, quiero la ${plan.name.toLowerCase()} (${formatArsPrice(plan.price)}) para mi celular. Marca y modelo:`)}`}
              ctaName={`virus_plan_${plan.id}`}
              ctaLocation="virus_pricing"
              ctaVariant="whatsapp"
              external
              target="_blank"
              className={
                plan.recommended
                  ? "mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-tc-paper px-6 py-3 text-sm font-bold text-tc-indigo transition hover:bg-tc-silk"
                  : "mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-lg border border-tc-line px-5 py-2.5 text-sm font-semibold text-tc-graphite transition hover:border-tc-action/40 hover:text-tc-link-ink dark:hover:text-tc-link dark:border-tc-graphite dark:text-tc-ash"
              }
            >
              {plan.recommended ? "Consultar reinstalación con backup" : "Consultar limpieza simple"}
            </TrackedCtaLink>
          </article>
        ))}
      </div>

      <p className="mt-4 text-[13px] leading-6 text-tc-graphite dark:text-tc-ash">
        Precios en pesos argentinos, publicados el {VIRUS_CLEANING_PRICE_DATE}.
        Confirmamos el valor y el plazo antes de trabajar. Si el diagnóstico muestra
        que el problema es batería, pin de carga o placa, te pasamos el
        presupuesto de esa reparación antes de hacer nada. Lunes a viernes de
        10:30 a 18:00.
      </p>
    </section>
  );
}
