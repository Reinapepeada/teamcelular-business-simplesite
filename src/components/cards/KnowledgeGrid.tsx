import React from "react";
import Link from "next/link";
import Image from "next/image";

interface KnowledgeItem {
  title: string;
  summary: string;
  href: string;
}

const ARTICLES: KnowledgeItem[] = [
  {
    title: "Reparación de iPhone en Buenos Aires",
    summary:
      "Conocé nuestro proceso de diagnóstico para iPhone, los tiempos de entrega y los costos orientativos de pantalla, batería y placa lógica.",
    href: "/guias/reparacion-iphone-buenos-aires",
  },
  {
    title: "Reparación de Samsung Galaxy en Buenos Aires",
    summary:
      "Diagnóstico por falla, tiempos y opciones de pantalla, batería, carga y placa para las líneas Galaxy S, A, Note, Z Fold y Z Flip.",
    href: "/guias/reparacion-samsung-buenos-aires",
  },
  {
    title: "Reparación de Xiaomi, Redmi y POCO",
    summary:
      "Fallas frecuentes, tiempos y opciones de pantalla, batería, carga rápida y placa para equipos Xiaomi, Redmi Note y POCO.",
    href: "/guias/reparacion-xiaomi-buenos-aires",
  },
  {
    title: "Reparación de Motorola en Buenos Aires",
    summary:
      "Diagnóstico, tiempos y opciones de pantalla, batería, carga y placa para las líneas Moto G, Edge, E y ThinkPhone.",
    href: "/guias/reparacion-motorola-buenos-aires",
  },
  {
    title: "Reparación de Google Pixel en Buenos Aires",
    summary:
      "Qué revisamos en un Pixel, con las fallas que más recibimos: batería y pantalla.",
    href: "/guias/reparacion-google-pixel-buenos-aires",
  },
  {
    title: "Celular que no prende: revisión de placa",
    summary:
      "Cuánto sale la revisión, qué pasa si es placa y por qué esos arreglos llevan semanas.",
    href: "/reparaciones/reparacion-placa-caba",
  },
  {
    title: "Soporte técnico para empresas y gremios",
    summary:
      "Planes de mantenimiento, SLAs y beneficios de tercerizar el servicio técnico de dispositivos móviles para organizaciones.",
    href: "/guias/soporte-empresas-servicio-tecnico",
  },
  {
    title: "Mantenimiento preventivo de celulares",
    summary:
      "Buenas prácticas para extender la vida útil de tus dispositivos y reconocer fallas antes de que se vuelvan críticas.",
    href: "/guias/mantenimiento-preventivo-celulares",
  },
];

export default function KnowledgeGrid() {
  return (
    <section className="grid w-full gap-5 border-y border-tc-line py-7 sm:gap-8 sm:py-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-12 dark:border-tc-graphite">
      <header>
        <h2 className="text-balance text-3xl font-extrabold tracking-[-0.025em] text-tc-canvas md:text-4xl dark:text-tc-paper">
          Guías del taller por marca y por falla
        </h2>
        <p className="mt-4 max-w-md text-pretty leading-7 text-tc-graphite dark:text-tc-ash">
          Qué revisar, cuándo dejar de usar el equipo y qué datos conviene tener antes de pedir un presupuesto.
        </p>
        <Link
          href="/guias"
          prefetch={false}
          className="mt-6 inline-flex min-h-11 items-center gap-2 font-bold text-tc-indigo hover:underline dark:text-tc-link"
        >
          Ver todas las guías
        </Link>
        <figure className="mt-5 max-w-lg">
          <Image src="/images/landings/diagnostico-placa-concepto-20261220.webp" alt="Ilustración de un diagnóstico con las puntas de un multímetro sobre la placa de un celular abierto" width={1254} height={1254} sizes="(min-width: 1024px) 365px, (min-width: 640px) 512px, 100vw" className="tc-fade-edges h-auto w-full" />
        </figure>
      </header>
      <div className="divide-y divide-tc-line border-y border-tc-line dark:divide-tc-graphite dark:border-tc-graphite">
        {ARTICLES.map((article) => (
          <article key={article.href} className="py-3 sm:py-4">
            {/* El título es el enlace: sin botón «Leer guía» repetido en cada fila. */}
            <h3 className="text-lg font-bold leading-snug">
              <Link
                href={article.href}
                prefetch={false}
                className="inline-flex min-h-11 items-center text-tc-canvas hover:underline dark:text-tc-paper"
              >
                {article.title}
              </Link>
            </h3>
            <p className="hidden max-w-2xl text-sm leading-6 text-tc-graphite sm:block dark:text-tc-ash">{article.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

