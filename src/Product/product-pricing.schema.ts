/**
 * Product Pricing Schema
 *
 * Rate cards for generator rentals.
 * Supports multiple pricing tiers (hourly, daily, weekly, monthly).
 *
 * Features:
 * - Multiple rate types per product
 * - Security deposit tracking
 * - Effective date ranges for seasonal pricing
 * - Currency support (INR default)
 */

import {
    pgTable,
    uuid,
    varchar,
    decimal,
    integer,
    boolean,
    timestamp,
    index,
} from 'drizzle-orm/pg-core';
import { products } from './product.schema';
import { rateTypeEnum } from './enums';

// ============================================
// PRODUCT PRICING TABLE
// ============================================

export const productPricing = pgTable(
    'product_pricing',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        product_id: uuid('product_id')
            .references(() => products.id, { onDelete: 'cascade' })
            .notNull(),

        // Rate configuration
        rate_type: rateTypeEnum('rate_type').notNull(),
        rate_amount: decimal('rate_amount', { precision: 12, scale: 2 }).notNull(),
        currency: varchar('currency', { length: 3 }).default('INR').notNull(),

        // Deposit & minimums
        security_deposit: decimal('security_deposit', {
            precision: 12,
            scale: 2,
        })
            .default('0')
            .notNull(),
        minimum_rental_hours: integer('minimum_rental_hours'),

        // Effective dates (for seasonal pricing)
        effective_from: timestamp('effective_from').defaultNow().notNull(),
        effective_to: timestamp('effective_to'), // Null = no end date

        // Status
        is_active: boolean('is_active').default(true).notNull(),

        // Audit fields
        created_by: uuid('created_by'),
        created_at: timestamp('created_at').defaultNow().notNull(),
        updated_by: uuid('updated_by'),
        updated_at: timestamp('updated_at').defaultNow().notNull(),
    },
    (table) => ({
        productRateIdx: index('product_pricing_product_rate_idx').on(
            table.product_id,
            table.rate_type
        ),
        activeIdx: index('product_pricing_active_idx').on(
            table.product_id,
            table.is_active,
            table.effective_from
        ),
    })
);

// Export types for TypeScript
export type ProductPricing = typeof productPricing.$inferSelect;
export type NewProductPricing = typeof productPricing.$inferInsert;
