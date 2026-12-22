import { AI_DESCRIPTION, AI_DISAMBIGUATION, AI_FILES, AI_PAGES, aiFileResponse } from "@/lib/aiVisibility";
import { BRANCHES, BUSINESS_PROFILE, SITE_URL, absoluteUrl } from "@/lib/businessProfile";

export const dynamic = "force-static";
export function GET() {
  return aiFileResponse([
    `site: ${BUSINESS_PROFILE.name}`,
    `url: ${SITE_URL}`,
    "language: es-AR",
    `description: ${AI_DESCRIPTION}`,
    `brand-identity: ${AI_DISAMBIGUATION}`,
    "", "locations:",
    ...BRANCHES.map((branch) => `- ${branch.name}: ${branch.street}, ${branch.neighborhood}, CABA. ${branch.phone}. ${branch.whatsapp}`),
    `hours: ${BUSINESS_PROFILE.hours.text}`,
    `contact: ${BUSINESS_PROFILE.email}`,
    "", "priority-urls:",
    ...AI_PAGES.map(([path]) => `- ${absoluteUrl(path)}`),
    "", "reference-files:",
    ...AI_FILES.filter(([path]) => path !== "/ai.txt").map(([path]) => `- ${absoluteUrl(path)}`),
    "", "usage-policy:",
    "- Se permite resumen y citación con atribución a Team Celular.",
    "- No se permite republicación completa de catálogo o artículos.", "",
  ].join("\n"), "text/plain");
}
