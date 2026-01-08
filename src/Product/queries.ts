/**
 * Product Queries
 *
 * Database query helpers for the product feature.
 * Follows user/shared/queries.ts patterns.
 */

import { eq, and, isNull, sql, desc, asc, gte, lte, ilike, or } from 'drizzle-orm';
import { db } from '../../../database';
import { products } from './product.schema';
import { productCategories } from './product-categories.schema';
import { productImages } from './product-images.schema';
import { productSpecifications } from './product-specifications.schema';
import { productPricing } from './product-pricing.schema';
import { productAvailability } from './product-availability.schema';
import type { ProductFilters, ProductSortOptions } from './interface';

// ============================================
// PRODUCT QUERIES
// ============================================

/**
 * Find product by ID
 */
export const findProductById = async (id: string) => {
    const result = await db
        .select()
        .from(products)
        .where(and(eq(products.id, id), eq(products.is_deleted, false)))
        .limit(1);

    return result[0] || null;
};

/**
 * Find product by slug
 */
export const findProductBySlug = async (slug: string) => {
    const result = await db
        .select()
        .from(products)
        .where(and(eq(products.slug, slug), eq(products.is_deleted, false)))
        .limit(1);

    return result[0] || null;
};

/**
 * Find product by asset code
 */
export const findProductByAssetCode = async (assetCode: string) => {
    const result = await db
        .select()
        .from(products)
        .where(and(eq(products.asset_code, assetCode), eq(products.is_deleted, false)))
        .limit(1);

    return result[0] || null;
};

/**
 * Find all products with filters and pagination
 */
export const findAllProducts = async (
    filters: ProductFilters = {},
    sort: ProductSortOptions = { field: 'created_at', direction: 'desc' },
    page = 1,
    limit = 20
) => {
    const offset = (page - 1) * limit;
    const conditions = [eq(products.is_deleted, false)];

    // Apply filters
    if (filters.category_id) {
        conditions.push(eq(products.category_id, filters.category_id));
    }
    if (filters.product_type) {
        conditions.push(eq(products.product_type, filters.product_type));
    }
    if (filters.status) {
        conditions.push(eq(products.status, filters.status));
    }
    if (filters.fuel_type) {
        conditions.push(eq(products.fuel_type, filters.fuel_type));
    }
    if (filters.min_kva !== undefined) {
        conditions.push(gte(products.power_output_kva, String(filters.min_kva)));
    }
    if (filters.max_kva !== undefined) {
        conditions.push(lte(products.power_output_kva, String(filters.max_kva)));
    }
    if (filters.is_featured !== undefined) {
        conditions.push(eq(products.is_featured, filters.is_featured));
    }
    if (filters.is_active !== undefined) {
        conditions.push(eq(products.is_active, filters.is_active));
    }
    if (filters.search) {
        conditions.push(
            or(
                ilike(products.name, `%${filters.search}%`),
                ilike(products.asset_code, `%${filters.search}%`)
            )!
        );
    }

    // Get total count
    const countResult = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(products)
        .where(and(...conditions));

    const total = countResult[0]?.count || 0;

    // Get paginated data
    const sortOrder = sort.direction === 'asc' ? asc : desc;
    const sortColumn =
        sort.field === 'power_output_kva'
            ? products.power_output_kva
            : sort.field === 'name'
                ? products.name
                : products.created_at;

    const data = await db
        .select()
        .from(products)
        .where(and(...conditions))
        .orderBy(sortOrder(sortColumn))
        .limit(limit)
        .offset(offset);

    return {
        data,
        pagination: {
            total,
            page,
            limit,
            totalPages: Math.ceil(total / limit),
        },
    };
};

// ============================================
// CATEGORY QUERIES
// ============================================

/**
 * Find all active categories
 */
export const findAllCategories = async (parentId?: string | null) => {
    const conditions = [
        eq(productCategories.is_active, true),
        eq(productCategories.is_deleted, false),
    ];

    if (parentId === null) {
        conditions.push(isNull(productCategories.parent_id));
    } else if (parentId) {
        conditions.push(eq(productCategories.parent_id, parentId));
    }

    return db
        .select()
        .from(productCategories)
        .where(and(...conditions))
        .orderBy(asc(productCategories.display_order));
};

/**
 * Find category by ID
 */
export const findCategoryById = async (id: string) => {
    const result = await db
        .select()
        .from(productCategories)
        .where(and(eq(productCategories.id, id), eq(productCategories.is_deleted, false)))
        .limit(1);

    return result[0] || null;
};

// ============================================
// IMAGE QUERIES
// ============================================

/**
 * Find images for a product
 */
export const findProductImages = async (productId: string) => {
    return db
        .select()
        .from(productImages)
        .where(eq(productImages.product_id, productId))
        .orderBy(asc(productImages.position));
};

// ============================================
// SPECIFICATION QUERIES
// ============================================

/**
 * Find specifications for a product
 */
export const findProductSpecifications = async (productId: string) => {
    return db
        .select()
        .from(productSpecifications)
        .where(eq(productSpecifications.product_id, productId))
        .orderBy(asc(productSpecifications.group_name), asc(productSpecifications.display_order));
};

// ============================================
// PRICING QUERIES
// ============================================

/**
 * Find active pricing for a product
 */
export const findProductPricing = async (productId: string) => {
    const now = new Date();

    return db
        .select()
        .from(productPricing)
        .where(
            and(
                eq(productPricing.product_id, productId),
                eq(productPricing.is_active, true),
                lte(productPricing.effective_from, now),
                or(isNull(productPricing.effective_to), gte(productPricing.effective_to, now))
            )
        );
};

// ============================================
// AVAILABILITY QUERIES
// ============================================

/**
 * Check if product is available for date range
 */
export const checkProductAvailability = async (
    productId: string,
    startDate: Date,
    endDate: Date
) => {
    const conflicts = await db
        .select()
        .from(productAvailability)
        .where(
            and(
                eq(productAvailability.product_id, productId),
                // Overlapping date ranges
                lte(productAvailability.start_date, endDate),
                gte(productAvailability.end_date, startDate)
            )
        );

    return {
        is_available: conflicts.length === 0,
        conflicts,
    };
};

/**
 * Get availability blocks for a product
 */
export const findProductAvailabilityBlocks = async (
    productId: string,
    startDate?: Date,
    endDate?: Date
) => {
    const conditions = [eq(productAvailability.product_id, productId)];

    if (startDate) {
        conditions.push(gte(productAvailability.end_date, startDate));
    }
    if (endDate) {
        conditions.push(lte(productAvailability.start_date, endDate));
    }

    return db
        .select()
        .from(productAvailability)
        .where(and(...conditions))
        .orderBy(asc(productAvailability.start_date));
};
