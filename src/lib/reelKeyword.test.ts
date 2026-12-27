import assert from "node:assert/strict";
import { test } from "node:test";
import { channel, sanitizeMeasurementProperties } from "./analytics/measurement";
import { sanitizeReelKeyword, socialTouch } from "./analytics/attribution";
import { installReelWhatsappRewrite, originText, socialOrigin, withOrigin, type SocialOrigin } from "./analytics/reelKeyword";

const DAY = 24 * 60 * 60 * 1000;
const social = { utm_source: "instagram", utm_medium: "social", utm_content: "paciente" };

function browser(t: { after: (fn: () => void) => void }, href: string, stored?: unknown, doNotTrack?: string) {
  const original = Object.getOwnPropertyDescriptor(globalThis, "window");
  t.after(() => {
    if (original) Object.defineProperty(globalThis, "window", original);
    else Reflect.deleteProperty(globalThis, "window");
  });
  const data = new Map<string, string>();
  if (stored) data.set("tc.analytics.attribution.v1", JSON.stringify(stored));
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: {
      location: { href }, navigator: { doNotTrack },
      localStorage: { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => data.set(key, value) },
    },
  });
}

test("la palabra del reel se limpia: sólo A-Z0-9, mayúsculas y 24 caracteres", () => {
  assert.equal(sanitizeReelKeyword("paciente"), "PACIENTE");
  assert.equal(sanitizeReelKeyword("pan-ta lla_2!"), "PANTALLA2");
  assert.equal(sanitizeReelKeyword("a".repeat(40)), "A".repeat(24));
  assert.equal(sanitizeReelKeyword("¡¿ !"), null);
  assert.equal(sanitizeReelKeyword("cámara"), "CAMARA");
  assert.equal(sanitizeReelKeyword("señal"), "SENAL");
  assert.equal(sanitizeReelKeyword(undefined), null);
  assert.equal(sanitizeReelKeyword("link_in_bio"), null);
});

const bio = "https://teamcelular.com/?utm_source=ig&utm_medium=social&utm_content=link_in_bio";
const DIRECT = { utm_source: "direct", utm_medium: "none" };

test("red y palabra salen del mismo contacto, con primer contacto social de hasta 30 días", () => {
  const now = Date.now();
  const paciente = { social_source: "instagram", reel_keyword: "PACIENTE" };
  assert.deepEqual(socialTouch(DIRECT, social, undefined, 0, now), paciente);
  assert.deepEqual(socialTouch(DIRECT, DIRECT, social, now - 29 * DAY, now), paciente);
  assert.deepEqual(socialTouch(DIRECT, DIRECT, social, now - 31 * DAY, now), {});
  // El perfil de Instagram no hereda la palabra de un reel de TikTok anterior.
  const profile = { utm_source: "ig", utm_medium: "social", utm_content: "link_in_bio" };
  assert.deepEqual(socialTouch(profile, profile, { ...social, utm_source: "tiktok" }, now, now), { social_source: "ig" });
  const cpc = { utm_source: "google", utm_medium: "cpc", utm_content: "paciente" };
  assert.deepEqual(socialTouch(cpc, cpc, cpc, now, now), {});
});

test("el link del perfil de Instagram se reconoce, también al volver días después", (t) => {
  browser(t, bio);
  assert.deepEqual(socialOrigin(), { network: "Instagram", keyword: null });
  const first = { utm_source: "ig", utm_medium: "social", utm_content: "link_in_bio", entry_path: "/" };
  const old = Date.now() - 2 * DAY;
  browser(t, "https://teamcelular.com/", { first, session: first, created: old, updated: old });
  assert.deepEqual(socialOrigin(), { network: "Instagram", keyword: null });
});

test("el origen respeta Do Not Track y no marca visitas ajenas a redes", (t) => {
  const none = { network: null, keyword: null };
  browser(t, "https://teamcelular.com/?utm_source=tiktok&utm_medium=social&utm_content=bateria");
  assert.deepEqual(socialOrigin(), { network: "TikTok", keyword: "BATERIA" });
  browser(t, bio, undefined, "1");
  assert.deepEqual(socialOrigin(), none);
  browser(t, "https://teamcelular.com/?utm_source=google&utm_medium=organic&utm_campaign=gbp_recoleta");
  assert.deepEqual(socialOrigin(), none);
  browser(t, "https://teamcelular.com/");
  assert.deepEqual(socialOrigin(), none);
});

test("withOrigin agrega el origen al texto de WhatsApp sin duplicarlo", () => {
  const ig: SocialOrigin = { network: "Instagram", keyword: null };
  const reel: SocialOrigin = { network: "Instagram", keyword: "PACIENTE" };
  assert.equal(originText({ network: null, keyword: "PACIENTE" }), "Vengo por PACIENTE");
  assert.equal(withOrigin("https://wa.me/5491151034595?text=Hola%20quiero%20presupuesto", ig),
    "https://wa.me/5491151034595?text=(Vengo%20de%20Instagram)%20Hola%20quiero%20presupuesto");
  assert.equal(withOrigin("https://wa.me/5491151034595", reel),
    "https://wa.me/5491151034595?text=(Vengo%20por%20PACIENTE%20de%20Instagram)%20Hola%20Team%20Celular!");
  assert.equal(withOrigin("https://api.whatsapp.com/send?phone=5491151034595&text=Hola", ig),
    "https://api.whatsapp.com/send?phone=5491151034595&text=(Vengo%20de%20Instagram)%20Hola");
  const once = withOrigin("https://wa.me/1?text=Hola", ig);
  assert.equal(withOrigin(once, ig), once);
  // Sin origen o fuera de WhatsApp, el enlace queda igual.
  assert.equal(withOrigin("https://wa.me/1?text=Hola", { network: null, keyword: null }), "https://wa.me/1?text=Hola");
  assert.equal(withOrigin("https://teamcelular.com/?text=Hola", ig), "https://teamcelular.com/?text=Hola");
  assert.equal(withOrigin("/contacto", ig), "/contacto");
});

test("el listener en captura reescribe el enlace de WhatsApp antes de navegar", () => {
  const listeners: Record<string, { handler: (event: Event) => void; capture: unknown }> = {};
  const doc = { addEventListener: (name: string, handler: (event: Event) => void, capture: unknown) => {
    listeners[name] = { handler, capture };
  } } as unknown as Document;
  let origin: SocialOrigin = { network: "Instagram", keyword: null };
  installReelWhatsappRewrite(doc, () => origin);
  assert.equal(listeners.click.capture, true);
  const click = (href: string) => {
    const anchor = { href };
    listeners.click.handler({ target: { closest: () => anchor } } as unknown as Event);
    return anchor.href;
  };
  assert.equal(click("https://wa.me/1?text=Hola"), "https://wa.me/1?text=(Vengo%20de%20Instagram)%20Hola");
  assert.equal(click("https://teamcelular.com/tienda"), "https://teamcelular.com/tienda");
  origin = { network: null, keyword: null };
  assert.equal(click("https://wa.me/1?text=Hola"), "https://wa.me/1?text=Hola");
});

test("un clic desde el perfil de Instagram cuenta como canal social", () => {
  assert.equal(channel("ig", "social"), "social");
  assert.equal(channel("fb", "social"), "social");
  assert.equal(channel("digital", "referral"), "referral");
});

test("la lista permitida acepta reel_keyword, first_content y first_term, y sigue descartando el resto", () => {
  assert.deepEqual(sanitizeMeasurementProperties({
    reel_keyword: "PACIENTE", first_content: "PACIENTE", first_term: "reels", text: "Hola (Vengo por PACIENTE)",
  }), { reel_keyword: "PACIENTE", first_content: "PACIENTE", first_term: "reels" });
});
