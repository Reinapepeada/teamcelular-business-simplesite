import { browserAttribution, sanitizeReelKeyword } from "./attribution";
import { socialNetwork } from "./measurement";

export { sanitizeReelKeyword } from "./attribution";

// Red social y palabra clave del reel (utm_content) que trajeron la visita: llegan al texto de WhatsApp.
const WHATSAPP_HOSTS = new Set(["wa.me", "www.wa.me", "api.whatsapp.com"]);
const DEFAULT_TEXT = "Hola Team Celular!";

export interface SocialOrigin { network: string | null; keyword: string | null }

const NO_ORIGIN: SocialOrigin = { network: null, keyword: null };

export function socialOrigin(): SocialOrigin {
  // Sin seguimiento pedido por el navegador no se agrega nada ni se lee el origen.
  if (typeof window === "undefined" || window.navigator?.doNotTrack === "1") return NO_ORIGIN;
  const { social_source, reel_keyword } = browserAttribution();
  return {
    network: socialNetwork(social_source),
    keyword: typeof reel_keyword === "string" ? reel_keyword : null,
  };
}

/** "Vengo de Instagram", "Vengo por MOJADO" o "Vengo por MOJADO de Instagram"; null si no vino de una red. */
export function originText({ network, keyword }: SocialOrigin): string | null {
  const safe = sanitizeReelKeyword(keyword);
  if (safe) return network ? `Vengo por ${safe} de ${network}` : `Vengo por ${safe}`;
  return network ? `Vengo de ${network}` : null;
}

export function isWhatsappUrl(href: string): boolean {
  try {
    return WHATSAPP_HOSTS.has(new URL(href).hostname.toLowerCase());
  } catch {
    return false;
  }
}

/** Agrega el origen al texto prellenado de un enlace de WhatsApp, sin duplicarlo. */
export function withOrigin(href: string, origin: SocialOrigin): string {
  const label = originText(origin);
  if (!label || !isWhatsappUrl(href)) return href;
  const url = new URL(href);
  const text = url.searchParams.get("text") ?? "";
  if (/vengo (?:por|de) /i.test(text)) return href;
  // Al principio: se lee en la lista de chats y el cliente completa modelo y falla al final.
  const next = `(${label}) ${text || DEFAULT_TEXT}`;
  url.searchParams.delete("text");
  // encodeURIComponent y no searchParams: WhatsApp no siempre decodifica "+" como espacio.
  const query = url.search ? `${url.search}&` : "?";
  return `${url.origin}${url.pathname}${query}text=${encodeURIComponent(next)}${url.hash}`;
}

interface ClickTarget { closest?: (selector: string) => { href: string } | null }

/** Reescribe en captura el href de cualquier enlace a WhatsApp antes de que el navegador navegue. */
export function installReelWhatsappRewrite(
  doc: Pick<Document, "addEventListener">,
  origin: () => SocialOrigin = socialOrigin,
) {
  const rewrite = (event: Event) => {
    const target = event.target as ClickTarget | null;
    const anchor = target?.closest?.("a[href]");
    if (!anchor || !isWhatsappUrl(anchor.href)) return;
    try {
      const next = withOrigin(anchor.href, origin());
      if (next !== anchor.href) anchor.href = next;
    } catch { /* La atribución nunca bloquea el contacto. */ }
  };
  doc.addEventListener("click", rewrite, true);
  doc.addEventListener("auxclick", rewrite, true);
}
