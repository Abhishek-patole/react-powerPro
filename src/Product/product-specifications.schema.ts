/**
 * Product Specifications Schema
 *
 * Key-value based technical specifications.
 * Flexible schema allows different specs for different products.
 *
 * Example data:
 * | product_id | group_name | spec_key       | spec_value |
 * |------------|------------|----------------|------------|
 * | uuid-1     | Engine     | engine_make    | Kirloskar  |
 * | uuid-1     | Engine     | engine_type    | 4-Stroke   |
 * | uuid-1     | Alternator | alternator_make| Stamford   |
 */

import {
    pgTable,
    uuid,
    varchar,
    integer,
    timestamp,
    index,
} from 'drizzle-orm/pg-core';
import { products } from './product.schema';

// ============================================
// PRODUCT SPECIFICATIONS TABLE
// ============================================

export const productSpecifications = pgTable(
    'product_specifications',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        product_id: uuid('product_id')
            .references(() => products.id, { onDelete: 'cascade' })
            .notNull(),

        // Specification data
        group_name: varchar('group_name', { length: 100 }).notNull(), // "Engine", "Alternator"
        spec_key: varchar('spec_key', { length: 100 }).notNull(), // "engine_make"
        spec_value: varchar('spec_value', { length: 255 }).notNull(), // "Kirloskar"
        display_order: integer('display_order').default(0).notNull(),

        // Audit
        created_at: timestamp('created_at').defaultNow().notNull(),
        updated_at: timestamp('updated_at').defaultNow().notNull(),
    },
    (table) => ({
        productIdx: index('product_specs_product_idx').on(table.product_id),
        groupIdx: index('product_specs_group_idx').on(
            table.product_id,
            table.group_name
        ),
    })
);

// Export types for TypeScript
export type ProductSpecification = typeof productSpecifications.$inferSelect;
export type NewProductSpecification = typeof productSpecifications.$inferInsert;
