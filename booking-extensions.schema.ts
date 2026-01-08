/**
 * Booking Extensions Schema
 *
 * Tracks rental period extensions for bookings.
 * Supports approval workflow and additional payments.
 */

import {
    pgTable,
    uuid,
    text,
    decimal,
    integer,
    timestamp,
    index,
} from 'drizzle-orm/pg-core';
import { bookings } from './bookings.schema';
import { users } from '../../user/shared/user.schema';
import { extensionStatusEnum } from './enums';

// ============================================
// BOOKING EXTENSIONS TABLE
// ============================================

export const bookingExtensions = pgTable(
    'booking_extensions',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        booking_id: uuid('booking_id')
            .references(() => bookings.id, { onDelete: 'cascade' })
            .notNull(),

        // ==========================================
        // Extension Details
        // ==========================================
        original_end_date: timestamp('original_end_date').notNull(),
        new_end_date: timestamp('new_end_date').notNull(),
        extension_days: integer('extension_days').notNull(),

        // ==========================================
        // Pricing
        // ==========================================
        additional_amount: decimal('additional_amount', {
            precision: 10,
            scale: 2,
        }).notNull(),
        additional_tax: decimal('additional_tax', { precision: 10, scale: 2 })
            .default('0.00')
            .notNull(),
        total_extension_amount: decimal('total_extension_amount', {
            precision: 10,
            scale: 2,
        }).notNull(),

        // ==========================================
        // Status
        // ==========================================
        extension_status: extensionStatusEnum('extension_status')
            .default('requested')
            .notNull(),
        reason: text('reason'),

        // ==========================================
        // Approval
        // ==========================================
        approved_by: uuid('approved_by').references(() => users.id, {
            onDelete: 'set null',
        }),
        approved_at: timestamp('approved_at'),
        rejection_reason: text('rejection_reason'),

        // ==========================================
        // Audit
        // ==========================================
        created_by: uuid('created_by').references(() => users.id, {
            onDelete: 'set null',
        }),
        created_at: timestamp('created_at').defaultNow().notNull(),
        updated_at: timestamp('updated_at').defaultNow().notNull(),
    },
    (table) => ({
        bookingIdx: index('booking_extensions_booking_idx').on(table.booking_id),
        statusIdx: index('booking_extensions_status_idx').on(table.extension_status),
        createdAtIdx: index('booking_extensions_created_at_idx').on(table.created_at),
    })
);

// Export types for TypeScript
export type BookingExtension = typeof bookingExtensions.$inferSelect;
export type NewBookingExtension = typeof bookingExtensions.$inferInsert;
