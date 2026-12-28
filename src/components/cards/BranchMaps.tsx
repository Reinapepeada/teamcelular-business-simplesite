import Link from "next/link";
import BranchMap from "@/components/cards/BranchMap";
import { BRANCHES } from "@/lib/businessProfile";

/** Las dos sedes con su mapa. La sección que lo contiene lleva data-home-branches para que el pie no las repita. */
export default function BranchMaps() {
    return (
        <ul className="mt-10 grid gap-10 md:grid-cols-2 md:gap-8">
            {BRANCHES.map((branch) => (
                <li key={branch.slug}>
                    <BranchMap
                        address={`${branch.street}, ${branch.neighborhood}, CABA`}
                        name={branch.shortName}
                        className="!rounded-[20px] !border-0"
                    />
                    <div className="mt-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
                        <p className="font-display text-[clamp(2rem,4vw,3rem)] font-semibold leading-none">{branch.shortName}</p>
                        <Link href={branch.url} className="tc-link inline-flex min-h-11 items-center text-[17px]">Cómo llegar</Link>
                    </div>
                    <p className="tc-body mt-1">{branch.street}, {branch.neighborhood}.</p>
                    <a href={`tel:${branch.phone.replace(/[^+\d]/g, "")}`} data-cta-location="branch_maps" className="tc-link inline-flex min-h-11 items-center text-[17px]">{branch.phone}</a>
                </li>
            ))}
        </ul>
    );
}
