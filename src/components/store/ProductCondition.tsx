import { etiquetaCondicion } from "@/lib/fixbeeCatalog";

export default function ProductCondition({ condition }: { condition?: string }) {
    const label = etiquetaCondicion(condition);
    if (!label) return null;

    return (
        <span className="inline-flex rounded-full border border-tc-line px-3 py-1 text-xs font-medium capitalize text-tc-graphite dark:border-tc-graphite dark:text-tc-ash">
            {label}
        </span>
    );
}
