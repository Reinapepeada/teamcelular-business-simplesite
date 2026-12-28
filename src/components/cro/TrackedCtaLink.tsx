"use client";

import Link from "next/link";
// GA4 lo recibe via recordLeadInteraction; usar el wrapper duplicaria el evento.
import { track } from "@vercel/analytics";
import type { MouseEventHandler, ReactNode } from "react";
import {
  recordLeadInteraction,
  type LeadInteractionCtaVariant,
} from "@/lib/analytics/leadInteractions";
import BranchWhatsAppButton from "@/components/cro/BranchSelector";
import { branchFromHref } from "@/lib/branchPreference";

type CtaVariant = LeadInteractionCtaVariant;

interface TrackedCtaLinkProps {
  href: string;
  className?: string;
  children: ReactNode;
  ctaName: string;
  ctaLocation: string;
  ctaVariant?: CtaVariant;
  eventName?: string;
  external?: boolean;
  target?: string;
  rel?: string;
  prefetch?: boolean;
  ariaLabel?: string;
  directBranch?: boolean;
}

function trackCta(
  eventName: string,
  ctaName: string,
  ctaLocation: string,
  ctaVariant: CtaVariant,
  href: string,
) {
  track(eventName, {
    cta_name: ctaName,
    cta_location: ctaLocation,
    cta_variant: ctaVariant,
    destination: href,
  });

  // Los enlaces directos usan el mismo evento que el selector y los enlaces sueltos.
  let measured = eventName;
  if (eventName === "cta_click") {
    if (ctaVariant === "whatsapp" && href.startsWith("https://wa.me/")) measured = "branch_whatsapp_redirect";
    else if (href.startsWith("tel:")) measured = "phone_click";
    else if (/^https:\/\/maps\.google\./.test(href)) measured = "directions_click";
  }
  recordLeadInteraction({
    eventName: measured,
    ctaName,
    ctaLocation,
    ctaVariant,
    destination: href,
    preferredBranch: branchFromHref(href),
  });
}

export default function TrackedCtaLink({
  href,
  className,
  children,
  ctaName,
  ctaLocation,
  ctaVariant = "other",
  eventName = "cta_click",
  external = false,
  target,
  rel,
  prefetch,
  ariaLabel,
  directBranch = false,
}: TrackedCtaLinkProps) {
  const handleClick: MouseEventHandler<HTMLAnchorElement> = () => {
    trackCta(eventName, ctaName, ctaLocation, ctaVariant, href);
  };

  const safeRel = target === "_blank" ? rel || "noopener noreferrer" : rel;

  if (ctaVariant === "whatsapp" && external && !directBranch) {
    let message: string | undefined;
    try {
      message = new URL(href).searchParams.get("text") || undefined;
    } catch {
      message = undefined;
    }
    return (
      <BranchWhatsAppButton
        ctaName={ctaName}
        ctaLocation={ctaLocation}
        className={className}
        message={message}
        ariaLabel={ariaLabel}
      >
        {children}
      </BranchWhatsAppButton>
    );
  }

  if (external) {
    return (
      <a
        href={href}
        onClick={handleClick}
        className={className}
        target={target}
        rel={safeRel}
        aria-label={ariaLabel}
        data-cta-location={ctaLocation}
        data-cta-name={ctaName}
        data-cta-variant={ctaVariant}
        data-analytics-tracked="true"
        data-whatsapp-tracked={ctaVariant === "whatsapp" ? "true" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      data-cta-name={ctaName}
      data-cta-location={ctaLocation}
      data-cta-variant={ctaVariant}
      data-analytics-tracked="true"
      onClick={handleClick}
      className={className}
      target={target}
      rel={safeRel}
      prefetch={prefetch}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}
