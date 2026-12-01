"use client";

import React, { useRef, useState } from 'react';
import StoreImage from '@/components/store/StoreImage';
import Link from 'next/link';
import {
    ShoppingCart,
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
import TrackView from '@/components/analytics/TrackView';
import ProductCondition from '@/components/store/ProductCondition';
import RecentlyViewed from '@/components/store/RecentlyViewed';
import StockAlertForm from '@/components/store/StockAlertForm';
import { buildProductFacts } from '@/lib/productSeo';
import { BUSINESS_PROFILE } from '@/lib/businessProfile';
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

const CHIP = "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium";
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
            addToCart(product, selectedVariant, quantity, storeSlugProp ?? null);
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

    // Calculate discount (example: 0% off)
    const discount = 0;
    const originalPrice = product.retail_price;
    const discountedPrice = originalPrice * (1 - discount / 100);
    const warranty = getProductWarranty(product);
    const stockVisible = stockQueManda(selectedVariant, totalStock);
    const sePuedeComprar = hayParaComprar(selectedVariant, totalStock);
    const avisoDeStock = `${BUSINESS_PROFILE.whatsapp}?text=${encodeURIComponent(`Hola Team Celular, quiero que me avisen cuando vuelva a haber stock de ${product.name}.`)}`;

    return (
        <div className="mx-auto w-full max-w-screen-xl px-4 sm:px-6 pt-4 pb-28 sm:py-8">
            <TrackView eventName="view_item" properties={{ currency: "ARS", value: product.retail_price,
                items: [{ item_id: storeSlugProp || `product-${product.id}`, item_name: product.name, price: product.retail_price, quantity: 1 }] }} />
            {/* Breadcrumb */}
            <nav className="flex items-center space-x-2 text-xs sm:text-sm mb-4 sm:mb-6 overflow-x-auto pb-2">
                <Link href="/tienda" className="text-muted-foreground hover:text-primary dark:hover:text-secondary transition-colors">
                    Tienda
                </Link>
                <span className="text-muted-foreground">/</span>
                {product?.category && (
                    <>
                        <Link
                            href={`/tienda/categoria/${(product.category.name || '').toString().normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}
                            className="text-muted-foreground hover:text-primary dark:hover:text-secondary transition-colors"
                        >
                            {product.category.name}
                        </Link>
                        <span className="text-muted-foreground">/</span>
                    </>
                )}
                <span className="font-medium">{product?.name}</span>
            </nav>

            {/* Tres zonas, como en MercadoLibre y Amazon: galería, datos y caja de compra.
                En lg la caja va debajo de los datos; debajo de lg todo queda en una columna. */}
            <div className="grid grid-cols-1 gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-x-12 xl:grid-cols-[minmax(0,5fr)_minmax(0,4fr)_minmax(0,3fr)] xl:gap-x-8">
                {/* Image Gallery */}
                <div className="space-y-4 lg:row-span-2 xl:row-span-1">
                    <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800">
                        <div
                            ref={galleryRef}
                            onScroll={onGalleryScroll}
                            aria-label={`Fotos de ${product.name}`}
                            className="flex h-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                        >
                            {images.map((img, index) => (
                                <div key={index} className="relative h-full w-full shrink-0 snap-center">
                                    <StoreImage
                                        src={img}
                                        alt={index === 0 ? product.name : `${product.name} - foto ${index + 1}`}
                                        fill
                                        className="object-contain p-4"
                                        priority={index === 0}
                                        sizes="(max-width: 1024px) 100vw, 50vw"
                                    />
                                </div>
                            ))}
                        </div>
                        {images.length > 1 && (
                            <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-black/60 px-2.5 py-0.5 text-xs tabular-nums text-white">
                                {selectedImageIndex + 1} / {images.length}
                            </span>
                        )}

                        {/* Navigation arrows */}
                        {images.length > 1 && (
                            <>
                                <button
                                    onClick={prevImage}
                                    aria-label="Foto anterior"
                                    className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 dark:bg-gray-800/80 shadow-lg hover:bg-white dark:hover:bg-gray-800 transition-colors"
                                >
                                    <ChevronLeft className="w-5 h-5" />
                                </button>
                                <button
                                    onClick={nextImage}
                                    aria-label="Foto siguiente"
                                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/80 dark:bg-gray-800/80 shadow-lg hover:bg-white dark:hover:bg-gray-800 transition-colors"
                                >
                                    <ChevronRight className="w-5 h-5" />
                                </button>
                            </>
                        )}

                        {/* Discount badge */}
                        {discount > 0 && (
                            <div className="absolute top-4 left-4">
                                <span className={`${CHIP} bg-red-600 text-white`}>-{discount}%</span>
                            </div>
                        )}
                    </div>

                    {/* Thumbnails */}
                    {images.length > 1 && (
                        <div className="flex gap-2 overflow-x-auto pb-2">
                            {images.map((img, index) => (
                                <button
                                    key={index}
                                    onClick={() => goToImage(index)}
                                    aria-label={`Ver foto ${index + 1}`}
                                    aria-pressed={selectedImageIndex === index}
                                    className={`relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-colors ${
                                        selectedImageIndex === index
                                            ? 'border-primary'
                                            : 'border-transparent hover:border-gray-300'
                                    }`}
                                >
                                    {/* alt vacío: el botón ya dice "Ver foto N" y la foto grande lleva el texto. */}
                                    <StoreImage
                                        src={img}
                                        alt=""
                                        fill
                                        className="object-cover"
                                        sizes="80px"
                                    />
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Product Info. Debajo de lg sus bloques pasan a ser hijos de la grilla
                    (contents) para que el título suba sobre la galería. */}
                <div className="max-lg:contents lg:space-y-6">
                    <div className="space-y-3 max-lg:order-first">
                        {/* Brand & Category */}
                        <div className="flex flex-wrap gap-2">
                            {product.brand && (
                                <span className={`${CHIP} bg-warning/20 text-warning`}>{product.brand.name}</span>
                            )}
                            {product.category && (
                                <span className={`${CHIP} border border-white/15 text-[#f5f5f7]`}>
                                    <span aria-hidden className="h-2 w-2 rounded-full bg-secondary" />
                                    {product.category.name}
                                </span>
                            )}
                            <span className={`${CHIP} ${totalStock > 0 ? 'bg-success/20 text-success' : 'bg-white/10 text-slate-300'}`}>
                                {totalStock > 0 ? 'Disponible' : 'Agotado'}
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="text-xl font-bold sm:text-2xl lg:text-3xl">{product.name}</h1>

                        {/* SKU */}
                        {product.serial_number && <p className="text-sm text-muted-foreground">
                            SKU: {product.serial_number}
                        </p>}
                    </div>

                    {/* Price */}
                    <div className="space-y-2">
                        <div className="flex flex-wrap items-center gap-3">
                            {discount > 0 ? (
                                <>
                                    <p className="text-lg line-through text-gray-400">
                                        ${formatPrice(originalPrice)}
                                    </p>
                                    <p className="text-4xl font-bold text-red-600">
                                        ${formatPrice(discountedPrice)}
                                    </p>
                                    <p className="text-sm text-green-600 font-medium">
                                        ¡Ahorrás ${formatPrice(originalPrice - discountedPrice)}!
                                    </p>
                                </>
                            ) : (
                                <p className="text-4xl font-bold">
                                    ${formatPrice(originalPrice)}
                                </p>
                            )}
                            <ProductCondition condition={product.storeCondition} />
                        </div>
                        <p className="text-sm text-muted-foreground">
                            Pagás con Mercado Pago: tarjeta, débito o dinero en cuenta. Las cuotas las ves al pagar.
                        </p>
                    </div>

                    {/* Color Selection */}
                    {availableColors.length > 0 && (
                        <div className="space-y-3">
                            <label className="text-sm font-medium">
                                Color: <span className="text-muted-foreground">{selectedColor ? colorNames[selectedColor] || selectedColor : ''}</span>
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {availableColors.map((color) => (
                                    <button
                                        key={color}
                                        onClick={() => setSelectedColor(color)}
                                        className={`w-10 h-10 rounded-full border-2 transition-all flex items-center justify-center ${
                                            selectedColor === color
                                                ? 'border-primary scale-110'
                                                : 'border-gray-300 hover:border-gray-400'
                                        }`}
                                        style={{ backgroundColor: colorMap[color] || '#gray' }}
                                        title={colorNames[color] || color}
                                    >
                                        {selectedColor === color && (
                                            <Check className={`w-5 h-5 ${color === 'BLANCO' || color === 'AMARILLO' ? 'text-black' : 'text-white'}`} />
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
                                Tamaño/Capacidad: <span className="text-muted-foreground">{selectedSize || ''}</span>
                            </label>
                            <div className="flex flex-wrap gap-2">
                                {availableSizes.map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setSelectedSize(size)}
                                        className={`px-4 py-2 rounded-lg border-2 transition-all font-medium ${
                                            selectedSize === size
                                                ? 'border-primary bg-primary/10 text-primary dark:text-secondary'
                                                : 'border-gray-300 hover:border-gray-400'
                                        }`}
                                    >
                                        {size}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Caja de compra */}
                <div className="space-y-5 lg:col-start-2 lg:border-t lg:border-white/15 lg:pt-6 xl:col-start-3 xl:row-start-1 xl:self-start xl:rounded-2xl xl:border xl:border-white/15 xl:p-5">
                    {/* Stock Info */}
                    <div className="flex items-center gap-2">
                        {!sePuedeComprar ? (
                            <span className="text-red-500 font-medium">Sin stock</span>
                        ) : stockVisible < 10 ? (
                            // Mismo umbral que el listado: con pocas unidades se avisa, como en MercadoLibre.
                            <span className="font-medium text-amber-500">
                                {stockVisible === 1 ? 'Última unidad' : `Últimas ${stockVisible} unidades`}
                            </span>
                        ) : (
                            <>
                                <Check className="w-5 h-5 text-green-500" />
                                <span className="text-green-600 font-medium">{stockVisible} unidades disponibles</span>
                            </>
                        )}
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex w-fit items-center border rounded-lg">
                        <button
                            onClick={decrementQuantity}
                            aria-label="Reducir cantidad"
                            disabled={quantity <= 1}
                            className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
                        >
                            <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-6 py-3 font-medium min-w-[60px] text-center">
                            {quantity}
                        </span>
                        <button
                            onClick={incrementQuantity}
                            aria-label="Aumentar cantidad"
                            disabled={!sePuedeSumar(quantity, selectedVariant, totalStock)}
                            className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors disabled:opacity-50"
                        >
                            <Plus className="w-4 h-4" />
                        </button>
                    </div>

                    {/* Agotado: aviso de reposición por mail, sin salir de la ficha. */}
                    {!sePuedeComprar && storeSlugProp && (
                        <StockAlertForm slug={storeSlugProp} productName={product.name} />
                    )}

                    {/* Comprar ahora. Debajo de lg queda fijo abajo junto al precio: la galería
                        ocupa la primera pantalla y la compra quedaba fuera de vista. */}
                    <div className="tc-buy-bar flex items-center gap-3 max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-40 max-lg:border-t max-lg:border-white/10 max-lg:bg-black max-lg:px-4 max-lg:pt-3 max-lg:pb-[calc(0.75rem+env(safe-area-inset-bottom))]">
                        <p className="text-xl font-bold tabular-nums lg:hidden">${formatPrice(discountedPrice)}</p>
                        {sePuedeComprar ? (
                            <button type="button" onClick={handleBuyNow} className="tc-btn tc-btn-primary h-12 flex-1">
                                Comprar ahora
                            </button>
                        ) : (
                            // Agotado: en vez de un botón apagado, una forma de enterarse cuando vuelva.
                            storeSlugProp ? (
                                // En escritorio el formulario ya está a la vista; en mobile la barra fija lleva a él.
                                <a href="#aviso-stock" className="tc-btn tc-btn-primary h-12 flex-1 lg:hidden">
                                    Avisame cuando vuelva
                                </a>
                            ) : (
                                <a href={avisoDeStock} target="_blank" rel="noopener noreferrer" className="tc-btn tc-btn-primary h-12 flex-1">
                                    Avisame cuando vuelva
                                </a>
                            )
                        )}
                    </div>
                    {sePuedeComprar && (
                        <button type="button" onClick={handleAddToCart} className="tc-btn tc-btn-ghost h-12 w-full">
                            <ShoppingCart className="w-5 h-5" />
                            Agregar al carrito
                        </button>
                    )}

                    {/* Quick Actions */}
                    <div className="flex gap-4">
                        <button
                            type="button"
                            onClick={handleShare}
                            className="inline-flex min-h-11 items-center gap-2 rounded-full px-4 text-sm font-medium text-slate-300 transition hover:bg-white/10"
                        >
                            <Share2 className="w-4 h-4" />
                            Compartir
                        </button>
                    </div>
                    <p role="status" aria-live="polite" className="text-sm text-emerald-700 dark:text-emerald-300">
                        {feedback}
                    </p>

                    <hr className="border-white/15" />

                    {/* Benefits */}
                    <div className="grid grid-cols-1 gap-3">
                        <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                            <Truck className="w-6 h-6 text-primary dark:text-secondary" />
                                <div>
                                    <p className="text-sm font-medium">{product.shipping_enabled === false ? "Retiro en el local" : "Envío a todo el país"}</p>
                                    <p className="text-xs text-muted-foreground">{product.shipping_enabled === false ? "Este producto no tiene envío" : STORE_SHIPPING_SUMMARY}</p>
                                </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                            <Shield className="w-6 h-6 text-primary dark:text-secondary" />
                            <div>
                                {warranty.value !== 'consultar antes de comprar' ? (
                                    <p className="text-sm font-medium">{warranty.label}: {warranty.value}</p>
                                ) : (
                                    <a href={BUSINESS_PROFILE.whatsapp} target="_blank" rel="noopener noreferrer" className="text-sm underline underline-offset-4">
                                        Garantía: consultanos antes de comprar
                                    </a>
                                )}
                            </div>
                        </div>
                        <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                            <RotateCcw className="w-6 h-6 text-primary dark:text-secondary" />
                            <div>
                                <p className="text-sm font-medium">Devoluciones</p>
                                <Link href="/devoluciones" className="text-xs text-muted-foreground underline">Ver condiciones</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {product.description && (
                <section aria-labelledby="product-description" className="mt-10 rounded-2xl border border-default-200 bg-white/80 p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900/60 sm:p-6">
                    <h2 id="product-description" className="text-xl font-bold">Descripción</h2>
                    <p className="mt-3 text-muted-foreground leading-relaxed whitespace-pre-line">
                        {product.description}
                    </p>
                </section>
            )}

            <section aria-labelledby="product-facts" className={`${product.description ? "mt-6" : "mt-10"} rounded-2xl border border-default-200 bg-white/80 p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900/60 sm:p-6`}>
                <h2 id="product-facts" className="text-xl font-bold">Ficha del producto</h2>
                <table className="mt-4 w-full text-left text-sm">
                    <caption className="sr-only">Datos publicados de {product.name}</caption>
                    <tbody>
                        {buildProductFacts(product).map(([label, value]) => (
                            <tr key={label} className="border-b border-gray-200 last:border-0 dark:border-gray-700">
                                <th scope="row" className="w-1/3 py-3 pr-4 align-top font-medium">{label}</th>
                                <td className="break-words py-3 text-muted-foreground">{value}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </section>

            <section className="mt-6 rounded-2xl border border-default-200 bg-white/80 p-5 shadow-sm dark:border-gray-800 dark:bg-gray-900/60 sm:p-6">
                <h2 className="text-xl font-bold">Antes de comprar</h2>
                <p className="mt-3 text-sm text-muted-foreground">
                    ¿Tenés dudas sobre compatibilidad? <a href={BUSINESS_PROFILE.whatsapp} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Consultanos por WhatsApp</a> con el modelo de tu equipo.
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                    {product.shipping_enabled === false ? "Solo retiro en el local" : `Retiro en el local o envío a domicilio. ${STORE_SHIPPING_MESSAGE}`}{" "}
                    <Link href="/envios" prefetch={false} className="underline underline-offset-4">Ver envíos y retiro</Link>
                </p>
            </section>

            {/* Product Details Section */}
            {product.variants.some(variant => variant.color || variant.size) && (
                <div className="mt-12">
                    <h2 className="text-2xl font-bold mb-6">Variantes disponibles</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {product.variants.map((variant) => (
                            <div key={variant.id} className="rounded-2xl bg-[#1d1d1f] p-4">
                                <div className="flex items-center gap-3">
                                    {variant.images[0] && (
                                        <span className="relative block h-[60px] w-[60px] flex-none overflow-hidden rounded-lg">
                                            <StoreImage
                                                src={variant.images[0].image_url}
                                                alt={`${product.name} - ${variant.color || ''} ${variant.size || ''}`}
                                                fill
                                                className="object-cover"
                                                sizes="60px"
                                            />
                                        </span>
                                    )}
                                    <div>
                                        <p className="font-medium">
                                            {variant.color && colorNames[variant.color]}
                                            {variant.color && variant.size && ' - '}
                                            {variant.size}
                                        </p>
                                        <p className="text-sm text-muted-foreground">
                                            SKU: {variant.sku}
                                        </p>
                                        <p className={`text-sm font-medium ${variant.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
                                            {variant.stock > 0 ? `${variant.stock} en stock` : 'Sin stock'}
                                        </p>
                                    </div>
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
