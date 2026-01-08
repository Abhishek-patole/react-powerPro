/**
 * Booking Items Schema
 *
 * Tracks individual generators within a booking.
 * Supports multiple generators per booking.
 *
 * Features:
 * - Product snapshot (name, asset code at booking time)
 * - Pricing snapshot (rate, quantity, totals)
 * - Delivery/return tracking
 * - Condition notes for damage assessment
 */

import {
    pgTable,
    uuid,
    varchar,
    text,
    decimal,
    integer,
    timestamp,
    index,
} from 'drizzle-orm/pg-core';
import { bookings } from './bookings.schema';
import { products } from '../../product/shared/product.schema';
import { bookingItemStatusEnum } from './enums';

// ============================================
// BOOKING ITEMS TABLE
// ============================================

export const bookingItems = pgTable(
    'booking_items',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        booking_id: uuid('booking_id')
            .references(() => bookings.id, { onDelete: 'cascade' })
            .notNull(),
        product_id: uuid('product_id').references(() => products.id, {
            onDelete: 'set null',
        }),

        // ==========================================
        // Product Snapshot (at time of booking)
        // ==========================================
        product_name_snapshot: varchar('product_name_snapshot', { length: 255 }).notNull(),
        product_asset_code_snapshot: varchar('product_asset_code_snapshot', {
            length: 50,
        }).notNull(),
        product_kva_snapshot: decimal('product_kva_snapshot', {
            precision: 10,
            scale: 2,
        }),

        // ==========================================
        // Pricing Snapshot
        // ==========================================
        rate_type: varchar('rate_type', { length: 20 }).notNull(), // hourly, daily, weekly, monthly
        unit_rate: decimal('unit_rate', { precision: 10, scale: 2 }).notNull(),
        quantity_units: integer('quantity_units').notNull(), // Number of days/hours/weeks
        line_total: decimal('line_total', { precision: 12, scale: 2 }).notNull(),
        security_deposit: decimal('security_deposit', { precision: 10, scale: 2 })
            .default('0.00')
            .notNull(),

        // ==========================================
        // Status & Tracking
        // ==========================================
        item_status: bookingItemStatusEnum('item_status').default('pending').notNull(),
        delivered_at: timestamp('delivered_at'),
        returned_at: timestamp('returned_at'),

        // ==========================================
        // Condition Notes
        // ==========================================
        condition_on_delivery: text('condition_on_delivery'),
        condition_on_return: text('condition_on_return'),
        damage_charges: decimal('damage_charges', { precision: 10, scale: 2 })
            .default('0.00')
            .notNull(),
        damage_notes: text('damage_notes'),

        // ==========================================
        // Audit
        // ==========================================
        created_at: timestamp('created_at').defaultNow().notNull(),
        updated_at: timestamp('updated_at').defaultNow().notNull(),
    },
    (table) => ({
        bookingIdx: index('booking_items_booking_idx').on(table.booking_id),
        productIdx: index('booking_items_product_idx').on(table.product_id),
        statusIdx: index('booking_items_status_idx').on(table.item_status),
    })
);

// Export types for TypeScript
export type BookingItem = typeof bookingItems.$inferSelect;
export type NewBookingItem = typeof bookingItems.$inferInsert;
