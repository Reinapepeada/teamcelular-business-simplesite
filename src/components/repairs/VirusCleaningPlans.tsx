import { BsCheckCircleFill } from "react-icons/bs";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import { formatArsPrice } from "@/lib/repairPrices";
import { VIRUS_CLEANING_PLANS, VIRUS_CLEANING_PRICE_DATE } from "@/lib/virusCleaning";
import { BUSINESS_PROFILE } from "@/lib/businessProfile";

const WHATSAPP_URL = `${BUSINESS_PROFILE.whatsapp}?text=`;

export default function VirusCleaningPlans() {
  return (
    <section id="precios" className="w-full scroll-mt-24">
      <h2 className="tc-heading">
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
                ? "rounded-[28px] bg-tc-silk p-6 text-tc-charcoal lg:p-8"
                : "rounded-[28px] bg-tc-charcoal p-6 text-tc-silk lg:p-8"
            }
          >
            {plan.recommended && (
              <p className="mb-2 text-[15px] text-tc-link-ink">
                Si hace falta reinstalar
              </p>
            )}
            <h3
              className={`font-display text-[clamp(1.3rem,2.4vw,1.75rem)] font-semibold leading-tight ${plan.recommended ? "text-tc-charcoal" : "text-tc-silk"}`}
            >
              {plan.name}
            </h3>
            <p
              className={"mt-2 text-3xl font-semibold tabular-nums lg:text-4xl"}
            >
              {formatArsPrice(plan.price)}
            </p>
            <p
              className={`mt-1 text-sm font-semibold ${plan.recommended ? "text-tc-link-ink" : "text-tc-link"}`}
            >
              {plan.data}
            </p>

            <ul
              className={`mt-4 divide-y text-sm leading-6 ${plan.recommended ? "divide-tc-line text-tc-graphite" : "divide-tc-smoke text-tc-ash"}`}
            >
              {plan.includes.map((item) => (
                <li key={item} className="flex gap-2 py-2">
                  <BsCheckCircleFill
                    className={`mt-1 h-4 w-4 shrink-0 ${plan.recommended ? "text-tc-link-ink" : "text-tc-link"}`}
                    aria-hidden
                  />
                  {item}
                </li>
              ))}
            </ul>

            <p
              className={`mt-4 text-[13px] leading-6 ${plan.recommended ? "text-tc-graphite" : "text-tc-ash"}`}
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
              className={`tc-btn mt-5 w-full ${plan.recommended ? "tc-btn-primary" : "tc-btn-ghost"}`}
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
