import type { MetadataRoute } from "next";
import { FPC_GUIDE } from "@/lib/fpcGuide";
import { REPAIR_CASE } from "@/lib/repairCase";
import { ZEKES_GUIDE } from "@/lib/zekesGuide";
import { INFO_GUIDE_LIST } from "@/lib/infoGuides";
import { PRICES_UPDATED } from "@/lib/repairPrices";
import { BRAND_GUIDE_LIST, getBrandGuideConfig } from "@/app/(site)/guias/brandGuideConfigs";

// Revalidate sitemap every 24 hours
export const revalidate = 86400;
export const dynamic = "force-dynamic";
export const maxDuration = 30;

const SITE_URL =
  process.env.NEXT_PUBLIC_BASE_URL?.trim() || "https://teamcelular.com";
const STORE_API_URL = process.env.NEXT_PUBLIC_STORE_API_URL?.trim() || SITE_URL;

function slugify(text = "") {
  return text
    .toString()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

// Categories come from the same published catalog used by the store filters.
async function getCategoriesForSitemap(signal: AbortSignal): Promise<string[]> {
  try {
    const endpoint = new URL("/store/facets", STORE_API_URL).toString();
    const response = await fetch(endpoint, {
      next: { revalidate: 86400 }, // Cache for 24 hours
      signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = (await response.json()) as { categories?: unknown };
    if (!Array.isArray(data.categories) || !data.categories.every((category) => typeof category === "string")) {
      throw new Error("Respuesta inválida de categorías publicadas");
    }
    return data.categories;
  } catch (error) {
    console.error("Error fetching store facets for sitemap:", error);
    throw error;
  }
}

/** Solo slugs de publicaciones WEB activas; la API pública aplica ese filtro. */
async function getProductsForSitemap(signal: AbortSignal): Promise<string[]> {
  const slugs = new Set<string>();
  try {
    let page = 1;
    let total = 0;
    do {
      const endpoint = new URL(`/store/products?page=${page}&size=60`, STORE_API_URL);
      const response = await fetch(endpoint, { cache: "no-store", signal });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const data = (await response.json()) as {
        items?: { slug?: unknown }[];
        total?: number;
      };
      if (!Array.isArray(data.items) || !Number.isSafeInteger(data.total) || data.total! < 0) {
        throw new Error("Respuesta inválida del catálogo público");
      }
      for (const item of data.items) {
        if (typeof item.slug === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.slug)) {
          slugs.add(item.slug);
        }
      }
      total = data.total!;
      if (data.items.length === 0) {
        if ((page - 1) * 60 < total) throw new Error("Catálogo público incompleto");
        break;
      }
      page += 1;
    } while ((page - 1) * 60 < total);
  } catch (error) {
    console.error("Error fetching published products for sitemap:", error);
    throw error;
  }
  return [...slugs];
}

// Paginas principales con alta prioridad
const mainPages = [
  { path: "", priority: 1.0, changeFreq: "weekly" as const },
  { path: "ai", priority: 0.6, changeFreq: "monthly" as const },
  { path: "reparaciones", priority: 0.95, changeFreq: "weekly" as const },
  {
    path: "reparaciones/cambio-bateria-caba",
    priority: 0.9,
    changeFreq: "weekly" as const,
  },
  {
    path: "reparaciones/cambio-bateria-iphone-caba",
    priority: 0.9,
    changeFreq: "weekly" as const,
  },
  {
    path: "reparaciones/cambio-pantalla-caba",
    priority: 0.9,
    changeFreq: "weekly" as const,
  },
  {
    path: "reparaciones/cambio-pin-carga-caba",
    priority: 0.9,
    changeFreq: "weekly" as const,
  },
  {
    path: "reparaciones/eliminar-virus-celular-caba",
    priority: 0.9,
    changeFreq: "monthly" as const,
  },
  {
    path: "reparaciones/cambio-camara-caba",
    priority: 0.88,
    changeFreq: "weekly" as const,
  },
  {
    path: "reparaciones/reparacion-audio-celular-caba",
    priority: 0.88,
    changeFreq: "weekly" as const,
  },
  {
    path: "reparaciones/recuperacion-celular-mojado-caba",
    priority: 0.88,
    changeFreq: "weekly" as const,
  },
  {
    path: "reparaciones/reparacion-placa-caba",
    priority: 0.9,
    changeFreq: "weekly" as const,
  },
  {
    path: "reparaciones/reparacion-notebook-caba",
    priority: 0.88,
    changeFreq: "monthly" as const,
  },
  {
    path: "reparaciones/reparacion-tablets-caba",
    priority: 0.88,
    changeFreq: "monthly" as const,
  },
  {
    path: "reparaciones/iphone/11",
    priority: 0.86,
    changeFreq: "monthly" as const,
  },
  {
    path: "reparaciones/iphone/12",
    priority: 0.86,
    changeFreq: "monthly" as const,
  },
  {
    path: "reparaciones/iphone/13",
    priority: 0.86,
    changeFreq: "monthly" as const,
  },
  {
    path: "reparaciones/iphone/13-mini",
    priority: 0.84,
    changeFreq: "monthly" as const,
  },
  {
    path: "reparaciones/iphone/13-pro",
    priority: 0.84,
    changeFreq: "monthly" as const,
  },
  {
    path: "reparaciones/iphone/14",
    priority: 0.85,
    changeFreq: "monthly" as const,
  },
  {
    path: "reparaciones/iphone/14-pro",
    priority: 0.84,
    changeFreq: "monthly" as const,
  },
  {
    path: "reparaciones/xiaomi/redmi-note-13",
    priority: 0.84,
    changeFreq: "monthly" as const,
  },
  {
    path: "reparaciones/iphone/14-pro-max",
    priority: 0.86,
    changeFreq: "monthly" as const,
  },
  {
    path: "reparaciones/cambio-flex-caba",
    priority: 0.85,
    changeFreq: "weekly" as const,
  },
  {
    path: "reparaciones/cambio-tapa-caba",
    priority: 0.85,
    changeFreq: "weekly" as const,
  },
  { path: "sucursales", priority: 0.85, changeFreq: "monthly" as const },
  {
    path: "sucursales/caba/recoleta",
    priority: 0.9,
    changeFreq: "monthly" as const,
  },
  {
    path: "sucursales/caba/belgrano",
    priority: 0.88,
    changeFreq: "monthly" as const,
  },
  { path: "zonas/palermo", priority: 0.55, changeFreq: "monthly" as const },
  { path: "zonas/balvanera", priority: 0.55, changeFreq: "monthly" as const },
  {
    path: "presupuesto-reparacion",
    priority: 0.95,
    changeFreq: "weekly" as const,
  },
  { path: "contacto", priority: 0.9, changeFreq: "monthly" as const },
  { path: "tienda", priority: 0.9, changeFreq: "daily" as const },
  { path: "lab", priority: 0.82, changeFreq: "monthly" as const },
  {
    path: "en/phone-repair-buenos-aires",
    priority: 0.85,
    changeFreq: "monthly" as const,
  },
  { path: "sobrenosotros", priority: 0.7, changeFreq: "monthly" as const },
  { path: "envios", priority: 0.3, changeFreq: "yearly" as const },
  { path: "devoluciones", priority: 0.3, changeFreq: "yearly" as const },
  { path: "terminos", priority: 0.3, changeFreq: "yearly" as const },
  { path: "privacidad", priority: 0.3, changeFreq: "yearly" as const },
];

// Guias y contenido educativo
const guidePages = [
  { path: ZEKES_GUIDE.path.slice(1), priority: 0.6, changeFreq: "monthly" as const },
  { path: FPC_GUIDE.path.slice(1), priority: 0.7, changeFreq: "monthly" as const },
  { path: REPAIR_CASE.path.slice(1), priority: 0.7, changeFreq: "monthly" as const },
  ...INFO_GUIDE_LIST.map((guide) => ({ path: guide.path.slice(1), priority: 0.7, changeFreq: "monthly" as const })),
  {
    path: "guias/reparar-celular-o-comprar-otro",
    priority: 0.78,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/team-celular-vs-gofix-view-phone",
    priority: 0.76,
    changeFreq: "monthly" as const,
  },
  { path: "guias", priority: 0.8, changeFreq: "weekly" as const },
  {
    path: "guias/reparacion-iphone-buenos-aires",
    priority: 0.85,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/reparacion-samsung-buenos-aires",
    priority: 0.84,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/reparacion-xiaomi-buenos-aires",
    priority: 0.84,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/reparacion-motorola-buenos-aires",
    priority: 0.84,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/reparacion-google-pixel-buenos-aires",
    priority: 0.8,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/reparacion-honor-buenos-aires",
    priority: 0.8,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/reparacion-poco-buenos-aires",
    priority: 0.82,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/reparacion-oppo-buenos-aires",
    priority: 0.8,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/reparacion-infinix-buenos-aires",
    priority: 0.78,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/reparacion-zte-buenos-aires",
    priority: 0.78,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/reparacion-tecno-buenos-aires",
    priority: 0.78,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/reparacion-alcatel-buenos-aires",
    priority: 0.76,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/reparacion-asus-buenos-aires",
    priority: 0.79,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/reparacion-oneplus-buenos-aires",
    priority: 0.8,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/reparacion-huawei-buenos-aires",
    priority: 0.8,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/reparacion-tcl-buenos-aires",
    priority: 0.77,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/presupuesto-service-oficial-segunda-opinion",
    priority: 0.82,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/soporte-empresas-servicio-tecnico",
    priority: 0.75,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/mantenimiento-preventivo-celulares",
    priority: 0.75,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/cambio-bateria-celular",
    priority: 0.75,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/reparacion-pantalla-celular",
    priority: 0.78,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/pin-de-carga-suelto-solucion",
    priority: 0.76,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/celular-mojado-que-hacer",
    priority: 0.76,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/face-id-touch-id-no-funciona",
    priority: 0.76,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/pantalla-con-lineas-causas-reparacion",
    priority: 0.76,
    changeFreq: "monthly" as const,
  },
  {
    path: "guias/celular-con-virus-que-hacer",
    priority: 0.76,
    changeFreq: "monthly" as const,
  },
];

// lastmod solo donde la página ya muestra una fecha real de contenido, tomada de la
// misma constante que usa la página. El resto va sin fecha: una fecha de build
// igual en todas las URLs hace que Google deje de confiar en el campo.
const KNOWN_MODIFIED: Record<string, string> = {
  [ZEKES_GUIDE.path.slice(1)]: ZEKES_GUIDE.publishedTime,
  // Muestran la fecha de la lista de precios.
  "reparaciones/cambio-pantalla-caba": PRICES_UPDATED,
  "sucursales/caba/recoleta": PRICES_UPDATED,
  "sucursales/caba/belgrano": PRICES_UPDATED,
  "presupuesto-reparacion": PRICES_UPDATED,
  // Plazo con seña y garantía por marca.
  "reparaciones/cambio-bateria-caba": "2026-12-28T00:00:00-03:00",
  // Igual al MODIFIED_TIME de cada guía: lo comprueba sitemap-commerce-contract.test.mjs.
  "guias/reparacion-iphone-buenos-aires": "2026-12-28T00:00:00Z",
  "guias/reparacion-samsung-buenos-aires": "2026-12-28T00:00:00Z",
  "guias/reparacion-motorola-buenos-aires": "2026-12-28T00:00:00Z",
  "guias/reparacion-xiaomi-buenos-aires": "2026-12-28T00:00:00Z",
  // Batería de iPhone 13 a $95.000, confirmada por el negocio ese día.
  "reparaciones/iphone/13": "2026-12-20T00:00:00-03:00",
  [FPC_GUIDE.path.slice(1)]: FPC_GUIDE.modifiedTime,
  [REPAIR_CASE.path.slice(1)]: REPAIR_CASE.publishedTime,
  ...Object.fromEntries(INFO_GUIDE_LIST.map((guide) => [guide.path.slice(1), guide.publishedTime])),
  ...Object.fromEntries(
    BRAND_GUIDE_LIST.map((guide) => [guide.path.slice(1), getBrandGuideConfig(guide.slug).modifiedTime]),
  ),
};
const lastModifiedOf = (path: string) => (KNOWN_MODIFIED[path] ? { lastModified: KNOWN_MODIFIED[path] } : {});

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Un plazo para facetas y todas las páginas; una falla no publica un XML parcial.
  const signal = AbortSignal.timeout(8_000);
  const homeLanguages = {
    "es-AR": SITE_URL,
    en: `${SITE_URL}/en/phone-repair-buenos-aires`,
    "x-default": SITE_URL,
  };
  const [categories, productSlugs] = await Promise.all([
    getCategoriesForSitemap(signal), getProductsForSitemap(signal),
  ]);

  const mainSitemap = mainPages.map((page) => ({
    url: page.path ? `${SITE_URL}/${page.path}` : SITE_URL,
    ...lastModifiedOf(page.path),
    changeFrequency: page.changeFreq,
    priority: page.priority,
    alternates: {
      languages: !page.path || page.path === "en/phone-repair-buenos-aires"
        ? homeLanguages
        : { "es-AR": `${SITE_URL}/${page.path}` },
    },
  }));

  const guidesSitemap = guidePages.map((page) => ({
    url: `${SITE_URL}/${page.path}`,
    ...lastModifiedOf(page.path),
    changeFrequency: page.changeFreq,
    priority: page.priority,
    alternates: {
      languages: {
        "es-AR": `${SITE_URL}/${page.path}`,
      },
    },
  }));

  const categorySlugs = Array.from(
    new Set(categories.map(slugify).filter(Boolean)),
  );
  const categoryEntries = categorySlugs.map((slug) => ({
    url: `${SITE_URL}/tienda/categoria/${slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
    alternates: {
      languages: {
        "es-AR": `${SITE_URL}/tienda/categoria/${slug}`,
      },
    },
  }));

  const productEntries = productSlugs.map((slug) => ({
    url: `${SITE_URL}/tienda/${slug}`,
    changeFrequency: "daily" as const,
    priority: 0.65,
    alternates: { languages: { "es-AR": `${SITE_URL}/tienda/${slug}` } },
  }));

  return [...mainSitemap, ...guidesSitemap, ...categoryEntries, ...productEntries];
}
