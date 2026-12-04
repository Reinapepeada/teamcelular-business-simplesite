"use client";

import { usePathname } from "next/navigation";
import { BsWhatsapp } from "react-icons/bs";
import { FaRegCalendarCheck } from "react-icons/fa";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";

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
  if (pathname?.startsWith("/tienda") || pathname?.startsWith("/checkout")) return null;

  return (
    <>
      {/* ponytail: unica variante. El panel flotante de escritorio se elimino:
          dos botones al alcance del pulgar cubren el mismo objetivo sin tapar
          contenido, y hay una sola cosa que mantener. */}
      <div className="tc-sticky-cta fixed inset-x-0 bottom-0 z-40 md:hidden border-t border-tc-mist bg-tc-paper/95 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] pt-2 dark:border-tc-paper/10 dark:bg-tc-canvas/95">
        <div className="mx-auto flex max-w-lg gap-2">
          <TrackedCtaLink
            href={whatsappUrl}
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
