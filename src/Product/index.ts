/**
 * Product Feature - Shared Exports
 *
 * Barrel file for all product shared modules.
 */

// Enums
export * from './enums';

// Schemas
export * from './product.schema';
export * from './product-categories.schema';
export * from './product-images.schema';
export * from './product-specifications.schema';
export * from './product-pricing.schema';
export * from './product-availability.schema';

// Types
export * from './interface';

// Queries
export * from './queries';

// Utilities
export * from './sanitizeProduct';

// ============================================
// BACKWARD COMPATIBILITY EXPORTS
// These are empty placeholders to prevent import errors
// from other features that still reference old schema names
// ============================================

// productVariants - now using productSpecifications
export const productVariants = null;

// productFaqs - now global FAQs, not per-product
export const productFaqs = null;

