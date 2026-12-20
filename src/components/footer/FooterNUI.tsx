import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import BranchWhatsAppButton from "@/components/cro/BranchSelector";
import { BRANCHES } from "@/lib/businessProfile";

// El pie es texto corrido: cada destino aparece una sola vez, dentro de una frase.
const repairs = [
  { name: "iPhone", href: "/guias/reparacion-iphone-buenos-aires" },
  { name: "Samsung", href: "/guias/reparacion-samsung-buenos-aires" },
  { name: "Xiaomi", href: "/guias/reparacion-xiaomi-buenos-aires" },
  { name: "Motorola", href: "/guias/reparacion-motorola-buenos-aires" },
];

const sections = [
  { name: "reparaciones", href: "/reparaciones" },
  { name: "guías", href: "/guias" },
  { name: "sucursales", href: "/sucursales" },
  { name: "tienda online", href: "/tienda" },
];

const legal = [
  { name: "Términos", href: "/terminos" },
  { name: "envíos", href: "/envios" },
  { name: "devoluciones", href: "/devoluciones" },
  { name: "privacidad", href: "/privacidad" },
];

const link = "tc-link hover:underline";

// "a, b, c y d" con cada elemento ya renderizado.
function joinSpanish(items: ReactNode[]) {
  return items.map((item, index) => (
    <Fragment key={index}>
      {index > 0 && (index === items.length - 1 ? " y " : ", ")}
      {item}
    </Fragment>
  ));
}

export default function FooterNUI() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 w-full border-t border-tc-smoke bg-tc-charcoal text-tc-ash">
      <div className="mx-auto w-full max-w-[1200px] space-y-4 px-4 py-10 text-[15px] leading-[2] sm:px-6">
        {/* div y no p: el botón de WhatsApp trae su <dialog>, que no puede ir dentro de un párrafo. */}
        <div>
          <span className="font-semibold text-tc-silk">Team Celular</span>:{" "}
          <Link href="/" prefetch={false} className={link}>reparación de celulares</Link> en Buenos Aires desde hace más de 15 años.
          Talleres en{" "}
          {joinSpanish(BRANCHES.map((branch) => (
            <Fragment key={branch.slug}>
              {branch.shortName}, {branch.street}, tel.{" "}
              <TrackedCtaLink
                href={`tel:${branch.phone.replace(/[^+\d]/g, "")}`}
                ctaName="footer_phone"
                ctaLocation="footer_contact"
                ctaVariant="phone"
                external
                className={link}
              >
                {branch.phone}
              </TrackedCtaLink>
            </Fragment>
          )))}
          , de lunes a viernes de 10:30 a 18:00.{" "}
          {/* Con ancla: desde /contacto un href igual a la página actual no hacía nada (rage clicks). */}
          <Link href="/contacto#ubicacion" prefetch={false} className={link}>Ver ubicación</Link> en el mapa. Escribinos por{" "}
          <BranchWhatsAppButton
            ctaName="footer_whatsapp"
            ctaLocation="footer_socials"
            ariaLabel="Elegir sucursal y abrir WhatsApp"
            className={link}
          >
            WhatsApp
          </BranchWhatsAppButton>
          {" "}o a{" "}
          <TrackedCtaLink
            href="mailto:teamcelular.arg@gmail.com"
            ctaName="footer_email"
            ctaLocation="footer_contact"
            ctaVariant="email"
            external
            className={`${link} break-all`}
          >
            teamcelular.arg@gmail.com
          </TrackedCtaLink>
          .
        </div>

        <p>
          Reparamos{" "}
          {joinSpanish(repairs.map((item) => (
            <Link key={item.href} href={item.href} prefetch={false} className={link}>{item.name}</Link>
          )))}
          , hacemos <Link href="/reparaciones/reparacion-placa-caba" prefetch={false} className={link}>reparación de placa</Link>,{" "}
          <Link href="/guias/soporte-empresas-servicio-tecnico" prefetch={false} className={link}>servicio técnico para empresas</Link> y{" "}
          <Link href="/guias/mantenimiento-preventivo-celulares" prefetch={false} className={link}>mantenimiento preventivo</Link>.
          Todo está en{" "}
          {joinSpanish(sections.map((item) => (
            <Link key={item.href} href={item.href} prefetch={false} className={link}>{item.name}</Link>
          )))}
          . También podés <Link href="/presupuesto-reparacion" prefetch={false} className={link}>solicitar presupuesto</Link>, leer{" "}
          <Link href="/sobrenosotros" prefetch={false} className={link}>sobre nosotros</Link> o ver la{" "}
          <Link href="/ai" prefetch={false} className={link}>información oficial de la marca</Link>.{" "}
          {/* Unico enlace interno a la version en ingles: sin el, la pagina solo es
              alcanzable por hreflang y sitemap, sin PageRank interno que la sostenga. */}
          <Link href="/en/phone-repair-buenos-aires" prefetch={false} lang="en" hrefLang="en" className={link}>Phone repair in English</Link>.
        </p>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-tc-smoke pt-4 text-sm">
          <p>
            © {currentYear} Team Celular, hecho en Buenos Aires.{" "}
            {joinSpanish(legal.map((item) => (
              <Link key={item.href} href={item.href} prefetch={false} className={link}>{item.name}</Link>
            )))}
            . Seguinos en{" "}
            <TrackedCtaLink
              href="https://www.instagram.com/teamcelular.ar/"
              ctaName="footer_instagram"
              ctaLocation="footer_socials"
              ctaVariant="instagram"
              external
              target="_blank"
              className={link}
            >
              Instagram
            </TrackedCtaLink>{" "}
            y{" "}
            <a href="https://www.facebook.com/TeamCelular/" target="_blank" rel="noopener noreferrer" className={link}>Facebook</a>.
          </p>
          <a
            href="https://qr.afip.gob.ar/?qr=JdurW7uYf0XPjAi2k6j3MA,,"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver información fiscal de Team Celular en AFIP"
            className="shrink-0 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tc-paper"
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- imagen oficial alojada por AFIP */}
            <img
              src="https://www.afip.gob.ar/images/f960/DATAWEB.jpg"
              alt="Formulario 960 Data Fiscal AFIP"
              width="55"
              height="74"
              loading="lazy"
              className="h-auto w-[55px]"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
