/**
 * Product Response Sanitization
 *
 * Removes sensitive fields from product responses.
 */

import type { Product } from './product.schema';

/**
 * Fields to exclude from public responses
 */
const SENSITIVE_FIELDS: (keyof Product)[] = [
    'created_by',
    'updated_by',
    'deleted_by',
    'deleted_at',
    'is_deleted',
];

/**
 * Sanitize a single product
 */
export const sanitizeProduct = <T extends Partial<Product>>(
    product: T
): Omit<T, (typeof SENSITIVE_FIELDS)[number]> => {
    const sanitized = { ...product };

    for (const field of SENSITIVE_FIELDS) {
        delete (sanitized as Record<string, unknown>)[field];
    }

    return sanitized;
};

/**
 * Sanitize an array of products
 */
export const sanitizeProducts = <T extends Partial<Product>>(
    products: T[]
): Omit<T, (typeof SENSITIVE_FIELDS)[number]>[] => {
    return products.map(sanitizeProduct);
};
