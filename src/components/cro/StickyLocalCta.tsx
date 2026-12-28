"use client";

import { usePathname } from "next/navigation";
import { BsWhatsapp } from "react-icons/bs";
import { FaPhoneAlt, FaRegCalendarCheck } from "react-icons/fa";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import { BRANCHES, whatsappUrl as buildWhatsappUrl } from "@/lib/businessProfile";

interface StickyLocalCtaProps {
  whatsappUrl: string;
  budgetHref?: string;
  primaryLabel?: string;
}

export default function StickyLocalCta({
  whatsappUrl,
  budgetHref = "/presupuesto-reparacion#solicitar-presupuesto",
  primaryLabel = "Pedir presupuesto",
}: StickyLocalCtaProps) {
  const pathname = usePathname();
  // En el formulario la barra tapaba los botones de envío.
  if (pathname?.startsWith("/tienda") || pathname?.startsWith("/checkout") || pathname === "/presupuesto-reparacion") return null;
  // En la página de una sucursal, directo a esa sede: no hay nada que elegir.
  const branch = BRANCHES.find((item) => item.url === pathname);

  return (
    <>
      {/* ponytail: unica variante. El panel flotante de escritorio se elimino:
          dos botones al alcance del pulgar cubren el mismo objetivo sin tapar
          contenido, y hay una sola cosa que mantener. */}
      <div className="tc-sticky-cta fixed inset-x-0 bottom-0 z-40 md:hidden border-t border-tc-mist bg-tc-paper/95 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 dark:border-tc-paper/10 dark:bg-tc-canvas/95">
        <div className="mx-auto flex max-w-lg gap-2">
          <TrackedCtaLink
            href={branch ? buildWhatsappUrl(branch.whatsappText, branch.whatsapp) : whatsappUrl}
            directBranch={Boolean(branch)}
            eventName={branch ? "whatsapp_click" : undefined}
            ctaName="sticky_whatsapp_mobile"
            ctaLocation="sticky_local_cta_mobile"
            ctaVariant="whatsapp"
            external
            target="_blank"
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-tc-success-ink text-sm font-semibold text-tc-paper [touch-action:manipulation] active:scale-[0.98]"
          >
            <BsWhatsapp className="text-base" />
            WhatsApp
          </TrackedCtaLink>
          {branch ? (
            <TrackedCtaLink
              href={`tel:${branch.phone.replace(/[^+\d]/g, "")}`}
              external
              ctaName="sticky_phone_mobile"
              ctaLocation="sticky_local_cta_mobile"
              ctaVariant="phone"
              eventName="phone_click"
              ariaLabel={`Llamar a ${branch.shortName}`}
              className="inline-flex min-h-12 min-w-12 items-center justify-center rounded-full border border-tc-line text-tc-charcoal dark:border-tc-paper/20 dark:text-tc-silk"
            >
              <FaPhoneAlt aria-hidden />
            </TrackedCtaLink>
          ) : null}
          <TrackedCtaLink
            href={budgetHref}
            ctaName="sticky_budget_mobile"
            ctaLocation="sticky_local_cta_mobile"
            ctaVariant="primary"
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-tc-action text-sm font-semibold text-tc-paper [touch-action:manipulation] active:scale-[0.98]"
          >
            <FaRegCalendarCheck className="text-sm" />
            {primaryLabel}
          </TrackedCtaLink>
        </div>
      </div>
    </>
  );
}
