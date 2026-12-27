import { channel, safeLabel, socialNetwork } from "./measurement";

const FIRST_TOUCH_KEYWORD_MS = 30 * 24 * 60 * 60 * 1000;

export function sanitizeReelKeyword(value: unknown): string | null {
  // "link_in_bio" lo pone Instagram en el link del perfil: no es la palabra de ningún reel.
  if (typeof value !== "string" || value.toLowerCase() === "link_in_bio") return null;
  const keyword = value.normalize("NFD").replace(/\p{M}/gu, "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 24);
  return keyword || null;
}

const isSocial = (medium: unknown) => typeof medium === "string" && medium.toLowerCase() === "social";

type Touch = Record<string, unknown> | undefined;

/** Red y palabra del mismo contacto: visita actual, sesión o, si no, el primer contacto de hasta 30 días. */
export function socialTouch(
  current: Touch, session: Touch, first: Touch, firstCreatedAt: number, now: number,
): { social_source?: string; reel_keyword?: string } {
  const recentFirst = now - firstCreatedAt < FIRST_TOUCH_KEYWORD_MS ? first : undefined;
  const touch = [current, session, recentFirst].find(item => item && (isSocial(item.utm_medium) || socialNetwork(item.utm_source)));
  if (!touch) return {};
  const keyword = isSocial(touch.utm_medium) ? sanitizeReelKeyword(touch.utm_content) : null;
  return {
    ...(typeof touch.utm_source === "string" ? { social_source: touch.utm_source } : {}),
    ...(keyword ? { reel_keyword: keyword } : {}),
  };
}

export function acquisition(url: string, referrer: string): Record<string, string> {
  const current = new URL(url);
  let domain = "";
  try { domain = new URL(referrer).hostname; } catch { /* Entrada directa. */ }
  if (domain === current.hostname || ["teamcelular.com", "www.teamcelular.com"].includes(domain)) domain = "";
  // Mercado Pago es una vuelta del checkout, no un nuevo canal de adquisición.
  if (/(^|\.)(mercadopago\.(com|com\.ar)|mercadolibre\.com)$/.test(domain)) domain = "";
  const campaign = Object.fromEntries(["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"]
    .flatMap(key => { const value = safeLabel(current.searchParams.get(key)); return value ? [[key, value]] : []; }));
  const source = campaign.utm_source || domain || "direct";
  const medium = campaign.utm_medium || (domain ? "referral" : "none");
  return { ...campaign, utm_source: source, utm_medium: medium,
    referrer_domain: domain || "direct", entry_path: current.pathname,
    acquisition_channel: channel(source.toLowerCase(), medium.toLowerCase()) };
}

export function browserAttribution(): Record<string, unknown> {
  if (typeof window === "undefined" || typeof window.location?.href !== "string") return {};
  const current = acquisition(window.location.href, typeof document === "undefined" ? "" : document.referrer);
  try {
    const now = Date.now();
    const raw = window.localStorage.getItem("tc.analytics.attribution.v1");
    const stored = raw ? JSON.parse(raw) : null;
    const fresh = stored && typeof stored.updated === "number" && now - stored.updated < 30 * 60 * 1000;
    const session = fresh ? stored.session : current;
    const first = stored?.first && now - stored.created < 90 * 24 * 60 * 60 * 1000 ? stored.first : current;
    window.localStorage.setItem("tc.analytics.attribution.v1", JSON.stringify({
      first, session, created: first === current ? now : stored.created, updated: now,
    }));
    const created = first === current ? now : stored.created;
    // Un link de red nuevo gana aunque la sesión anterior siga viva.
    return { ...session, first_source: first.utm_source, first_medium: first.utm_medium,
      first_campaign: first.utm_campaign, first_content: first.utm_content, first_term: first.utm_term,
      first_landing_path: first.entry_path, ...socialTouch(current, session, first, created, now) };
  } catch {
    return { ...current, ...socialTouch(current, undefined, undefined, 0, Date.now()) };
  }
}
