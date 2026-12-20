import { Fragment } from "react";
import Link from "next/link";
import { WARRANTY_SUMMARY_MESSAGE } from "@/lib/copyStandards";
import HeroTeardown from "@/components/banners/HeroTeardown";
import { BsWhatsapp } from "react-icons/bs";
import { getGoogleReviews } from "@/lib/googleReviews";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import BranchWhatsAppButton from "@/components/cro/BranchSelector";
import RepairBrandLinks from "@/components/repairs/RepairBrandLinks";
import { BRANCHES, BUSINESS_PROFILE } from "@/lib/businessProfile";
import { BRAND_REPAIR_PRICES, PLACA_REVISION_PRICE, formatArsPrice } from "@/lib/repairPrices";

// Precio visible junto al CTA: sale de la misma lista que las tablas.
const rows = Object.values(BRAND_REPAIR_PRICES).flat();
const fromOf = (kind: string) => Math.min(...rows.filter((row) => row.name.startsWith(kind)).map((row) => row.from));
const HERO_PRICES = `La pantalla arranca en ${formatArsPrice(fromOf("Cambio de pantalla"))}, la batería en ${formatArsPrice(fromOf("Cambio de bateria"))} y la revisión de placa cuesta ${formatArsPrice(PLACA_REVISION_PRICE)}.`;

export default async function BannerHome() {
    // Misma lectura cacheada que la sección de opiniones: sin pedido extra.
    const place = await getGoogleReviews();
    return (
        <section className="w-full bg-tc-canvas text-tc-silk">
            <div className="mx-auto max-w-[1200px] px-4 pt-10 sm:px-6 sm:pt-16">
                <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-10">
                    <div>
                        <h1 className="text-balance text-[clamp(2.85rem,6vw,5.5rem)] font-semibold leading-[1.02]">
                            Reparación de celulares en CABA
                        </h1>
                        <p className="mt-5 max-w-[38rem] text-pretty text-[19px] leading-relaxed text-tc-ash">
                            Pantalla, batería, carga y placa. Traé tu iPhone, Samsung, Motorola o Xiaomi a Recoleta o Belgrano, sin turno.
                        </p>
                        <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                            <BranchWhatsAppButton ctaName="home_hero_whatsapp" ctaLocation="home_hero" message="Hola Team Celular, necesito una reparación. Marca y modelo: " className="tc-btn tc-btn-primary">
                                <BsWhatsapp aria-hidden /> Consultar por WhatsApp
                            </BranchWhatsAppButton>
                            <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="home_hero_budget" ctaLocation="home_hero" ctaVariant="primary" className="tc-link inline-flex min-h-11 items-center text-[17px] underline underline-offset-4">
                                Pedir presupuesto por formulario
                            </TrackedCtaLink>
                        </div>
                        <p className="mt-6 max-w-[38rem] text-pretty text-[15px] leading-relaxed text-tc-ash">
                            Te pasamos el presupuesto antes de reparar. <a href="#garantia" className="tc-link hover:underline">{WARRANTY_SUMMARY_MESSAGE}</a>.
                            {place && <> La sucursal Recoleta tiene {place.rating.toFixed(1).replace(".", ",")} en Google, con <a href="#opiniones" className="tc-link hover:underline">{place.user_ratings_total} reseñas</a>.</>}
                        </p>
                        <p className="mt-3 max-w-[38rem] text-pretty text-[15px] leading-relaxed text-tc-ash tabular-nums">
                            {HERO_PRICES} <a href="#precios" className="tc-link hover:underline">Ver precios por modelo</a>
                        </p>
                    </div>
                    <figure className="min-w-0">
                        <HeroTeardown />
                    </figure>
                </div>
                <nav aria-label="Sucursales de reparación" className="mt-8 border-t border-tc-smoke py-4">
                    <p className="text-[15px] leading-relaxed text-tc-ash">
                        Talleres en{" "}
                        {BRANCHES.map((branch, index) => (
                            <Fragment key={branch.slug}>
                                {index > 0 && (index === BRANCHES.length - 1 ? " y " : ", ")}
                                <Link href={branch.url} className="tc-link hover:underline">{branch.shortName}, {branch.street}</Link>
                            </Fragment>
                        ))}. {BUSINESS_PROFILE.hours.text}.
                    </p>
                </nav>
                <RepairBrandLinks dividers={false} />
            </div>
        </section>
    );
}
