/**
 * Product Images Schema
 *
 * Normalized image storage for products.
 * Supports multiple images per product with ordering.
 *
 * Features:
 * - Multiple images per product
 * - Position-based ordering
 * - Primary image flag
 * - Alt text for accessibility
 */

import {
    pgTable,
    uuid,
    text,
    varchar,
    integer,
    boolean,
    timestamp,
    index,
} from 'drizzle-orm/pg-core';
import { products } from './product.schema';

// ============================================
// PRODUCT IMAGES TABLE
// ============================================

export const productImages = pgTable(
    'product_images',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        product_id: uuid('product_id')
            .references(() => products.id, { onDelete: 'cascade' })
            .notNull(),

        // Image data
        image_url: text('image_url').notNull(),
        alt_text: varchar('alt_text', { length: 255 }),

        // Ordering
        position: integer('position').default(0).notNull(),
        is_primary: boolean('is_primary').default(false).notNull(),

        // Audit
        created_at: timestamp('created_at').defaultNow().notNull(),
    },
    (table) => ({
        productIdx: index('product_images_product_idx').on(table.product_id),
        productPositionIdx: index('product_images_position_idx').on(
            table.product_id,
            table.position
        ),
    })
);

// Export types for TypeScript
export type ProductImage = typeof productImages.$inferSelect;
export type NewProductImage = typeof productImages.$inferInsert;
