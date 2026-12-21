import Image from "next/image";
import { WARRANTY_SUMMARY_MESSAGE } from "@/lib/copyStandards";
import { BsWhatsapp } from "react-icons/bs";
import { getGoogleReviews } from "@/lib/googleReviews";
import TrackedCtaLink from "@/components/cro/TrackedCtaLink";
import BranchWhatsAppButton from "@/components/cro/BranchSelector";
import RepairBrandLinks from "@/components/repairs/RepairBrandLinks";

// Hero corto: marcas, precios y sucursales tienen su propio bloque más abajo.
export default async function BannerHome() {
    // Misma lectura cacheada que la sección de opiniones: sin pedido extra.
    const place = await getGoogleReviews();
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
                            <TrackedCtaLink href="/presupuesto-reparacion#solicitar-presupuesto" ctaName="home_hero_budget" ctaLocation="home_hero" ctaVariant="primary" className="tc-link inline-flex min-h-11 items-center text-[17px] underline underline-offset-4">
                                Pedir presupuesto por formulario
                            </TrackedCtaLink>
                        </div>
                        <p className="mt-6 max-w-[34rem] text-pretty text-[15px] leading-relaxed text-tc-ash">
                            <a href="#garantia" className="tc-link hover:underline">{WARRANTY_SUMMARY_MESSAGE}</a>.
                            {place && <> {place.rating.toFixed(1).replace(".", ",")} en Google, con <a href="#opiniones" className="tc-link hover:underline">{place.user_ratings_total} reseñas</a>.</>}
                        </p>
                    </div>
                    <figure className="min-w-0">
                        <Image
                            src="/images/landings/mesa-reparacion-concepto-20261220.webp"
                            alt="Ilustración de un celular abierto sobre una mesa de trabajo negra, con la pantalla levantada y una pinza sobre un conector"
                            width={1254} height={1254} priority
                            sizes="(min-width: 1200px) 520px, (min-width: 1024px) 44vw, 100vw"
                            className="tc-fade-edges aspect-square w-full object-cover"
                        />
                    </figure>
                </div>
                <div className="mt-12 border-t border-tc-smoke pt-6">
                    <p className="text-[15px] text-tc-ash">Elegí tu marca</p>
                    <RepairBrandLinks dividers={false} />
                </div>
            </div>
        </section>
    );
}
