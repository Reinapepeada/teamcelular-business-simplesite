import Link from "next/link";
import { SiApple, SiGoogle, SiMotorola, SiSamsung, SiXiaomi } from "react-icons/si";

export const REPAIR_BRANDS = [
  { label: "iPhone", slug: "iphone", Icon: SiApple },
  { label: "Samsung", slug: "samsung", Icon: SiSamsung },
  { label: "Motorola", slug: "motorola", Icon: SiMotorola },
  { label: "Xiaomi", slug: "xiaomi", Icon: SiXiaomi },
];

// La portada suma Pixel; las demás páginas y el pie siguen con las cuatro.
export const HOME_REPAIR_BRANDS = [...REPAIR_BRANDS, { label: "Google Pixel", slug: "google-pixel", Icon: SiGoogle }];

// El logo es la marca: el nombre queda solo para lectores de pantalla.
export default function RepairBrandLinks({ dividers = true, brands = REPAIR_BRANDS }: { readonly dividers?: boolean; readonly brands?: typeof REPAIR_BRANDS }) {
  return (
    <nav aria-label="Reparaciones por marca" className={`tc-stagger grid gap-2 ${brands.length > 4 ? "grid-cols-6 sm:grid-cols-5 max-sm:[&>*]:col-span-2 max-sm:[&>:nth-child(4)]:col-start-2" : "grid-cols-4"} py-6 sm:py-8${dividers ? " border-y border-tc-smoke" : ""}`}>
      {brands.map(({ label, slug, Icon }) => (
        <Link key={slug} href={`/guias/reparacion-${slug}-buenos-aires`}
          className="group flex min-h-24 flex-col items-center justify-center gap-3 rounded-2xl text-tc-silk transition-colors hover:text-tc-link focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tc-link sm:min-h-32">
          {/* viewBox siempre explícito: con undefined el SVG pierde el suyo y el logo queda a 24 px. */}
          <Icon aria-hidden viewBox={slug === "samsung" ? "0 9 24 6" : "0 0 24 24"}
            className={`transition-transform duration-300 ease-out motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-105 ${slug === "samsung" ? "h-6 w-[4.5rem] max-w-full sm:h-10 sm:w-40" : "h-10 w-10 sm:h-16 sm:w-16"}`} />
          {/* Rayita que crece al pasar el mouse: marca la elegida sin poner fondo. */}
          <span aria-hidden className="h-0.5 w-8 scale-x-0 rounded-full bg-current transition-transform duration-300 group-hover:scale-x-100" />
          <span className="sr-only">Reparación de {label}</span>
        </Link>
      ))}
    </nav>
  );
}
