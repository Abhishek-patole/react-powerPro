/**
 * Product Availability Schema
 *
 * Calendar blocks for product availability tracking.
 * Used to prevent double-booking and manage maintenance windows.
 *
 * Features:
 * - Block types: booked, blocked, maintenance
 * - Date range tracking
 * - Booking reference (when booked)
 * - Block reason (when manually blocked)
 */

import {
    pgTable,
    uuid,
    varchar,
    timestamp,
    index,
} from 'drizzle-orm/pg-core';
import { products } from './product.schema';
import { users } from '../../user/shared/user.schema';
import { availabilityBlockTypeEnum } from './enums';

// ============================================
// PRODUCT AVAILABILITY TABLE
// ============================================

export const productAvailability = pgTable(
    'product_availability',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        product_id: uuid('product_id')
            .references(() => products.id, { onDelete: 'cascade' })
            .notNull(),

        // Block details
        block_type: availabilityBlockTypeEnum('block_type').notNull(),
        start_date: timestamp('start_date').notNull(),
        end_date: timestamp('end_date').notNull(),

        // Reference (will be FK when booking feature exists)
        booking_id: uuid('booking_id'),

        // Manual block reason
        block_reason: varchar('block_reason', { length: 255 }),

        // Audit
        created_by: uuid('created_by').references(() => users.id, {
            onDelete: 'set null',
        }),
        created_at: timestamp('created_at').defaultNow().notNull(),
    },
    (table) => ({
        productDateIdx: index('product_avail_product_date_idx').on(
            table.product_id,
            table.start_date,
            table.end_date
        ),
        blockTypeIdx: index('product_avail_block_type_idx').on(table.block_type),
    })
);

// Export types for TypeScript
export type ProductAvailability = typeof productAvailability.$inferSelect;
export type NewProductAvailability = typeof productAvailability.$inferInsert;
