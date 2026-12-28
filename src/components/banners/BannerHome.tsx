import Image from "next/image";
import { WARRANTY_SUMMARY_MESSAGE } from "@/lib/copyStandards";
import { BRANCHES, BUSINESS_PROFILE } from "@/lib/businessProfile";
import { BsWhatsapp } from "react-icons/bs";
import { FaRegCalendarCheck } from "react-icons/fa";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import BranchWhatsAppButton from "@/components/cro/BranchSelector";
import RepairBrandLinks, { HOME_REPAIR_BRANDS } from "@/components/repairs/RepairBrandLinks";
import HeroReviews from "@/components/banners/HeroReviews";

// Hero corto: marcas, precios y sucursales tienen su propio bloque más abajo.
export default function BannerHome() {
    return (
        <section className="w-full bg-tc-canvas text-tc-silk">
            <div className="mx-auto max-w-[1200px] px-4 pt-10 sm:px-6 sm:pt-16">
                <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
                    <div className="tc-intro">
                        <h1 className="text-balance text-[clamp(2.85rem,6vw,5.5rem)] font-semibold leading-[1.02]">
                            Reparación de celulares en CABA
                        </h1>
                        <p className="mt-5 max-w-[34rem] text-pretty text-[19px] leading-relaxed text-tc-ash">
                            Cambiamos pantallas y baterías sin turno en nuestros talleres de Recoleta y Belgrano.
                        </p>
                        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                            <BranchWhatsAppButton ctaName="home_hero_whatsapp" ctaLocation="home_hero" message="Hola Team Celular, necesito una reparación. Marca y modelo: " className="tc-btn tc-btn-primary">
                                <BsWhatsapp aria-hidden /> Consultar por WhatsApp
                            </BranchWhatsAppButton>
                            <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="home_hero_budget" ctaLocation="home_hero" ctaVariant="primary" className="tc-link inline-flex min-h-11 items-center gap-2 text-[17px] hover:no-underline">
                                <FaRegCalendarCheck aria-hidden /> Pedir presupuesto por formulario
                            </TrackedCtaLink>
                        </div>
                        <HeroReviews />
                        <p data-cta-location="home_hero" className="mt-4 max-w-[34rem] text-pretty text-[15px] leading-relaxed text-tc-ash">
                            {BRANCHES.map((branch) => (
                                <span key={branch.slug}>
                                    <a href={branch.mapUrl} target="_blank" rel="noopener noreferrer" className="tc-link underline underline-offset-4">{branch.street}, {branch.neighborhood}</a>
                                    {" · "}
                                </span>
                            ))}
                            {BUSINESS_PROFILE.hours.text}.
                        </p>
                        <p className="mt-6 max-w-[34rem] text-pretty text-[15px] leading-relaxed text-tc-ash">
                            <a href="#garantia" className="tc-link hover:underline">{WARRANTY_SUMMARY_MESSAGE}</a>.
                        </p>
                    </div>
                    <figure className="min-w-0">
                        <Image
                            src="/images/landings/laboratorio-concepto-20261221.webp"
                            alt="Ilustración de una mesa de laboratorio con un microscopio estéreo sobre un celular abierto, una estación de soldadura y herramientas de precisión"
                            width={1254} height={1254} priority
                            sizes="(min-width: 1200px) 520px, (min-width: 1024px) 44vw, 100vw"
                            className="tc-fade-edges aspect-square w-full object-cover"
                        />
                    </figure>
                </div>
                <div className="mt-12 border-t border-tc-smoke pt-6">
                    <p className="text-center text-[17px] text-tc-ash">Trabajamos con todas las marcas</p>
                    <RepairBrandLinks dividers={false} brands={HOME_REPAIR_BRANDS} />
                </div>
            </div>
        </section>
    );
}
