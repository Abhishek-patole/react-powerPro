/**
 * Booking Status History Schema
 *
 * Audit log for all booking status changes.
 * Tracks who changed what and when for compliance.
 */

import {
    pgTable,
    uuid,
    text,
    timestamp,
    jsonb,
    index,
} from 'drizzle-orm/pg-core';
import { bookings } from './bookings.schema';
import { users } from '../../user/shared/user.schema';
import { bookingStatusEnum } from './enums';

// ============================================
// BOOKING STATUS HISTORY TABLE
// ============================================

export const bookingStatusHistory = pgTable(
    'booking_status_history',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        booking_id: uuid('booking_id')
            .references(() => bookings.id, { onDelete: 'cascade' })
            .notNull(),

        // ==========================================
        // Status Change
        // ==========================================
        previous_status: bookingStatusEnum('previous_status'),
        new_status: bookingStatusEnum('new_status').notNull(),

        // ==========================================
        // Change Details
        // ==========================================
        changed_by: uuid('changed_by').references(() => users.id, {
            onDelete: 'set null',
        }),
        change_reason: text('change_reason'),
        metadata: jsonb('metadata').default({}),

        // ==========================================
        // Timestamp
        // ==========================================
        created_at: timestamp('created_at').defaultNow().notNull(),
    },
    (table) => ({
        bookingIdx: index('booking_status_history_booking_idx').on(table.booking_id),
        statusIdx: index('booking_status_history_status_idx').on(table.new_status),
        createdAtIdx: index('booking_status_history_created_at_idx').on(
            table.created_at
        ),
    })
);

// Export types for TypeScript
export type BookingStatusHistory = typeof bookingStatusHistory.$inferSelect;
export type NewBookingStatusHistory = typeof bookingStatusHistory.$inferInsert;
