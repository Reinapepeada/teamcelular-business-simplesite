import Link from "next/link";
import type { IconType } from "react-icons";
import { BsBuilding, BsCpu, BsFacebook, BsGeoAltFill, BsInstagram, BsPhone, BsShieldCheck } from "react-icons/bs";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import { REPAIR_BRANDS } from "@/components/repairs/RepairBrandLinks";
import { BRANCHES, BUSINESS_PROFILE } from "@/lib/businessProfile";

// Mismos destinos que el pie anterior (enlazado interno para SEO), agrupados en columnas parejas.
const repairs: { name: string; href: string; Icon: IconType; wide?: boolean }[] = [
  ...REPAIR_BRANDS.map(({ label, slug, Icon }) => ({
    name: `Reparación de ${label}`,
    href: `/guias/reparacion-${slug}-buenos-aires`,
    Icon,
    wide: slug === "samsung",
  })),
  { name: "Reparación de celulares", href: "/", Icon: BsPhone },
  { name: "Reparación de placa", href: "/reparaciones/reparacion-placa-caba", Icon: BsCpu },
  { name: "Reparación para empresas", href: "/guias/soporte-empresas-servicio-tecnico", Icon: BsBuilding },
  { name: "Mantenimiento preventivo", href: "/guias/mantenimiento-preventivo-celulares", Icon: BsShieldCheck },
];

const help = [
  { name: "Todas las reparaciones", href: "/reparaciones" },
  { name: "Todas las guías", href: "/guias" },
  { name: "Solicitar presupuesto", href: "/presupuesto-reparacion" },
  { name: "Tienda online", href: "/tienda" },
];

const company = [
  { name: "Sobre nosotros", href: "/sobrenosotros" },
  { name: "Sucursales", href: "/sucursales" },
  { name: "Contacto", href: "/contacto" },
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
const heading = "font-display text-[22px] font-semibold leading-none text-tc-silk";
// Ícono en una casilla fija: el texto de todos los enlaces de la columna arranca en la misma línea.
const iconSlot = "inline-flex w-9 shrink-0 justify-center text-tc-silk";

export default function FooterNUI() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 w-full overflow-hidden border-t border-tc-smoke bg-tc-canvas text-[16px] text-tc-ash sm:text-[17px]">
      <div className="mx-auto w-full max-w-[1200px] px-4 pt-14 sm:px-6">
        {/* El logotipo grande abre el pie, apagado y fundido hacia abajo; el resto se lee debajo. */}
        <svg aria-hidden viewBox="138 1001 1762 176" fill="currentColor"
          className="tc-reveal mx-auto mb-10 block h-auto w-full max-w-[1100px] text-tc-graphite [mask-image:linear-gradient(to_bottom,#000_25%,transparent)]">
          {LOGOTIPO_PATHS.map((d) => <path key={d} d={d} />)}
        </svg>
        {/* Sucursales en una línea, arriba y resumidas, con acceso a la ficha de cada sede.
            En la home ya están con sus mapas: el pie no las repite ahí (data-home-branches). */}
        <div className="mb-12 flex flex-wrap items-center gap-x-10 gap-y-2 border-b border-tc-smoke pb-6 text-[15px] [:root:has([data-home-branches])_&]:hidden">
          {BRANCHES.map((branch) => (
            <p key={branch.slug} className="flex flex-wrap items-center gap-x-3">
              <BsGeoAltFill aria-hidden className="h-4 w-4 text-tc-electric" />
              <span className="font-semibold text-tc-silk">{branch.shortName}</span>
              <span>{branch.street}</span>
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
              <Link href={branch.url} prefetch={false} className="group inline-flex min-h-11 items-center">
                <span className="rounded-full border border-tc-smoke px-3 py-1 text-tc-link transition-colors group-hover:border-tc-link">Ver sede</span>
              </Link>
            </p>
          ))}
          <p>{BUSINESS_PROFILE.hours.text}</p>
        </div>
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr] lg:gap-x-10">
          <nav aria-label="Reparaciones" className="col-span-2 lg:col-span-1">
            <h2 className={heading}>Reparaciones</h2>
            <ul className="mt-4 grid sm:grid-cols-2 lg:grid-cols-1">
              {repairs.map(({ name, href, Icon, wide }) => (
                <li key={href}>
                  <Link href={href} prefetch={false} className={`${tapLink} gap-2.5 leading-snug`}>
                    <span className={iconSlot}>
                      {/* Samsung es un logo apaisado: viewBox recortado, como en RepairBrandLinks. */}
                      <Icon aria-hidden viewBox={wide ? "0 9 24 6" : undefined} className={wide ? "h-[9px] w-9" : "h-5 w-5"} />
                    </span>
                    {name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Ayuda">
            <h2 className={heading}>Ayuda</h2>
            <ul className="mt-4">
              {help.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} prefetch={false} className={`${tapLink} leading-snug`}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Team Celular">
            <h2 className={heading}>Team Celular</h2>
            <ul className="mt-4">
              {company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} prefetch={false} className={`${tapLink} leading-snug`}>{item.name}</Link>
                </li>
              ))}
              <li>
                {/* Unico enlace interno a la version en ingles: sin el, la pagina solo es
                    alcanzable por hreflang y sitemap, sin PageRank interno que la sostenga. */}
                <Link href="/en/phone-repair-buenos-aires" prefetch={false} lang="en" hrefLang="en" className={`${tapLink} leading-snug`}>Phone repair in English</Link>
              </li>
            </ul>
          </nav>

          <div className="col-span-2 lg:col-span-1">
            <h2 className={heading}>Contacto</h2>
            <div className="mt-4 grid gap-x-6 sm:grid-cols-2 lg:grid-cols-1">
              <ul>
                <li>
                  <TrackedCtaLink
                    href="mailto:teamcelular.arg@gmail.com"
                    ctaName="footer_email"
                    ctaLocation="footer_contact"
                    ctaVariant="email"
                    external
                    className={`${tapLink} break-all`}
                  >
                    teamcelular.arg@gmail.com
                  </TrackedCtaLink>
                </li>
                <li>
                  {/* Con ancla: desde /contacto un href igual a la página actual no hacía nada (rage clicks). */}
                  <Link href="/contacto#ubicacion" prefetch={false} className={tapLink}>Ver ubicación</Link>
                </li>
                <li>
                  <TrackedCtaLink
                    href="https://www.instagram.com/teamcelular.ar/"
                    ctaName="footer_instagram"
                    ctaLocation="footer_socials"
                    ctaVariant="instagram"
                    external
                    target="_blank"
                    className={`${tapLink} gap-2.5`}
                  >
                    <BsInstagram aria-hidden className="h-5 w-5 text-tc-silk" /> Instagram
                  </TrackedCtaLink>
                </li>
                <li>
                  <a href="https://www.facebook.com/TeamCelular/" target="_blank" rel="noopener noreferrer" className={`${tapLink} gap-2.5`}>
                    <BsFacebook aria-hidden className="h-5 w-5 text-tc-silk" /> Facebook
                  </a>
                </li>
              </ul>

            </div>
          </div>
        </div>


        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 mt-14 border-t border-tc-smoke py-4 text-[15px]">
          <p className="flex flex-wrap items-center gap-x-5">
            {/* En celular el © va solo en su línea y los cuatro legales juntos debajo. */}
            <span className="basis-full sm:basis-auto">© {currentYear} Team Celular</span>
            {legal.map((item) => (
              <Link key={item.href} href={item.href} prefetch={false} className={tapLink}>{item.name}</Link>
            ))}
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
              className="h-auto w-[44px]"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
