import React from "react";
import Link from "next/link";
import Image from "next/image";

interface KnowledgeItem {
  title: string;
  summary: string;
  href: string;
  readingTime: string;
}

const ARTICLES: KnowledgeItem[] = [
  {
    title: "Reparación de iPhone en Buenos Aires",
    summary:
      "Conocé nuestro proceso de diagnóstico para iPhone, los tiempos de entrega y los costos orientativos de pantalla, batería y placa lógica.",
    href: "/guias/reparacion-iphone-buenos-aires",
    readingTime: "5 min de lectura",
  },
  {
    title: "Reparación de Samsung Galaxy en Buenos Aires",
    summary:
      "Diagnóstico por falla, tiempos y opciones de pantalla, batería, carga y placa para las líneas Galaxy S, A, Note, Z Fold y Z Flip.",
    href: "/guias/reparacion-samsung-buenos-aires",
    readingTime: "6 min de lectura",
  },
  {
    title: "Reparación de Xiaomi, Redmi y POCO",
    summary:
      "Fallas frecuentes, tiempos y opciones de pantalla, batería, carga rápida y placa para equipos Xiaomi, Redmi Note y POCO.",
    href: "/guias/reparacion-xiaomi-buenos-aires",
    readingTime: "6 min de lectura",
  },
  {
    title: "Reparación de Motorola en Buenos Aires",
    summary:
      "Diagnóstico, tiempos y opciones de pantalla, batería, carga y placa para las líneas Moto G, Edge, E y ThinkPhone.",
    href: "/guias/reparacion-motorola-buenos-aires",
    readingTime: "6 min de lectura",
  },
  {
    title: "Celular que no prende: revisión de placa",
    summary:
      "Cuánto sale la revisión, qué pasa si es placa y por qué esos arreglos llevan semanas.",
    href: "/reparaciones/reparacion-placa-caba",
    readingTime: "6 min de lectura",
  },
  {
    title: "Soporte técnico para empresas y gremios",
    summary:
      "Planes de mantenimiento, SLAs y beneficios de tercerizar el servicio técnico de dispositivos móviles para organizaciones.",
    href: "/guias/soporte-empresas-servicio-tecnico",
    readingTime: "4 min de lectura",
  },
  {
    title: "Mantenimiento preventivo de celulares",
    summary:
      "Buenas prácticas para extender la vida útil de tus dispositivos y reconocer fallas antes de que se vuelvan críticas.",
    href: "/guias/mantenimiento-preventivo-celulares",
    readingTime: "4 min de lectura",
  },
];

export default function KnowledgeGrid() {
  return (
    <section className="grid w-full gap-5 border-y border-tc-line py-7 sm:gap-8 sm:py-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-12 dark:border-tc-graphite">
      <header>
        <h2 className="text-balance text-3xl font-extrabold tracking-[-0.025em] text-tc-canvas md:text-4xl dark:text-tc-paper">
          Guías escritas desde el laboratorio
        </h2>
        <p className="mt-4 max-w-md text-pretty leading-7 text-tc-graphite dark:text-tc-ash">
          Qué revisar, cuándo dejar de usar el equipo y qué datos conviene tener antes de pedir un presupuesto.
        </p>
        <Link
          href="/guias"
          prefetch={false}
          className="mt-6 inline-flex min-h-11 items-center gap-2 font-bold text-tc-indigo hover:underline dark:text-tc-link"
        >
          Ver todas las guías <span aria-hidden>→</span>
        </Link>
        <figure className="mt-5 max-w-lg">
          <Image src="/images/guias/fallas/placa.webp" alt="Técnico de Team Celular frente al microscopio de inspección de placas" width={800} height={600} sizes="(min-width: 1024px) 365px, (min-width: 640px) 512px, 100vw" className="h-auto w-full rounded-2xl" />
        </figure>
      </header>
      <div className="divide-y divide-tc-line border-y border-tc-line dark:divide-tc-graphite dark:border-tc-graphite">
        {ARTICLES.map((article) => (
          <article
            key={article.href}
            className="group grid grid-cols-[1fr_auto] items-center gap-3 py-4 sm:gap-6 sm:py-5"
          >
            <div>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 className="text-lg font-bold leading-snug text-tc-canvas dark:text-tc-paper">{article.title}</h3>
                <span className="text-xs font-semibold text-tc-graphite dark:text-tc-ash">{article.readingTime}</span>
              </div>
              <p className="mt-2 hidden max-w-2xl text-sm leading-6 text-tc-graphite sm:block dark:text-tc-ash">{article.summary}</p>
            </div>
            <Link
              href={article.href}
              prefetch={false}
              aria-label={`Leer ${article.title}`}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-tc-indigo text-tc-paper transition group-hover:translate-x-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tc-indigo"
            >
              <span aria-hidden>→</span>
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

