import TrackedCtaLink from "@/components/cro/TrackedCtaLink";

type GuidePath =
  | "/guias/cambio-bateria-celular"
  | "/guias/mantenimiento-preventivo-celulares"
  | "/guias/reparacion-iphone-buenos-aires"
  | "/guias/reparacion-motorola-buenos-aires"
  | "/guias/reparacion-pantalla-celular"
  | "/guias/reparacion-samsung-buenos-aires"
  | "/guias/reparacion-xiaomi-buenos-aires"
  | "/guias/soporte-empresas-servicio-tecnico";

/** Destino: incluye guias que no tienen bloque propio de interlinks. */
type GuideTarget =
  | GuidePath
  | "/guias/presupuesto-service-oficial-segunda-opinion"
  | "/reparaciones/reparacion-placa-caba";

interface RelatedGuide {
  href: GuideTarget;
  title: string;
  description: string;
}

interface GuideInterlinkConfig {
  guidance: string;
  links: [RelatedGuide, RelatedGuide, RelatedGuide];
}

const GUIDE_INTERLINKS: Record<GuidePath, GuideInterlinkConfig> = {
  "/guias/cambio-bateria-celular": {
    guidance:
      "Si tu equipo calienta o ya no rinde, conviene validar pantalla, carga y mantenimiento antes de cambiar piezas sin diagnóstico.",
    links: [
      {
        href: "/guias/reparacion-pantalla-celular",
        title: "Guía de cambio de pantalla",
        description:
          "Precios por marca y qué cambia entre original, OLED e InCell.",
      },
      {
        href: "/guias/mantenimiento-preventivo-celulares",
        title: "Mantenimiento preventivo",
        description:
          "Qué limpiamos y medimos, cada cuánto conviene y desde cuánto sale.",
      },
      {
        href: "/guias/reparacion-iphone-buenos-aires",
        title: "Reparación de iPhone",
        description:
          "Precio de batería y pantalla de cada modelo, y qué mensaje muestra el equipo después.",
      },
    ],
  },
  "/guias/mantenimiento-preventivo-celulares": {
    guidance:
      "Cuando detectás síntomas tempranos, una guía por falla te ayuda a decidir si necesitás mantenimiento o una reparación puntual.",
    links: [
      {
        href: "/guias/cambio-bateria-celular",
        title: "Cambio de batería",
        description:
          "Cómo saber si la batería está gastada y cuánto sale cambiarla.",
      },
      {
        href: "/guias/reparacion-pantalla-celular",
        title: "Reparación de pantalla",
        description:
          "Precios por marca y qué cambia entre original, OLED e InCell.",
      },
      {
        href: "/guias/soporte-empresas-servicio-tecnico",
        title: "Soporte para empresas",
        description:
          "Desde 5 equipos, con plazos firmados y un reporte por mes.",
      },
    ],
  },
  "/guias/reparacion-iphone-buenos-aires": {
    guidance:
      "Si todavía comparás opciones, revisá otras marcas y una guía por falla para elegir repuesto y alcance de reparación con mejor contexto.",
    links: [
      {
        href: "/guias/reparacion-samsung-buenos-aires",
        title: "Reparación de Samsung",
        description:
          "Precio de pantalla, batería y pin de carga por modelo de Galaxy.",
      },
      {
        href: "/guias/reparacion-motorola-buenos-aires",
        title: "Reparación de Motorola",
        description:
          "Moto G, Edge y E: pantalla, batería y pin de carga.",
      },
      {
        href: "/guias/reparacion-pantalla-celular",
        title: "Guía de cambio de pantalla",
        description:
          "Precios por marca y qué cambia entre original, OLED e InCell.",
      },
    ],
  },
  "/guias/reparacion-pantalla-celular": {
    guidance:
      "Una pantalla rota suele venir con otros síntomas. Estas guías te ayudan a revisar batería, mantenimiento y diagnóstico por marca.",
    links: [
      {
        href: "/guias/cambio-bateria-celular",
        title: "Cambio de batería de celular",
        description:
          "Una batería gastada puede apagar el equipo o bajar el rendimiento.",
      },
      {
        href: "/guias/reparacion-iphone-buenos-aires",
        title: "Reparación de iPhone",
        description:
          "Precio de pantalla por modelo y qué pasa con Face ID al cambiarla.",
      },
      {
        href: "/guias/reparacion-samsung-buenos-aires",
        title: "Reparación de Samsung",
        description:
          "Precio de pantalla, batería y pin de carga por modelo de Galaxy.",
      },
    ],
  },
  "/guias/reparacion-motorola-buenos-aires": {
    guidance:
      "Si estás comparando marcas o buscás referencia por componente, estas guías te dan contexto técnico para decidir con información real.",
    links: [
      {
        href: "/guias/reparacion-samsung-buenos-aires",
        title: "Reparación de Samsung",
        description:
          "Precio de pantalla, batería y pin de carga por modelo de Galaxy.",
      },
      {
        href: "/guias/reparacion-xiaomi-buenos-aires",
        title: "Reparación de Xiaomi",
        description:
          "Diagnóstico de carga rápida, batería y placa en Redmi y POCO.",
      },
      {
        href: "/guias/cambio-bateria-celular",
        title: "Cambio de batería",
        description:
          "Si tu Moto G dura poco o calienta: señales de desgaste y precio.",
      },
    ],
  },
  "/guias/reparacion-samsung-buenos-aires": {
    guidance:
      "Para tomar una decisión completa, compará procesos entre marcas y revisá una guía por componente para alinear costo y resultado esperado.",
    links: [
      {
        href: "/guias/reparacion-iphone-buenos-aires",
        title: "Reparación de iPhone",
        description:
          "Precios por modelo y qué opciones de pantalla hay para cada iPhone.",
      },
      {
        href: "/guias/reparacion-motorola-buenos-aires",
        title: "Reparación de Motorola",
        description:
          "Moto G, Edge y E: pantalla, batería y pin de carga.",
      },
      {
        href: "/guias/presupuesto-service-oficial-segunda-opinion",
        title: "Segunda opinión al service oficial",
        description:
          "Qué hacer cuando el oficial presupuesta cambio de placa completa o declara el equipo sin reparación.",
      },
    ],
  },
  "/guias/reparacion-xiaomi-buenos-aires": {
    guidance:
      "Si estás comparando rendimiento por marca, estas lecturas te dan contexto técnico para decidir entre reparación puntual o cambio de componente.",
    links: [
      {
        href: "/guias/reparacion-iphone-buenos-aires",
        title: "Reparación de iPhone",
        description:
          "Precio de pantalla y batería según el modelo de iPhone.",
      },
      {
        href: "/guias/reparacion-samsung-buenos-aires",
        title: "Reparación de Samsung",
        description:
          "Precio de pantalla, batería y pin de carga por modelo de Galaxy.",
      },
      {
        href: "/guias/cambio-bateria-celular",
        title: "Cambio de batería",
        description:
          "Si dura poco o calienta: señales de desgaste y precio del cambio.",
      },
    ],
  },
  "/guias/soporte-empresas-servicio-tecnico": {
    guidance:
      "Para armar la política técnica, combiná esta guía corporativa con mantenimiento, placa y fallas por componente.",
    links: [
      {
        href: "/reparaciones/reparacion-placa-caba",
        title: "Revisión de placa",
        description:
          "Precio de la revisión, plazos y condiciones para equipos que no prenden.",
      },
      {
        href: "/guias/mantenimiento-preventivo-celulares",
        title: "Mantenimiento preventivo",
        description:
          "Qué se revisa en cada equipo, cada cuánto y desde cuánto sale.",
      },
      {
        href: "/guias/reparacion-pantalla-celular",
        title: "Reparación de pantallas",
        description:
          "Precios por marca y qué cambia entre original, OLED e InCell.",
      },
    ],
  },
};

function toGuideKey(path: GuideTarget) {
  return path.replace("/guias/", "").replaceAll("-", "_");
}

interface GuideInterlinkSectionProps {
  currentGuide: GuidePath;
}

export default function GuideInterlinkSection({
  currentGuide,
}: GuideInterlinkSectionProps) {
  const config = GUIDE_INTERLINKS[currentGuide];
  const guideKey = toGuideKey(currentGuide);

  return (
    <section className="w-full">
      <h2 className="tc-heading">Otras guías que te pueden servir</h2>
      <div className="mt-8 grid divide-tc-smoke border-t border-tc-smoke max-md:divide-y md:grid-cols-3 md:gap-10">
        {config.links.map((item) => (
          <TrackedCtaLink
            key={item.href}
            href={item.href}
            ctaName={`guide_related_${guideKey}_${toGuideKey(item.href)}`}
            ctaLocation="guide_article_interlink"
            ctaVariant="secondary"
            className="group block py-6"
          >
            <span className="tc-subheading block group-hover:text-tc-link">{item.title}</span>{" "}
            <span className="tc-body mt-2 block">{item.description}</span>
          </TrackedCtaLink>
        ))}
      </div>
      <TrackedCtaLink
        href="/tienda"
        ctaName={`guide_next_store_${guideKey}`}
        ctaLocation="guide_article_interlink"
        ctaVariant="secondary"
        className="tc-link mt-4 inline-flex min-h-11 items-center text-[17px]"
      >
        Ver repuestos y accesorios en la tienda ›
      </TrackedCtaLink>
    </section>
  );
}
