import React from "react";
import {
  BsFacebook,
  BsInstagram,
  BsWhatsapp,
  BsEnvelope,
  BsGeoAlt,
  BsTelephone,
  BsClock,
} from "react-icons/bs";
import {
  FaApple,
  FaMobileAlt,
  FaTools,
  FaBuilding,
  FaShieldAlt,
} from "react-icons/fa";
import { SiMotorola, SiSamsung, SiXiaomi } from "react-icons/si";
import Link from "next/link";
import Image from "next/image";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import BranchWhatsAppButton from "@/components/cro/BranchSelector";
import { BRANCHES } from "@/lib/businessProfile";

const footerSections = {
  servicios: [
    {
      name: "Reparación de iPhone",
      href: "/guias/reparacion-iphone-buenos-aires",
      icon: FaApple,
    },
    {
      name: "Reparación de Samsung",
      href: "/guias/reparacion-samsung-buenos-aires",
      icon: SiSamsung,
    },
    {
      name: "Reparación de Xiaomi",
      href: "/guias/reparacion-xiaomi-buenos-aires",
      icon: SiXiaomi,
    },
    {
      name: "Reparación de Motorola",
      href: "/guias/reparacion-motorola-buenos-aires",
      icon: SiMotorola,
    },
    {
      name: "Reparación de celulares",
      href: "/",
      icon: FaMobileAlt,
    },
    {
      name: "Reparación de placa",
      href: "/reparaciones/reparacion-placa-caba",
      icon: FaTools,
    },
    {
      name: "Reparación para empresas",
      href: "/guias/soporte-empresas-servicio-tecnico",
      icon: FaBuilding,
    },
    {
      name: "Mantenimiento preventivo",
      href: "/guias/mantenimiento-preventivo-celulares",
      icon: FaShieldAlt,
    },
  ],
  guias: [
    { name: "Todas las guías", href: "/guias" },
    { name: "Reparación de iPhone", href: "/guias/reparacion-iphone-buenos-aires" },
    { name: "Reparación de Samsung", href: "/guias/reparacion-samsung-buenos-aires" },
    { name: "Reparación de Xiaomi", href: "/guias/reparacion-xiaomi-buenos-aires" },
    { name: "Reparación de Motorola", href: "/guias/reparacion-motorola-buenos-aires" },
    {
      name: "Mantenimiento preventivo",
      href: "/guias/mantenimiento-preventivo-celulares",
    },
    {
      name: "Empresas",
      href: "/guias/soporte-empresas-servicio-tecnico",
    },
  ],
  recursos: [
    { name: "Reparaciones", href: "/reparaciones" },
    { name: "Sucursales", href: "/sucursales" },
    { name: "Tienda online", href: "/tienda" },
    { name: "Solicitar presupuesto", href: "/presupuesto-reparacion" },
    { name: "Sobre nosotros", href: "/sobrenosotros" },
    { name: "Contacto", href: "/contacto" },
    { name: "Información oficial de la marca", href: "/ai" },
    // Unico enlace interno a la version en ingles: sin el, la pagina solo es
    // alcanzable por hreflang y sitemap, sin PageRank interno que la sostenga.
    { name: "Phone repair in English", href: "/en/phone-repair-buenos-aires", lang: "en" },
  ],
};

export default function FooterNUI() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-16 w-full overflow-hidden border-t border-tc-paper/10 bg-tc-charcoal text-tc-paper">
      <div className="relative z-10 mx-auto w-full max-w-[100rem] px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col space-y-4">
            <div className="flex flex-col">
              <Image
                src="/images/IMAGOTIPO/PNG/IMAGOTIPO_6.png"
                alt="Team Celular"
                width={300}
                height={300}
                className="mb-2 h-auto w-48"
              />
              <p className="text-sm text-tc-ash">
                Más de 15 años de experiencia en reparación profesional de
                celulares en Buenos Aires.
              </p>
            </div>

            <div className="flex space-x-3 pt-4">
              <BranchWhatsAppButton
                ctaName="footer_whatsapp"
                ctaLocation="footer_socials"
                ariaLabel="Elegir sucursal y abrir WhatsApp"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-tc-paper/10 hover:text-tc-success"
              >
                <BsWhatsapp size={22} aria-hidden />
              </BranchWhatsAppButton>
              <TrackedCtaLink
                href="https://www.instagram.com/teamcelular.ar/"
                ctaName="footer_instagram"
                ctaLocation="footer_socials"
                ctaVariant="instagram"
                external
                target="_blank"
                ariaLabel="Instagram"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-tc-paper/10 hover:text-tc-danger"
              >
                <BsInstagram size={22} aria-hidden />
              </TrackedCtaLink>
              <Link
                aria-label="Facebook"
                href="https://www.facebook.com/TeamCelular/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-tc-paper/10 hover:text-tc-link"
              >
                <BsFacebook size={22} aria-hidden />
              </Link>
            </div>

            <div className="flex items-start space-x-2 pt-2 text-sm">
              <BsClock aria-hidden className="mt-1 flex-shrink-0 text-tc-link-ink dark:text-tc-link" />
              <div>
                <p className="font-semibold">Horario de atención</p>
                <p className="text-tc-ash">Lunes a viernes</p>
                <p className="text-tc-ash">10:30 a 18:00</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col space-y-3">
            <h2 className="mb-2 text-lg font-bold text-tc-link-ink dark:text-tc-link">Servicios</h2>
            {footerSections.servicios.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.href}
                  href={service.href}
                  prefetch={false}
                  className="flex min-h-11 items-center space-x-2 text-sm text-tc-ash transition-all duration-200 hover:translate-x-1 hover:text-tc-paper"
                >
                  <Icon className="text-tc-link-ink dark:text-tc-link" aria-hidden="true" />
                  <span>{service.name}</span>
                </Link>
              );
            })}
          </div>

          <div className="flex flex-col space-y-3">
            <h2 className="mb-2 text-lg font-bold text-tc-link">Guías técnicas</h2>
            {footerSections.guias.map((guia) => (
              <Link
                key={guia.href}
                href={guia.href}
                prefetch={false}
                className="inline-flex min-h-11 items-center text-sm text-tc-ash transition-all duration-200 hover:translate-x-1 hover:text-tc-paper"
              >
                {guia.name}
              </Link>
            ))}

            <div className="my-6 h-px w-full bg-tc-paper/10" />

            <h2 className="mb-2 text-lg font-bold text-tc-link">Recursos</h2>
            {footerSections.recursos.map((recurso) => (
              <Link
                key={recurso.href}
                href={recurso.href}
                prefetch={false}
                {...("lang" in recurso ? { lang: recurso.lang, hrefLang: recurso.lang } : {})}
                className="inline-flex min-h-11 items-center text-sm text-tc-ash transition-all duration-200 hover:translate-x-1 hover:text-tc-paper"
              >
                {recurso.name}
              </Link>
            ))}
          </div>

          <div className="flex flex-col space-y-4">
            <h2 className="mb-2 text-lg font-bold text-tc-link-ink dark:text-tc-link">Contacto</h2>

            <div className="flex items-start space-x-3 text-sm">
              <BsGeoAlt aria-hidden className="mt-1 flex-shrink-0 text-tc-link-ink dark:text-tc-link" />
              <div>
                <p className="font-semibold">Sucursales</p>
                {BRANCHES.map((branch) => (
                  <p key={branch.slug} className="text-tc-ash">
                    {branch.shortName}: {branch.street}
                  </p>
                ))}
              </div>
            </div>

            <div className="flex items-start space-x-3 text-sm">
              <BsTelephone aria-hidden className="mt-1 flex-shrink-0 text-tc-link-ink dark:text-tc-link" />
              <div>
                <p className="font-semibold">Teléfonos por sucursal</p>
                {BRANCHES.map((branch) => (
                  <TrackedCtaLink
                    key={branch.slug}
                    href={`tel:${branch.phone.replace(/[^+\d]/g, "")}`}
                    ctaName="footer_phone"
                    ctaLocation="footer_contact"
                    ctaVariant="phone"
                    external
                    className="flex min-h-11 items-center text-tc-ash transition-colors hover:text-tc-paper"
                  >
                    {branch.shortName}: {branch.phone}
                  </TrackedCtaLink>
                ))}
              </div>
            </div>

            <div className="flex items-start space-x-3 text-sm">
              <BsEnvelope aria-hidden className="mt-1 flex-shrink-0 text-tc-link-ink dark:text-tc-link" />
              <div>
                <p className="font-semibold">Email</p>
                <TrackedCtaLink
                  href="mailto:teamcelular.arg@gmail.com"
                  ctaName="footer_email"
                  ctaLocation="footer_contact"
                  ctaVariant="email"
                  external
                  className="inline-flex min-h-11 items-center break-all text-tc-ash transition-colors hover:text-tc-paper"
                >
                  teamcelular.arg@gmail.com
                </TrackedCtaLink>
              </div>
            </div>

            {/* Con ancla: desde /contacto un href igual a la página actual no hacía nada (rage clicks). */}
            <Link
              href="/contacto#ubicacion"
              className="inline-flex min-h-11 w-full items-center justify-center rounded-lg bg-tc-action px-4 py-2 font-semibold text-tc-paper transition-colors duration-200 hover:bg-tc-action-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tc-paper"
            >
              Ver ubicación
            </Link>
          </div>
        </div>

        <div className="my-8 h-px w-full bg-tc-paper/10" />

        <div className="flex flex-col items-center justify-between space-y-4 text-sm text-tc-ash md:flex-row md:space-y-0">
          <div className="flex flex-col items-center space-y-2 md:flex-row md:space-x-4 md:space-y-0">
            <p>© {currentYear} Team Celular. Todos los derechos reservados.</p>
            <div className="flex space-x-4">
              <Link
                href="/terminos"
                prefetch={false}
                className="inline-flex min-h-11 items-center transition-colors hover:text-tc-paper"
              >
                Términos
              </Link>
              <Link
                href="/envios"
                prefetch={false}
                className="inline-flex min-h-11 items-center transition-colors hover:text-tc-paper"
              >
                Envíos
              </Link>
              <Link
                href="/devoluciones"
                prefetch={false}
                className="inline-flex min-h-11 items-center transition-colors hover:text-tc-paper"
              >
                Devoluciones
              </Link>
              <Link
                href="/privacidad"
                prefetch={false}
                className="inline-flex min-h-11 items-center transition-colors hover:text-tc-paper"
              >
                Privacidad
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <p className="text-xs text-tc-ash">Hecho en Buenos Aires, Argentina</p>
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
      </div>
    </footer>
  );
}
