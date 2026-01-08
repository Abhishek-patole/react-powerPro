/**
 * Product Categories Schema
 * 
 * Hierarchical category structure for generators.
 * Supports parent-child relationships for category nesting.
 * 
 * Example hierarchy:
 * - Residential (parent_id: null)
 *   - Home Backup
 *   - Small Office
 * - Commercial (parent_id: null)
 *   - Events
 *   - Hospitality
 * - Industrial (parent_id: null)
 *   - Manufacturing
 *   - Construction
 */

import {
    pgTable,
    uuid,
    varchar,
    text,
    boolean,
    timestamp,
    integer,
    index,
} from 'drizzle-orm/pg-core';

// ============================================
// PRODUCT CATEGORIES TABLE
// ============================================

export const productCategories = pgTable(
    'product_categories',
    {
        // Identity
        id: uuid('id').primaryKey().defaultRandom(),
        name: varchar('name', { length: 255 }).notNull(),
        slug: varchar('slug', { length: 255 }).unique().notNull(),
        description: text('description'),

        // Hierarchy (self-referencing)
        parent_id: uuid('parent_id'),

        // Display
        image_url: text('image_url'),
        icon_name: varchar('icon_name', { length: 50 }),
        display_order: integer('display_order').default(0).notNull(),

        // Status
        is_active: boolean('is_active').default(true).notNull(),

        // Audit fields
        created_at: timestamp('created_at').defaultNow().notNull(),
        updated_at: timestamp('updated_at').defaultNow().notNull(),
        is_deleted: boolean('is_deleted').default(false).notNull(),
    },
    (table) => ({
        slugIdx: index('product_categories_slug_idx').on(table.slug),
        parentIdx: index('product_categories_parent_idx').on(
            table.parent_id,
            table.is_deleted
        ),
        activeOrderIdx: index('product_categories_active_order_idx').on(
            table.is_active,
            table.display_order
        ),
    })
);

// Export types for TypeScript
export type ProductCategory = typeof productCategories.$inferSelect;
export type NewProductCategory = typeof productCategories.$inferInsert;
