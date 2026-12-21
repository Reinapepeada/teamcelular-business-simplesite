import Link from "next/link";
import { BsFacebook, BsInstagram, BsWhatsapp } from "react-icons/bs";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import BranchWhatsAppButton from "@/components/cro/BranchSelector";
import { REPAIR_BRANDS } from "@/components/repairs/RepairBrandLinks";
import { BRANCHES, BUSINESS_PROFILE } from "@/lib/businessProfile";

// Sin columnas: las marcas van con su logo y el resto en una fila de enlaces.
const links = [
  { name: "Reparación de placa", href: "/reparaciones/reparacion-placa-caba" },
  { name: "Todas las reparaciones", href: "/reparaciones" },
  { name: "Pedir presupuesto", href: "/presupuesto-reparacion" },
  { name: "Servicio técnico para empresas", href: "/guias/soporte-empresas-servicio-tecnico" },
  { name: "Mantenimiento preventivo", href: "/guias/mantenimiento-preventivo-celulares" },
  { name: "Guías", href: "/guias" },
  { name: "Sucursales", href: "/sucursales" },
  { name: "Tienda online", href: "/tienda" },
  { name: "Sobre nosotros", href: "/sobrenosotros" },
  { name: "Información oficial de la marca", href: "/ai" },
];

const legal = [
  { name: "Términos", href: "/terminos" },
  { name: "Envíos", href: "/envios" },
  { name: "Devoluciones", href: "/devoluciones" },
  { name: "Privacidad", href: "/privacidad" },
];

// Logotipo de una línea (public/images/LOGOTIPO/SVG/LOGOTIPO_7.svg) recortado a las letras.
const LOGOTIPO_PATHS = [
  "M140.33,1035.33v-32.3h140.12v32.3h-52.18v139.13h-35.77v-139.13h-52.18Z",
  "M306.79,1174.46v-171.43h117.27v32.3h-81.49v34.78h74.04v32.3h-74.04v39.75h81.49v32.3h-117.27Z",
  "M440.95,1167.75l50.94-164.72h54.66l50.94,164.72-4.48,6.71h-29.81l-10.43-34.78h-67.08l-10.43,34.78h-29.81l-4.48-6.71ZM495.36,1107.38h47.71l-21.87-72.05h-3.97l-21.87,72.05Z",
  "M622.32,1174.46v-171.43h42.73l48.2,102.86,48.2-102.86h42.74v171.43h-35.78v-108.32l-40.25,85.96h-29.81l-40.25-85.96v108.32h-35.78Z",
  "M848.31,1132.72v-87.95c0-27.83,13.92-41.74,41.74-41.74h66.34l16.64,12.92v19.38h-81.5c-4.96,0-7.45,2.48-7.45,7.45v91.92c0,4.97,2.49,7.46,7.45,7.46h81.5v19.37l-16.64,12.92h-66.34c-27.83,0-41.74-13.92-41.74-41.74Z",
  "M1005.82,1174.46v-171.43h117.27v32.3h-81.49v34.78h74.04v32.3h-74.04v39.75h81.49v32.3h-117.27Z",
  "M1155.89,1174.46v-171.43h35.78v139.14h74.04v32.3h-109.82Z",
  "M1290.54,1132.72v-129.69h35.78v131.68c0,4.97,2.49,7.46,7.45,7.46h48.7c4.97,0,7.45-2.49,7.45-7.46v-131.68h35.78v129.69c0,27.83-13.92,41.74-41.74,41.74h-51.68c-27.83,0-41.74-13.92-41.74-41.74Z",
  "M1464.95,1174.46v-171.43h35.78v139.14h74.04v32.3h-109.82Z",
  "M1585.19,1167.75l50.94-164.72h54.66l50.94,164.72-4.48,6.71h-29.81l-10.43-34.78h-67.08l-10.43,34.78h-29.81l-4.48-6.71ZM1639.61,1107.38h47.71l-21.87-72.05h-3.97l-21.87,72.05Z",
  "M1766.56,1174.46v-171.43h83.48c27.83,0,41.74,13.92,41.74,41.74v28.32c0,20.71-7.71,33.63-23.11,38.76l28.07,55.16-4.22,7.45h-30.81l-30.31-59.63h-29.07v59.63h-35.78ZM1802.34,1082.54h46.21c4.96,0,7.45-2.49,7.45-7.46v-32.3c0-4.97-2.49-7.45-7.45-7.45h-46.21v47.21Z",
];

const link = "text-tc-ash underline-offset-4 transition-colors hover:text-tc-link hover:underline";
const tapLink = `${link} inline-flex min-h-11 items-center`;

export default function FooterNUI() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 w-full overflow-hidden border-t border-tc-smoke bg-tc-canvas text-[17px] text-tc-ash">
      <div className="mx-auto w-full max-w-[1200px] px-4 pt-14 sm:px-6">
        {/* En la home las sucursales ya están arriba con sus mapas: el pie no las repite ahí (data-home-branches). */}
        <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr_1fr] lg:gap-14 [:root:has([data-home-branches])_&]:lg:grid-cols-1">
          <div>
            <p className="text-balance font-display text-[clamp(1.9rem,3.2vw,2.6rem)] font-semibold leading-[1.08] text-tc-silk">
              Reparamos celulares en Buenos Aires hace más de 15 años.
            </p>
            {/* div y no p: el botón de WhatsApp trae su <dialog>, que no puede ir dentro de un párrafo. */}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <BranchWhatsAppButton
                ctaName="footer_whatsapp"
                ctaLocation="footer_socials"
                ariaLabel="Elegir sucursal y abrir WhatsApp"
                className="tc-btn tc-btn-primary"
              >
                <BsWhatsapp aria-hidden /> Escribinos por WhatsApp
              </BranchWhatsAppButton>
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
            </div>
          </div>

          {BRANCHES.map((branch) => (
            <div key={branch.slug} className="border-t border-tc-smoke pt-6 lg:border-0 lg:pt-1 [:root:has([data-home-branches])_&]:hidden">
              <p className="font-display text-[28px] font-semibold leading-none text-tc-silk">{branch.shortName}</p>
              <p className="mt-3 leading-relaxed">
                {branch.street}
                <br />
                {BUSINESS_PROFILE.hours.text}
              </p>
              <p className="mt-1 flex flex-wrap gap-x-5">
                <TrackedCtaLink
                  href={`tel:${branch.phone.replace(/[^+\d]/g, "")}`}
                  ctaName="footer_phone"
                  ctaLocation="footer_contact"
                  ctaVariant="phone"
                  external
                  className={tapLink}
                >
                  {branch.phone}
                </TrackedCtaLink>
                <Link href={branch.url} prefetch={false} className={tapLink}>Cómo llegar</Link>
              </p>
            </div>
          ))}
        </div>

        <nav aria-label="Más de Team Celular" className="mt-12 border-t border-tc-smoke pt-5">
          <div className="flex flex-wrap items-center gap-x-8">
            {REPAIR_BRANDS.map(({ label, slug, Icon }) => (
              <Link key={slug} href={`/guias/reparacion-${slug}-buenos-aires`} prefetch={false}
                aria-label={`Reparación de ${label}`} title={`Reparación de ${label}`}
                className="inline-flex min-h-12 min-w-11 items-center justify-center text-tc-silk transition-colors hover:text-tc-link">
                {/* viewBox explícito, como en RepairBrandLinks: Samsung es un logo apaisado. */}
                <Icon aria-hidden viewBox={slug === "samsung" ? "0 9 24 6" : "0 0 24 24"} className={slug === "samsung" ? "h-5 w-[5rem]" : "h-7 w-7"} />
              </Link>
            ))}
          </div>
          <div className="mt-2 flex flex-wrap gap-x-6">
          {links.map((item) => (
            <Link key={item.href} href={item.href} prefetch={false} className={tapLink}>{item.name}</Link>
          ))}
          {/* Con ancla: desde /contacto un href igual a la página actual no hacía nada (rage clicks). */}
          <Link href="/contacto#ubicacion" prefetch={false} className={tapLink}>Ver ubicación</Link>
          {/* Unico enlace interno a la version en ingles: sin el, la pagina solo es
              alcanzable por hreflang y sitemap, sin PageRank interno que la sostenga. */}
          <Link href="/en/phone-repair-buenos-aires" prefetch={false} lang="en" hrefLang="en" className={tapLink}>Phone repair in English</Link>
          </div>
        </nav>

        {/* El logotipo grande cierra la página, apagado y fundido hacia abajo; el nombre ya está escrito arriba. */}
        <svg aria-hidden viewBox="138 1001 1762 176" fill="currentColor"
          className="tc-reveal mx-auto mb-8 mt-12 block h-auto w-full max-w-[1100px] text-tc-graphite [mask-image:linear-gradient(to_bottom,#000_25%,transparent)]">
          {LOGOTIPO_PATHS.map((d) => <path key={d} d={d} />)}
        </svg>

        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-tc-smoke py-4 text-[15px]">
          <p className="flex flex-wrap items-center gap-x-5">
            <span>© {currentYear} Team Celular</span>
            {legal.map((item) => (
              <Link key={item.href} href={item.href} prefetch={false} className={tapLink}>{item.name}</Link>
            ))}
          </p>
          <div className="flex items-center gap-x-5">
            <TrackedCtaLink
              href="https://www.instagram.com/teamcelular.ar/"
              ctaName="footer_instagram"
              ctaLocation="footer_socials"
              ctaVariant="instagram"
              external
              target="_blank"
              ariaLabel="Instagram de Team Celular"
              className={`${link} inline-flex min-h-11 min-w-11 items-center justify-center text-2xl`}
            >
              <BsInstagram aria-hidden />
            </TrackedCtaLink>
            <a href="https://www.facebook.com/TeamCelular/" target="_blank" rel="noopener noreferrer" aria-label="Facebook de Team Celular"
              className={`${link} inline-flex min-h-11 min-w-11 items-center justify-center text-2xl`}>
              <BsFacebook aria-hidden />
            </a>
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
                className="h-auto w-[44px]"
              />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
