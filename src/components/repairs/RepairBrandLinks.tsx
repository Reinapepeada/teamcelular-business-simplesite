import Link from "next/link";
import { SiApple, SiMotorola, SiSamsung, SiXiaomi } from "react-icons/si";

const brands = [
  { label: "iPhone", slug: "iphone", Icon: SiApple },
  { label: "Samsung", slug: "samsung", Icon: SiSamsung },
  { label: "Motorola", slug: "motorola", Icon: SiMotorola },
  { label: "Xiaomi", slug: "xiaomi", Icon: SiXiaomi },
];

// El logo es la marca: el nombre queda solo para lectores de pantalla.
export default function RepairBrandLinks({ dividers = true }: { readonly dividers?: boolean }) {
  return (
    <nav aria-label="Reparaciones por marca" className={`grid grid-cols-4 gap-2 py-6 sm:py-8${dividers ? " border-y border-tc-smoke" : ""}`}>
      {brands.map(({ label, slug, Icon }) => (
        <Link key={slug} href={`/guias/reparacion-${slug}-buenos-aires`}
          className="flex min-h-24 items-center justify-center rounded-2xl text-tc-silk transition-colors hover:bg-tc-charcoal hover:text-tc-link focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-tc-link sm:min-h-32">
          {/* viewBox siempre explícito: con undefined el SVG pierde el suyo y el logo queda a 24 px. */}
          <Icon aria-hidden viewBox={slug === "samsung" ? "0 9 24 6" : "0 0 24 24"}
            className={slug === "samsung" ? "h-6 w-[4.5rem] sm:h-10 sm:w-40" : "h-10 w-10 sm:h-16 sm:w-16"} />
          <span className="sr-only">Reparación de {label}</span>
        </Link>
      ))}
    </nav>
  );
}
