import type { CaptureResult, PostHog } from "posthog-js";
import { isGa4ProductionHost } from "./ga4";
import { MEASUREMENT_EVENTS, MEASUREMENT_VERSION, pageType, sanitizeMeasurementProperties } from "./measurement";
import { browserAttribution } from "./attribution";
import { sanitizePostHogException } from "./posthogErrors";

declare global {
  interface Window {
    posthog?: PostHog;
    tcMeasure?: typeof measure;
  }
}
const PROPERTIES = new Set([
  "token", "distinct_id", "$device_id", "$session_id", "$window_id",
  "$lib", "$lib_version", "$is_identified", "$process_person_profile",
  "$browser", "$browser_version", "$os", "$os_version", "$device_type",
  "$screen_height", "$screen_width", "$viewport_height", "$viewport_width",
]);

export function isPostHogPublicPage(hostname: string, pathname: string): boolean {
  return isGa4ProductionHost(hostname) && !/^\/(admin|api)(\/|$)/i.test(pathname);
}

// Pantallas con datos del comprador: sólo eventos de resultado, nunca autocapture.
const RESTRICTED_EVENTS: Record<string, string[]> = {
  "/checkout": ["purchase", "payment_result", "checkout_error"],
  "/cuenta": ["account_code_request", "account_login", "account_logout"],
};

export function blockedOnPrivatePage(pathname: string, eventName: string): boolean {
  const prefix = Object.keys(RESTRICTED_EVENTS).find(p => pathname === p || pathname.startsWith(`${p}/`));
  return prefix !== undefined && !RESTRICTED_EVENTS[prefix].includes(eventName);
}

export function isPostHogErrorPage(hostname: string, pathname: string): boolean {
  return isPostHogPublicPage(hostname, pathname) && !/^\/checkout(\/|$)/i.test(pathname);
}

// ponytail: una lista permitida evita reenviar respuestas, destinos de WhatsApp o parámetros de URL.
export function sanitizePostHogEvent(event: CaptureResult | null): CaptureResult | null {
  if (!event || (!MEASUREMENT_EVENTS.has(event.event) && !["$exception", "$pageleave", "$autocapture"].includes(event.event))) return null;
  if (event.event === "$autocapture" && event.properties.$event_type !== "click") return null;

  let url: URL;
  try {
    url = new URL(event.properties.$current_url);
  } catch {
    return null;
  }
  if (!isPostHogPublicPage(url.hostname, url.pathname)) return null;
  if (blockedOnPrivatePage(url.pathname, event.event)) return null;
  if (event.event === "page_engagement" && typeof event.properties.content_path === "string"
    && /^\/(?!\/)[^?#]*$/.test(event.properties.content_path)) {
    url = new URL(event.properties.content_path, url.origin);
  }

  const exception = event.event === "$exception" ? sanitizePostHogException(event.properties) : null;
  if (event.event === "$exception" && (!exception || !isPostHogErrorPage(url.hostname, url.pathname))) return null;

  const metadata = Object.fromEntries(
    Object.entries(event.properties).filter(([key]) => PROPERTIES.has(key)),
  );
  const userAgent = event.properties.$raw_user_agent;
  if (typeof userAgent === "string" && userAgent.length <= 1024 && /^[\x20-\x7e]+$/.test(userAgent)) {
    metadata.$raw_user_agent = userAgent;
  }
  // ponytail: conservar sólo duración, ruta pública y scroll numérico del SDK, no su contexto del DOM.
  const previousPath = event.properties.$prev_pageview_pathname;
  if (["$pageview", "$pageleave"].includes(event.event) && typeof previousPath === "string" && /^\/(?!\/)/.test(previousPath)) {
    const previous = new URL(previousPath, url.origin);
    if (isPostHogPublicPage(previous.hostname, previous.pathname) && !/^\/(checkout|cuenta)(\/|$)/.test(previous.pathname)) {
      metadata.$prev_pageview_pathname = previous.pathname;
      for (const key of ["$prev_pageview_duration", "$prev_pageview_max_scroll_percentage", "$prev_pageview_last_scroll_percentage"]) {
        const value = event.properties[key];
        if (typeof value === "number" && Number.isFinite(value) && value >= 0 && (key === "$prev_pageview_duration" || value <= 100)) metadata[key] = value;
      }
    }
  }
  if (event.event === "$autocapture") metadata.$event_type = "click";
  // Del INP sólo fases y estado de carga (números y enumerados): dicen si el retraso es de scripts,
  // de nuestros manejadores o del render, sin selector ni contexto del DOM.
  const inp = event.event === "$web_vitals" ? event.properties.$web_vitals_INP_event?.attribution : null;
  const inpPhases = inp ? { inp_input_delay: inp.inputDelay, inp_processing_duration: inp.processingDuration,
    inp_presentation_delay: inp.presentationDelay, inp_load_state: inp.loadState, inp_interaction_type: inp.interactionType } : {};
  event.properties = exception ? { ...metadata, ...exception } : { ...metadata, ...sanitizeMeasurementProperties({
    ...browserAttribution(), ...event.properties, ...inpPhases,
  }), measurement_version: MEASUREMENT_VERSION, page_type: pageType(url.pathname) };
  event.properties.$current_url = `${url.origin}${url.pathname}`;
  event.properties.$pathname = url.pathname;
  return event;
}

export function capturePostHogEvent(eventName: string, properties: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || !window.location || !isPostHogPublicPage(window.location.hostname, window.location.pathname)) return;
  if (!MEASUREMENT_EVENTS.has(eventName)) return;
  try { window.posthog?.capture(eventName, sanitizeMeasurementProperties(properties)); } catch { /* Medir no interrumpe la compra. */ }
}

export function measure(eventName: string, properties: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || !window.location || !isPostHogPublicPage(window.location.hostname, window.location.pathname)
    || !MEASUREMENT_EVENTS.has(eventName) || window.navigator?.doNotTrack === "1") return;
  if (blockedOnPrivatePage(window.location.pathname || "/", eventName)) return;
  const safe = { ...sanitizeMeasurementProperties({ ...browserAttribution(), ...properties }),
    measurement_version: MEASUREMENT_VERSION, page_type: pageType(eventName === "page_engagement" && typeof properties.content_path === "string"
      ? properties.content_path : window.location.pathname || "/") };
  capturePostHogEvent(eventName, safe);
  try { window.gtag?.("event", eventName, { ...safe,
    page_location: `${window.location.origin || "https://teamcelular.com"}${window.location.pathname || "/"}`,
  }); } catch { /* Cada destino es independiente. */ }
}

export function capturePostHogException(error: Error) {
  if (typeof window === "undefined" || !isPostHogErrorPage(window.location.hostname, window.location.pathname)) return;
  try { window.posthog?.captureException(error); } catch { /* Conservar la pantalla de recuperación. */ }
}
