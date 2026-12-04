"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import type {
    CatalogFilterOptions,
    CatalogFiltersState,
} from "@/lib/catalog";

interface CatalogFiltersProps {
    basePath: string;
    filters: CatalogFiltersState;
    options: CatalogFilterOptions;
    forcedCategoryName?: string;
}

function ActiveFilter({
    children,
}: {
    readonly children: React.ReactNode;
}) {
    return (
        <span className="inline-flex min-h-11 items-center rounded-full border border-tc-mist dark:border-tc-paper/10 bg-tc-paper dark:bg-tc-charcoal px-3 py-1 text-xs font-medium text-tc-graphite dark:text-tc-ash">
            {children}
        </span>
    );
}

export default function CatalogFilters({
    basePath,
    filters,
    options,
    forcedCategoryName,
}: CatalogFiltersProps) {
    const detailsRef = useRef<HTMLDetailsElement>(null);
    const hasActiveFilters =
        filters.categories.length > 0 ||
        filters.brands.length > 0 ||
        Boolean(filters.minPrice) ||
        Boolean(filters.maxPrice) ||
        Boolean(filters.sort);

    const minPrice = filters.minPrice || String(options.priceRange.min || 0);
    const maxPrice = filters.maxPrice || String(options.priceRange.max || 0);

    useEffect(() => {
        const desktop = window.matchMedia("(min-width: 1024px)");
        const update = () => {
            if (detailsRef.current) detailsRef.current.open = desktop.matches || hasActiveFilters;
        };
        update();
        desktop.addEventListener("change", update);
        return () => desktop.removeEventListener("change", update);
    }, [hasActiveFilters]);

    return (
        <form action={basePath} method="get" className="space-y-3">
                <div className="space-y-2">
                    <label
                        htmlFor="catalog-search"
                        className="text-sm font-medium text-tc-charcoal dark:text-tc-silk"
                    >
                        Buscar producto
                    </label>
                    {/* Debajo de lg van en una fila: apilados, el buscador dejaba el primer producto fuera de la pantalla. */}
                    <div className="flex flex-col items-start gap-2 max-lg:flex-row max-lg:items-center">
                        <input
                            id="catalog-search"
                            name="search"
                            type="search"
                            defaultValue={filters.search}
                            placeholder="Ej: cargador iPhone, modulo Samsung"
                            className="min-h-12 w-full min-w-0 rounded-2xl border border-tc-line dark:border-tc-graphite px-4 text-base text-tc-charcoal dark:text-tc-silk outline-none transition focus:border-tc-action focus:ring-2 focus:ring-tc-action/20"
                        />
                        <button type="submit" className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-tc-action px-5 text-sm font-semibold text-tc-paper hover:bg-tc-action-hover">
                            Buscar
                        </button>
                    </div>
                </div>

        <details
            ref={detailsRef}
            open={hasActiveFilters}
            className="tc-filters rounded-[28px] bg-tc-charcoal p-4 lg:p-5"
        >
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-2 text-tc-canvas dark:text-tc-silk">
                <span className="text-base font-semibold">Filtros</span>
                <span className="text-sm font-medium text-tc-link-ink dark:text-tc-link lg:hidden">
                    Ver opciones
                </span>
            </summary>
            <p className="mt-1 hidden text-sm text-tc-graphite lg:block dark:text-tc-ash">
                Filtra por marca, categoria, precio o una palabra clave.
            </p>

            {hasActiveFilters ? (
                <div className="mt-4 flex flex-wrap gap-2">
                    {forcedCategoryName ? (
                        <ActiveFilter>{forcedCategoryName}</ActiveFilter>
                    ) : null}
                    {filters.search ? (
                        <ActiveFilter>Busqueda: {filters.search}</ActiveFilter>
                    ) : null}
                    {filters.categories.map((category) => (
                        <ActiveFilter key={category}>{category}</ActiveFilter>
                    ))}
                    {filters.brands.map((brand) => (
                        <ActiveFilter key={brand}>{brand}</ActiveFilter>
                    ))}
                    {filters.minPrice || filters.maxPrice ? (
                        <ActiveFilter>
                            ${minPrice} - ${maxPrice}
                        </ActiveFilter>
                    ) : null}
                </div>
            ) : null}

            <div className="mt-4 space-y-5 lg:mt-6 lg:space-y-6">
                <div className="space-y-2">
                    <label
                        htmlFor="catalog-sort"
                        className="text-sm font-medium text-tc-charcoal dark:text-tc-silk"
                    >
                        Orden
                    </label>
                    <select
                        id="catalog-sort"
                        name="sort"
                        defaultValue={filters.sort}
                        className="min-h-12 w-full rounded-2xl border border-tc-line dark:border-tc-graphite bg-tc-paper dark:bg-tc-charcoal px-4 text-sm text-tc-charcoal dark:text-tc-silk outline-none transition focus:border-tc-action focus:ring-2 focus:ring-tc-action/20"
                    >
                        <option value="">Relevancia</option>
                        <option value="price-asc">Menor precio</option>
                        <option value="price-desc">Mayor precio</option>
                        <option value="name-asc">Nombre A-Z</option>
                    </select>
                </div>

                {!forcedCategoryName ? (
                    <fieldset className="space-y-3">
                        <legend className="text-sm font-medium text-tc-charcoal dark:text-tc-silk">
                            Categorias
                        </legend>
                        <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
                            {/* **De a una, y no de a muchas.** La vidriera
                                filtra y pagina en la base, que acepta una
                                categoria por consulta. Con casillas, el
                                comprador marcaba tres, veia las tres marcadas y
                                la consulta llevaba una sola: los resultados y
                                el total eran de otra seleccion que la que la
                                pantalla mostraba. */}
                            <label
                                className="flex min-h-11 cursor-pointer items-center gap-3 rounded-2xl border border-tc-mist dark:border-tc-paper/10 px-3 py-2 text-sm text-tc-graphite dark:text-tc-ash transition hover:border-tc-action/40 hover:bg-tc-silk dark:hover:bg-tc-smoke"
                            >
                                <input
                                    type="radio"
                                    name="categories"
                                    value=""
                                    defaultChecked={filters.categories.length === 0}
                                    className="h-5 w-5 shrink-0 border-tc-line dark:border-tc-graphite text-tc-link-ink dark:text-tc-link focus:ring-tc-action"
                                />
                                <span>Todas</span>
                            </label>
                            {options.categories.map((category) => (
                                <label
                                    key={category}
                                    className="flex min-h-11 cursor-pointer items-center gap-3 rounded-2xl border border-tc-mist dark:border-tc-paper/10 px-3 py-2 text-sm text-tc-graphite dark:text-tc-ash transition hover:border-tc-action/40 hover:bg-tc-silk dark:hover:bg-tc-smoke"
                                >
                                    <input
                                        type="radio"
                                        name="categories"
                                        value={category}
                                        defaultChecked={filters.categories.includes(
                                            category,
                                        )}
                                        className="h-5 w-5 shrink-0 border-tc-line dark:border-tc-graphite text-tc-link-ink dark:text-tc-link focus:ring-tc-action"
                                    />
                                    <span>{category}</span>
                                </label>
                            ))}
                        </div>
                    </fieldset>
                ) : (
                    <div className="rounded-2xl border border-tc-mist dark:border-tc-paper/10 bg-tc-silk dark:bg-tc-charcoal p-4">
                        <p className="text-sm font-medium text-tc-charcoal dark:text-tc-silk">
                            Categoria actual
                        </p>
                        <p className="mt-1 text-sm text-tc-graphite dark:text-tc-ash">
                            {forcedCategoryName}
                        </p>
                    </div>
                )}

                <fieldset className="space-y-3">
                    <legend className="text-sm font-medium text-tc-charcoal dark:text-tc-silk">
                        Marcas
                    </legend>
                    <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
                        {/* Una marca por consulta, por lo mismo que las
                            categorias. */}
                        <label
                            className="flex min-h-11 cursor-pointer items-center gap-3 rounded-2xl border border-tc-mist dark:border-tc-paper/10 px-3 py-2 text-sm text-tc-graphite dark:text-tc-ash transition hover:border-tc-action/40 hover:bg-tc-silk dark:hover:bg-tc-smoke"
                        >
                            <input
                                type="radio"
                                name="brands"
                                value=""
                                defaultChecked={filters.brands.length === 0}
                                className="h-5 w-5 shrink-0 border-tc-line dark:border-tc-graphite text-tc-link-ink dark:text-tc-link focus:ring-tc-action"
                            />
                            <span>Todas</span>
                        </label>
                        {options.brands.map((brand) => (
                            <label
                                key={brand}
                                className="flex min-h-11 cursor-pointer items-center gap-3 rounded-2xl border border-tc-mist dark:border-tc-paper/10 px-3 py-2 text-sm text-tc-graphite dark:text-tc-ash transition hover:border-tc-action/40 hover:bg-tc-silk dark:hover:bg-tc-smoke"
                            >
                                <input
                                    type="radio"
                                    name="brands"
                                    value={brand}
                                    defaultChecked={filters.brands.includes(brand)}
                                    className="h-5 w-5 shrink-0 border-tc-line dark:border-tc-graphite text-tc-link-ink dark:text-tc-link focus:ring-tc-action"
                                />
                                <span>{brand}</span>
                            </label>
                        ))}
                    </div>
                </fieldset>

                <fieldset className="space-y-3">
                    <legend className="text-sm font-medium text-tc-charcoal dark:text-tc-silk">
                        Rango de precio
                    </legend>
                    <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-2">
                            <label
                                htmlFor="catalog-min-price"
                                className="text-xs font-medium uppercase tracking-[0.16em] text-tc-graphite dark:text-tc-ash"
                            >
                                Minimo
                            </label>
                            <input
                                id="catalog-min-price"
                                type="number"
                                name="minPrice"
                                min={options.priceRange.min}
                                max={options.priceRange.max}
                                defaultValue={filters.minPrice}
                                placeholder={String(options.priceRange.min)}
                                className="min-h-12 w-full rounded-2xl border border-tc-line dark:border-tc-graphite px-4 text-sm text-tc-charcoal dark:text-tc-silk outline-none transition focus:border-tc-action focus:ring-2 focus:ring-tc-action/20"
                            />
                        </div>
                        <div className="space-y-2">
                            <label
                                htmlFor="catalog-max-price"
                                className="text-xs font-medium uppercase tracking-[0.16em] text-tc-graphite dark:text-tc-ash"
                            >
                                Maximo
                            </label>
                            <input
                                id="catalog-max-price"
                                type="number"
                                name="maxPrice"
                                min={options.priceRange.min}
                                max={options.priceRange.max}
                                defaultValue={filters.maxPrice}
                                placeholder={String(options.priceRange.max)}
                                className="min-h-12 w-full rounded-2xl border border-tc-line dark:border-tc-graphite px-4 text-sm text-tc-charcoal dark:text-tc-silk outline-none transition focus:border-tc-action focus:ring-2 focus:ring-tc-action/20"
                            />
                        </div>
                    </div>
                </fieldset>

                <div className="flex flex-col gap-3 sm:flex-row">
                    <button
                        type="submit"
                        className="inline-flex min-h-12 items-center justify-center rounded-full bg-tc-action px-5 text-sm font-semibold text-tc-paper transition hover:bg-tc-action-hover"
                    >
                        Aplicar filtros
                    </button>
                    <Link
                        href={basePath}
                        className="inline-flex min-h-12 items-center justify-center rounded-full border border-tc-line dark:border-tc-graphite px-5 text-sm font-semibold text-tc-graphite dark:text-tc-ash transition hover:border-tc-steel hover:bg-tc-silk dark:hover:bg-tc-smoke"
                    >
                        Limpiar
                    </Link>
                </div>
            </div>
        </details>
        </form>
    );
}
