import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { BUSINESS_PROFILE, SITE_URL } from "@/lib/businessProfile";
import { buildWebsiteMetadata } from "@/lib/seoMetadata";
import { STORE_SHIPPING_MESSAGE } from "@/lib/storeShipping";

const LOCAL = `${BUSINESS_PROFILE.primaryAddress.street}, ${BUSINESS_PROFILE.primaryAddress.neighborhood}, CABA`;

export const metadata: Metadata = buildWebsiteMetadata({
  path: "/envios",
  title: "Envíos y Retiro en el Local | Team Celular",
  description: `Envíos a todo el país desde Recoleta, CABA. El costo se calcula en el carrito con tu provincia y código postal. Retiro gratis en ${BUSINESS_PROFILE.primaryAddress.street}.`,
});

export default function EnviosPage() {
  return (
    <section className="container mx-auto w-full max-w-4xl px-6 py-12">
      <BreadcrumbJsonLd
        items={[
          { name: "Inicio", url: `${SITE_URL}/` },
          { name: "Envíos", url: `${SITE_URL}/envios` },
        ]}
      />

      <nav className="mb-8 text-sm text-tc-graphite dark:text-tc-ash">
        <ol className="flex items-center gap-2">
          <li>
            <Link href="/" className="hover:text-tc-link-ink dark:hover:text-tc-link transition-colors">
              Inicio
            </Link>
          </li>
          <li>/</li>
          <li className="text-tc-link-ink dark:text-tc-link font-semibold">Envíos</li>
        </ol>
      </nav>

      <header className="mb-10 space-y-3">
        <h1 className="text-3xl font-bold text-tc-charcoal dark:text-tc-paper">
          Envíos y retiro en el local
        </h1>
        <p className="text-tc-graphite dark:text-tc-ash">
          Última actualización: 30 de noviembre de 2026.
        </p>
      </header>

      <article className="prose prose-slate max-w-none dark:prose-invert">
        <p>
          Las compras de la <Link href="/tienda">tienda de Team Celular</Link>{" "}
          se envían por correo a todo el país o se retiran gratis en el local
          de {LOCAL}. Elegís la forma de entrega en el carrito, antes de pagar.
        </p>

        <h2>1. Envío a domicilio</h2>
        {/* El texto sale de la misma constante que la ficha y el carrito: una sola fuente para costo y plazo. */}
        <p>{STORE_SHIPPING_MESSAGE}</p>
        <ul>
          <li>
            <strong>Costo:</strong> depende de la provincia y del código
            postal. No hay un monto fijo: lo ves en el carrito antes de pagar.
          </li>
          <li>
            <strong>Datos que pedimos:</strong> dirección completa y un
            teléfono para que el correo te ubique.
          </li>
        </ul>

        <h2>2. Retiro en el local</h2>
        <p>
          Retirar no tiene costo. El local está en {LOCAL}, y atiende de{" "}
          {BUSINESS_PROFILE.hours.text.toLowerCase()}.
        </p>

        <h2>3. Productos que solo se retiran</h2>
        <p>
          Algunos productos no tienen envío. La ficha lo indica como «Retiro
          en el local» y el carrito no deja elegir envío mientras estén en el
          pedido.
        </p>

        <h2>4. Cambios, devoluciones y consultas</h2>
        <p>
          Si el producto llega con una falla o querés devolverlo, rige la{" "}
          <Link href="/devoluciones">política de devoluciones</Link>. Por un
          pedido en curso escribinos a{" "}
          <a href={`mailto:${BUSINESS_PROFILE.email}`}>{BUSINESS_PROFILE.email}</a>{" "}
          o por{" "}
          <a href={BUSINESS_PROFILE.whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          .
        </p>
      </article>
    </section>
  );
}
