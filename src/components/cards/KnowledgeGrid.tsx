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
      "Precio de pantalla y batería de cada modelo, cuánto tarda y qué pasa si la falla es de placa.",
    href: "/guias/reparacion-iphone-buenos-aires",
  },
  {
    title: "Reparación de Samsung Galaxy en Buenos Aires",
    summary:
      "Qué revisamos y cuánto sale en Galaxy S, A, Note, Z Fold y Z Flip.",
    href: "/guias/reparacion-samsung-buenos-aires",
  },
  {
    title: "Reparación de Xiaomi, Redmi y POCO",
    summary:
      "Las fallas que más nos traen y el último precio que cobramos por modelo.",
    href: "/guias/reparacion-xiaomi-buenos-aires",
  },
  {
    title: "Reparación de Motorola en Buenos Aires",
    summary:
      "Moto G, Edge, E y ThinkPhone: precios por modelo y plazos de cada arreglo.",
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
      "Desde 5 equipos: retiro en CABA, presupuesto por escrito, factura A o B y plazos firmados.",
    href: "/guias/soporte-empresas-servicio-tecnico",
  },
  {
    title: "Mantenimiento preventivo de celulares",
    summary:
      "Qué limpiamos y medimos, cada cuánto conviene y desde cuánto sale.",
    href: "/guias/mantenimiento-preventivo-celulares",
  },
];

export default function KnowledgeGrid() {
  return (
    <section className="grid w-full gap-5 border-y border-tc-line py-7 sm:gap-8 sm:py-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-12 dark:border-tc-graphite">
      <header>
        <h2 className="tc-heading">
          Guías del taller por marca y por falla
        </h2>
        <p className="mt-4 max-w-md text-pretty leading-7 text-tc-graphite dark:text-tc-ash">
          Qué revisar, cuándo dejar de usar el equipo y qué datos conviene tener antes de pedir un presupuesto.
        </p>
        <Link
          href="/guias"
          prefetch={false}
          className="tc-link mt-6 inline-flex min-h-11 items-center text-[17px]"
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

