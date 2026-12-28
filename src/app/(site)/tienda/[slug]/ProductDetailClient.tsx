"use client";

import React, { useRef, useState } from 'react';
import StoreImage from '@/components/store/StoreImage';
import Link from 'next/link';
import {
    Share2,
    ChevronLeft,
    ChevronRight,
    Shield,
    Truck,
    RotateCcw,
    Check,
    Minus,
    Plus,
} from "lucide-react";

import {
    formatPrice,
    getAllProductImages,
    getAvailableColors,
    getAvailableSizes,
    calculateTotalStock
} from '@/services/products';
import { getProductWarranty, type Product } from '@/app/tienda/product';
import useCartStore from '@/store/cartStore';
import { claveDeCarrito } from "@/lib/cartKey";
import TrackView from '@/components/analytics/TrackView';
import { etiquetaCondicion } from '@/lib/fixbeeCatalog';
import { slugify } from '@/lib/productSlug';
import RecentlyViewed from '@/components/store/RecentlyViewed';
import { buildProductFacts } from '@/lib/productSeo';
import { BUSINESS_PROFILE, whatsappUrl } from '@/lib/businessProfile';
import TrackedCtaLink from '@/components/cro/TrackedCtaLink';
import { merchantId } from '@/lib/merchantId';
import { STORE_SHIPPING_MESSAGE, STORE_SHIPPING_SUMMARY } from '@/lib/storeShipping';
import {
    hayParaComprar,
    sePuedeRestar,
    sePuedeSumar,
    stockQueManda,
} from '@/lib/stockDeLaFicha';

// Color mapping for display
const colorMap: Record<string, string> = {
    'NEGRO': '#000000',
    'BLANCO': '#FFFFFF',
    'ROJO': '#EF4444',
    'AZUL': '#3B82F6',
    'VERDE': '#22C55E',
    'AMARILLO': '#EAB308',
    'NARANJA': '#F97316',
    'VIOLETA': '#8B5CF6',
    'ROSADO': '#EC4899',
    'MARRON': '#92400E',
    'GRIS': '#6B7280',
    'BORDO': '#7F1D1D',
};

// Color name translations
const colorNames: Record<string, string> = {
    'NEGRO': 'Negro',
    'BLANCO': 'Blanco',
    'ROJO': 'Rojo',
    'AZUL': 'Azul',
    'VERDE': 'Verde',
    'AMARILLO': 'Amarillo',
    'NARANJA': 'Naranja',
    'VIOLETA': 'Violeta',
    'ROSADO': 'Rosado',
    'MARRON': 'Marrón',
    'GRIS': 'Gris',
    'BORDO': 'Bordó',
};

interface Props {
    productProp?: Product | null;
    /**
     * El slug del producto EN FIXBEE, que es lo unico que entiende el checkout:
     * el catalogo publico no expone ids. Lo resuelve el server component, que
     * es quien pregunto por el.
     */
    storeSlugProp?: string | null;
    /** Sugerencias que arma el server component; van al pie de la ficha. */
    children?: React.ReactNode;
}

export default function ProductDetailClient({ productProp, storeSlugProp, children }: Props) {

    // El producto llega resuelto del server, que hace `notFound()` si no
    // existe: no hay estado que actualizar ni error que mostrar acá.
    const product: Product | null = productProp ?? null;
    const availableColors = product ? getAvailableColors(product.variants) : [];
    const availableSizes = product ? getAvailableSizes(product.variants) : [];

    // UI States
    const [selectedImageIndex, setSelectedImageIndex] = useState(0);
    const [selectedColor, setSelectedColor] = useState<string | null>(() => availableColors[0] ?? null);
    const [selectedSize, setSelectedSize] = useState<string | null>(() => availableSizes[0] ?? null);
    const [quantity, setQuantity] = useState(1);
    const [feedback, setFeedback] = useState('');

    const { addToCart, openCart } = useCartStore();

    const selectedVariant = product?.variants.find(v => {
            const colorMatch = !selectedColor || v.color === selectedColor;
            const sizeMatch = !selectedSize || v.size === selectedSize;
            return colorMatch && sizeMatch;
        }) ?? null;

    // Get images
    const images = product ? getAllProductImages(product) : ['/placeholder.jpg'];
    const totalStock = product ? calculateTotalStock(product.variants) : 0;

    // La galería es un carrusel con scroll nativo: deslizar con el dedo funciona
    // solo, y las flechas y miniaturas mueven ese mismo scroll.
    const galleryRef = useRef<HTMLDivElement>(null);
    const goToImage = (index: number) => {
        const gallery = galleryRef.current;
        if (!gallery) return;
        const suave = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        gallery.scrollTo({ left: index * gallery.clientWidth, behavior: suave ? 'smooth' : 'auto' });
    };
    const onGalleryScroll = () => {
        const gallery = galleryRef.current;
        if (!gallery || gallery.clientWidth === 0) return;
        const index = Math.round(gallery.scrollLeft / gallery.clientWidth);
        if (index !== selectedImageIndex) setSelectedImageIndex(index);
    };
    const nextImage = () => goToImage((selectedImageIndex + 1) % images.length);
    const prevImage = () => goToImage((selectedImageIndex - 1 + images.length) % images.length);

    // Handle quantity
    const incrementQuantity = () => {
        if (sePuedeSumar(quantity, selectedVariant, totalStock)) setQuantity(q => q + 1);
    };

    const decrementQuantity = () => {
        if (sePuedeRestar(quantity)) setQuantity(q => q - 1);
    };

    // "Comprar ahora" abre el carrito para seguir la compra; "Agregar al carrito"
    // suma y deja seguir mirando, como en MercadoLibre y Amazon.
    const handleBuyNow = () => {
        if (product) {
            // Si ya está en el carrito, solo completa hasta la cantidad elegida.
            const key = claveDeCarrito(product.id, selectedVariant?.id, storeSlugProp ?? null);
            const item = useCartStore.getState().getItemByKey(key);
            const faltan = Math.max(0, quantity - (item?.quantity ?? 0));
            // Con 0 unidades igual actualiza precio, stock y envío del carrito guardado.
            const cambio = item && (item.product.retail_price !== product.retail_price
                || item.variant?.stock !== selectedVariant?.stock
                || item.shipping_enabled !== (product.shipping_enabled !== false));
            if (faltan > 0 || cambio) addToCart(product, selectedVariant, faltan, storeSlugProp ?? null);
            openCart();
        }
    };
    const handleAddToCart = () => {
        if (product) {
            addToCart(product, selectedVariant, quantity, storeSlugProp ?? null);
            setFeedback('Agregado al carrito.');
        }
    };

    const handleShare = async () => {
        if (!product) return;
        try {
            if (navigator.share) {
                await navigator.share({ title: product.name, url: window.location.href });
            } else {
                await navigator.clipboard.writeText(window.location.href);
                setFeedback('Enlace copiado.');
            }
        } catch (error) {
            if (!(error instanceof DOMException && error.name === 'AbortError')) {
                setFeedback('No pudimos compartir el enlace. Podés copiarlo desde la barra de direcciones.');
            }
        }
    };

    // **No hay pantalla de carga ni de error.** El producto lo resuelve el
    // server component, que hace `notFound()` cuando el slug no existe: acá no
    // queda ningún camino en el que falte. El `if` es para el tipo, no para el
    // comprador.
    if (!product) return null;

    const price = formatPrice(product.retail_price);
    const condition = etiquetaCondicion(product.storeCondition);
    const warranty = getProductWarranty(product);
    const stockVisible = stockQueManda(selectedVariant, totalStock);
    const sePuedeComprar = hayParaComprar(selectedVariant, totalStock);
    const avisoDeStock = `${BUSINESS_PROFILE.whatsapp}?text=${encodeURIComponent(`Hola Team Celular, quiero que me avisen cuando vuelva a haber stock de ${product.name}.`)}`;

    return (
        <div className="mx-auto w-full max-w-screen-xl px-4 pb-28 pt-4 sm:px-6 sm:pt-8 lg:pb-12">
            <TrackView eventName="view_item" properties={{ currency: "ARS", value: product.retail_price,
                items: [{ item_id: storeSlugProp ? merchantId(storeSlugProp) : `product-${product.id}`, item_name: product.name, price: product.retail_price, quantity: 1 }] }} />
            {/* Breadcrumb */}
            <nav aria-label="Ruta de navegación" className="mb-5 flex items-center gap-2 text-sm text-tc-graphite sm:mb-8 dark:text-tc-ash">
                <Link href="/tienda" className="shrink-0 underline-offset-4 hover:underline">
                    Tienda
                </Link>
                {product.category?.name && (
                    <>
                        <span aria-hidden="true">/</span>
                        <Link
                            href={`/tienda/categoria/${slugify(product.category.name)}`}
                            className="truncate underline-offset-4 hover:underline"
                        >
                            {product.category.name}
                        </Link>
                    </>
                )}
                <span aria-hidden="true" className="hidden sm:inline">/</span>
                <span aria-current="page" className="sr-only sm:not-sr-only sm:truncate">{product.name}</span>
            </nav>

            <div className="grid grid-cols-1 gap-y-5 sm:gap-y-6 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-12 xl:gap-x-16">
                {/* Image Gallery */}
                <div className="min-w-0 space-y-3 lg:row-span-2">
                    <div className="relative aspect-square overflow-hidden bg-tc-silk">
                        <div
                            ref={galleryRef}
                            onScroll={onGalleryScroll}
                            role="region"
                            aria-label={`Fotos de ${product.name}`}
                            className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                        >
                            {images.map((img, index) => (
                                <div key={index} className="relative h-full w-full shrink-0 snap-center">
                                    <StoreImage
                                        src={img}
                                        alt={index === 0 ? product.name : `${product.name} - foto ${index + 1}`}
                                        fill
                                        className="object-contain"
                                        priority={index === 0}
                                        sizes="(max-width: 639px) calc(100vw - 32px), (max-width: 1023px) calc(100vw - 48px), (max-width: 1279px) calc(52.4vw - 50px), 612px"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    {images.length > 1 && (
                        <div className="flex items-center justify-between gap-3">
                            <div className="flex min-w-0 gap-2 overflow-x-auto p-1">
                                {images.map((img, index) => (
                                    <button
                                        key={index}
                                        onClick={() => goToImage(index)}
                                        aria-label={`Ver foto ${index + 1}`}
                                        aria-pressed={selectedImageIndex === index}
                                        className="relative h-12 w-12 shrink-0 bg-tc-silk aria-pressed:ring-2 aria-pressed:ring-tc-action aria-pressed:ring-offset-2 dark:ring-offset-tc-canvas sm:h-14 sm:w-14"
                                    >
                                        {/* alt vacío: el botón ya dice "Ver foto N" y la foto grande lleva el texto. */}
                                        <StoreImage
                                            src={img}
                                            alt=""
                                            fill
                                            className="object-contain"
                                            sizes="(max-width: 639px) 48px, 56px"
                                        />
                                    </button>
                                ))}
                            </div>
                            <div className="flex shrink-0 items-center text-sm tabular-nums">
                                <button type="button" onClick={prevImage} aria-label="Foto anterior" className="grid h-11 w-11 place-items-center hover:text-tc-link-ink dark:hover:text-tc-link">
                                    <ChevronLeft size={20} aria-hidden="true" />
                                </button>
                                <span>{selectedImageIndex + 1} / {images.length}</span>
                                <button type="button" onClick={nextImage} aria-label="Foto siguiente" className="grid h-11 w-11 place-items-center hover:text-tc-link-ink dark:hover:text-tc-link">
                                    <ChevronRight size={20} aria-hidden="true" />
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Product Info. Debajo de lg sus bloques pasan a ser hijos de la grilla
                    (contents) para que el título suba sobre la galería. */}
                <div className="min-w-0 max-lg:contents lg:col-start-2 lg:space-y-5">
                    <header className="space-y-2 max-lg:order-first">
                        <h1 className="break-words text-2xl font-semibold leading-tight sm:text-3xl">{product.name}</h1>
                        {(product.brand?.name || condition) && (
                            <p className="flex flex-wrap items-baseline gap-x-2 text-sm text-tc-graphite dark:text-tc-ash">
                                {product.brand?.name}
                                {product.brand?.name && condition && <span aria-hidden="true">·</span>}
                                {condition}
                            </p>
                        )}
                        {product.serial_number && <p className="text-sm text-tc-graphite dark:text-tc-ash">
                            SKU: {product.serial_number}
                        </p>}
                    </header>

                    {/* Price */}
                    <div className="lg:space-y-2">
                        <p className="hidden text-3xl font-semibold tabular-nums lg:block">${price}</p>
                        <p className="text-sm leading-relaxed text-tc-graphite dark:text-tc-ash">
                            Pagás con Mercado Pago: tarjeta, débito o dinero en cuenta. Las cuotas las ves al pagar.
                        </p>
                        <TrackedCtaLink
                            href={whatsappUrl(`Hola Team Celular, quiero saber si ${product.name} sirve para mi equipo. Modelo: `)}
                            external
                            directBranch
                            target="_blank"
                            eventName="whatsapp_click"
                            ctaName="product_fit_whatsapp"
                            ctaLocation="product_price"
                            ctaVariant="whatsapp"
                            className="tc-link inline-flex min-h-11 items-center underline underline-offset-4"
                        >
                            ¿Sirve para tu modelo? Preguntanos
                        </TrackedCtaLink>
                    </div>

                    {/* Color Selection */}
                    {availableColors.length > 0 && (
                        <div className="space-y-3">
                            <label className="text-sm font-medium">
                                Color: <span className="text-tc-ash">{selectedColor ? colorNames[selectedColor] || selectedColor : ''}</span>
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {availableColors.map((color) => (
                                    <button
                                        key={color}
                                        onClick={() => setSelectedColor(color)}
                                        aria-label={colorNames[color] || color}
                                        aria-pressed={selectedColor === color}
                                        className={`flex h-11 w-11 items-center justify-center rounded-full border-2 ${
                                            selectedColor === color
                                                ? 'border-tc-action'
                                                : 'border-tc-steel'
                                        }`}
                                        style={{ backgroundColor: colorMap[color] || '#86868b' }}
                                        title={colorNames[color] || color}
                                    >
                                        {selectedColor === color && (
                                            <Check className={`w-5 h-5 ${color === 'BLANCO' || color === 'AMARILLO' ? 'text-tc-canvas' : 'text-tc-paper'}`} />
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Size Selection */}
                    {availableSizes.length > 0 && (
                        <div className="space-y-3">
                            <label className="text-sm font-medium">
                                Tamaño/Capacidad: <span className="text-tc-ash">{selectedSize || ''}</span>
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {availableSizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        aria-pressed={selectedSize === size}
                                        className="min-h-11 border-b-2 border-transparent px-3 text-sm aria-pressed:border-tc-action aria-pressed:font-semibold"
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Caja de compra */}
                <div className="min-w-0 space-y-4 lg:col-start-2 lg:row-start-2">
                    {/* Stock Info */}
                    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                        {!sePuedeComprar ? (
                            <span className="text-sm text-tc-graphite dark:text-tc-ash">Sin stock</span>
                        ) : stockVisible < 10 ? (
                            // Mismo umbral que el listado: con pocas unidades se avisa, como en MercadoLibre.
                            <span className="text-sm text-tc-warning-ink dark:text-tc-warning">
                                {stockVisible === 1 ? 'Última unidad' : `Últimas ${stockVisible} unidades`}
                            </span>
                        ) : (
                            <span className="text-sm text-tc-graphite dark:text-tc-ash">{stockVisible} unidades disponibles</span>
                        )}
                        {sePuedeComprar && (
                            <div role="group" aria-label="Cantidad" className="flex items-center rounded-full border border-tc-line dark:border-tc-paper/20">
                                <button type="button" onClick={decrementQuantity} aria-label="Reducir cantidad" disabled={quantity <= 1} className="grid h-11 w-11 place-items-center rounded-full disabled:opacity-40">
                                    <Minus size={16} aria-hidden="true" />
                                </button>
                                <span className="min-w-6 text-center text-sm font-medium tabular-nums">{quantity}</span>
                                <button type="button" onClick={incrementQuantity} aria-label="Aumentar cantidad" disabled={!sePuedeSumar(quantity, selectedVariant, totalStock)} className="grid h-11 w-11 place-items-center rounded-full disabled:opacity-40">
                                    <Plus size={16} aria-hidden="true" />
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Comprar ahora. Debajo de lg queda fijo abajo junto al precio: la galería
                        ocupa la primera pantalla y la compra quedaba fuera de vista. */}
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
                        <div className="tc-buy-bar flex items-center gap-3 max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-40 max-lg:border-t max-lg:border-tc-paper/10 max-lg:bg-tc-canvas max-lg:pl-4 max-lg:pr-[4.5rem] max-lg:pt-3 max-lg:pb-[calc(0.75rem+env(safe-area-inset-bottom))] lg:min-w-40">
                            <p className="text-xl font-semibold tabular-nums lg:hidden">${price}</p>
                            {sePuedeComprar ? (
                                    <button type="button" onClick={handleBuyNow} className="tc-btn tc-btn-primary min-h-12 flex-1">
                                    Comprar ahora
                                </button>
                            ) : (
                                // Agotado: en vez de un botón apagado, una forma de enterarse cuando vuelva.
                                    <a href={avisoDeStock} target="_blank" rel="noopener noreferrer" className="tc-btn tc-btn-primary min-h-12 flex-1 text-center max-sm:px-3 max-sm:text-sm">
                                    Avisame cuando vuelva
                                </a>
                            )}
                        </div>
                        {sePuedeComprar && (
                            <button type="button" onClick={handleAddToCart} className="inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-tc-link-ink underline-offset-4 hover:underline dark:text-tc-link">
                                <Plus size={16} aria-hidden="true" />
                                Agregar al carrito
                            </button>
                        )}
                        <button
                            type="button"
                            onClick={handleShare}
                            className="inline-flex min-h-11 items-center gap-1.5 text-sm text-tc-graphite underline-offset-4 hover:underline dark:text-tc-ash"
                        >
                            <Share2 size={16} aria-hidden="true" />
                            Compartir
                        </button>
                    </div>
                    <p role="status" aria-live="polite" className="text-sm text-tc-graphite empty:sr-only dark:text-tc-ash">
                        {feedback}
                    </p>

                    {/* Benefits */}
                    <div className="space-y-3 border-t border-tc-mist pt-5 text-sm dark:border-tc-paper/15">
                        <div className="flex items-start gap-3">
                            <Truck size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
                            <div>
                                <p>{product.shipping_enabled === false ? "Retiro en el local" : "Envío a todo el país"}</p>
                                <p className="mt-0.5 text-tc-graphite dark:text-tc-ash">{product.shipping_enabled === false ? "Este producto no tiene envío" : STORE_SHIPPING_SUMMARY}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <Shield size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
                            <div>
                                {warranty.value !== 'consultar antes de comprar' ? (
                                    <p>{warranty.label}: {warranty.value}</p>
                                ) : (
                                    <a href={BUSINESS_PROFILE.whatsapp} target="_blank" rel="noopener noreferrer" className="text-sm underline underline-offset-4">
                                        Garantía: consultanos antes de comprar
                                    </a>
                                )}
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <RotateCcw size={18} aria-hidden="true" className="mt-0.5 shrink-0" />
                            <Link href="/devoluciones" className="underline underline-offset-4">Condiciones de devolución</Link>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-10 grid gap-x-12 gap-y-8 border-t border-tc-mist pt-8 lg:mt-14 lg:grid-cols-2 dark:border-tc-paper/15">
                {product.description && (
                    <section aria-labelledby="product-description" className="min-w-0">
                        <h2 id="product-description" className="text-xl font-semibold">Descripción</h2>
                        <p className="mt-3 max-w-prose whitespace-pre-line leading-relaxed text-tc-graphite dark:text-tc-ash">
                            {product.description}
                        </p>
                    </section>
                )}

                <section aria-labelledby="product-facts" className="min-w-0">
                    <h2 id="product-facts" className="text-xl font-semibold">Ficha del producto</h2>
                    <table className="mt-2 w-full table-fixed text-left text-sm">
                        <caption className="sr-only">Datos publicados de {product.name}</caption>
                        <tbody>
                            {buildProductFacts(product).map(([label, value]) => (
                                <tr key={label} className="border-b border-tc-mist last:border-0 dark:border-tc-paper/10">
                                    <th scope="row" className="w-1/3 py-3 pr-4 align-top font-medium">{label}</th>
                                    <td className="break-words py-3 text-tc-graphite dark:text-tc-ash">{value}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </section>
            </div>

            <section className="mt-8 max-w-prose">
                <h2 className="text-xl font-semibold">Antes de comprar</h2>
                <p className="mt-3 text-sm leading-relaxed text-tc-graphite dark:text-tc-ash">
                    ¿Tenés dudas sobre compatibilidad? <a href={BUSINESS_PROFILE.whatsapp} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Consultanos por WhatsApp</a> con el modelo de tu equipo.
                </p>
                <p className="mt-2 text-sm leading-relaxed text-tc-graphite dark:text-tc-ash">
                    {product.shipping_enabled === false ? "Solo retiro en el local" : `Retiro en el local o envío a domicilio. ${STORE_SHIPPING_MESSAGE}`}{" "}
                    <Link href="/envios" prefetch={false} className="underline underline-offset-4">Ver envíos y retiro</Link>
                </p>
            </section>

            {/* Product Details Section */}
            {product.variants.some(variant => variant.color || variant.size) && (
                <div className="mt-12">
                    <h2 className="mb-4 text-xl font-semibold">Variantes disponibles</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {product.variants.map((variant) => (
                            <div key={variant.id} className="flex min-w-0 items-start gap-3">
                                {variant.images[0] && (
                                    <span className="relative block h-[60px] w-[60px] flex-none bg-tc-silk">
                                        <StoreImage
                                            src={variant.images[0].image_url}
                                            alt={`${product.name} - ${variant.color || ''} ${variant.size || ''}`}
                                            fill
                                            className="object-contain"
                                            sizes="60px"
                                        />
                                    </span>
                                )}
                                <div className="min-w-0 break-words">
                                    <p className="font-medium">
                                        {variant.color && (colorNames[variant.color] || variant.color)}
                                        {variant.color && variant.size && ' - '}
                                        {variant.size}
                                    </p>
                                    <p className="text-sm text-tc-graphite dark:text-tc-ash">
                                        SKU: {variant.sku}
                                    </p>
                                    <p className="text-sm text-tc-graphite dark:text-tc-ash">
                                        {variant.stock > 0 ? `${variant.stock} en stock` : 'Sin stock'}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {children}
            {storeSlugProp && <RecentlyViewed slug={storeSlugProp} name={product.name} image={images[0]} />}
        </div>
    );
}
