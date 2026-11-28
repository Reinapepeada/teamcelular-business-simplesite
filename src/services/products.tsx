import type { Product, ProductVariant } from '@/app/tienda/product';

export const apiUrl = process.env.NEXT_PUBLIC_API_URL 

// Custom error class for API errors
class ApiError extends Error {
    constructor(public status: number, message: string) {
        super(message);
        this.name = 'ApiError';
    }
}

// Helper function for API requests (public endpoints - GET)
async function apiRequest<T>(
    endpoint: string, 
    options: RequestInit = {}
): Promise<T> {
    const url = `${apiUrl}${endpoint}`;
    
    const defaultOptions: RequestInit = {
        headers: {
            'Content-Type': 'application/json',
        },
        cache: 'no-store',
    };

    const response = await fetch(url, { ...defaultOptions, ...options });
    
    if (!response.ok) {
        const errorData = await response.json().catch(() => ({ detail: 'Unknown error' }));
        throw new ApiError(response.status, errorData.detail || `HTTP error! status: ${response.status}`);
    }

    return response.json();
}

/**
 * Get all products (non-paginated)
 * GET /products/all
 */
export async function getAllProducts(): Promise<Product[]> {
    try {
        const data = await apiRequest<Product[]>('/products/all', {
            method: 'GET',
        });
        return data;
    } catch (error) {
        console.error('Error fetching all products:', error);
        throw error;
    }
}

/**
 * Calculate total stock from all variants
 */
export function calculateTotalStock(variants: ProductVariant[]): number {
    return variants.reduce((total, variant) => total + (variant.stock || 0), 0);
}

/**
 * Get primary image from product variants
 */
export function getPrimaryImage(product: Product): string {
    const firstVariantWithImage = product.variants?.find(
        v => v.images && v.images.length > 0
    );
    return firstVariantWithImage?.images[0]?.image_url || '/placeholder.jpg';
}

/**
 * Get all images from product variants
 */
export function getAllProductImages(product: Product): string[] {
    const images: string[] = [];
    product.variants?.forEach(variant => {
        variant.images?.forEach(img => {
            if (img.image_url && !images.includes(img.image_url)) {
                images.push(img.image_url);
            }
        });
    });
    return images.length > 0 ? images : ['/placeholder.jpg'];
}

/**
 * Format price for display
 */
export function formatPrice(price: number): string {
    return price.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

/**
 * Get available colors from variants
 */
export function getAvailableColors(variants: ProductVariant[]): string[] {
    const colors = new Set<string>();
    variants.forEach(v => {
        if (v.color) colors.add(v.color);
    });
    return Array.from(colors);
}

/**
 * Get available sizes from variants
 */
export function getAvailableSizes(variants: ProductVariant[]): string[] {
    const sizes = new Set<string>();
    variants.forEach(v => {
        if (v.size) sizes.add(v.size);
    });
    return Array.from(sizes);
}
