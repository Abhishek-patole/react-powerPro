/**
 * Bookings Schema
 *
 * Core entity for generator rental bookings.
 * Follows user.schema.ts patterns for consistency.
 *
 * Features:
 * - Customer reference with snapshot fields
 * - Rental period tracking
 * - Delivery/pickup management
 * - Payment summary (denormalized for dashboard)
 * - B2B support (GSTIN, PO numbers)
 * - Operator assignment
 * - Full audit trail
 */

import {
    pgTable,
    uuid,
    varchar,
    text,
    decimal,
    boolean,
    timestamp,
    integer,
    index,
} from 'drizzle-orm/pg-core';
import { users } from '../../user/shared/user.schema';
import { userAddresses } from '../../user/shared/addresses.schema';
import {
    bookingStatusEnum,
    paymentSummaryStatusEnum,
    bookingChannelEnum,
    deliveryTypeEnum,
} from './enums';

// ============================================
// BOOKINGS TABLE
// ============================================

export const bookings = pgTable(
    'bookings',
    {
        // ==========================================
        // Identity
        // ==========================================
        id: uuid('id').primaryKey().defaultRandom(),
        booking_number: varchar('booking_number', { length: 50 }).unique().notNull(), // RENT-2024-00001

        // ==========================================
        // Customer
        // ==========================================
        customer_id: uuid('customer_id').references(() => users.id, {
            onDelete: 'set null',
        }),
        // Snapshots for historical record (customer may update profile later)
        customer_name_snapshot: varchar('customer_name_snapshot', { length: 255 }),
        customer_email_snapshot: varchar('customer_email_snapshot', { length: 255 }),
        customer_phone_snapshot: varchar('customer_phone_snapshot', { length: 20 }),

        // ==========================================
        // Rental Period
        // ==========================================
        rental_start_date: timestamp('rental_start_date').notNull(),
        rental_end_date: timestamp('rental_end_date').notNull(),
        expected_duration_days: integer('expected_duration_days').notNull(),
        actual_return_date: timestamp('actual_return_date'),

        // ==========================================
        // Delivery
        // ==========================================
        delivery_type: deliveryTypeEnum('delivery_type').default('delivery').notNull(),
        delivery_address_id: uuid('delivery_address_id').references(
            () => userAddresses.id,
            { onDelete: 'set null' }
        ),
        // Snapshot of delivery address
        delivery_address_snapshot: text('delivery_address_snapshot'),
        delivery_date: timestamp('delivery_date'),
        delivery_time_slot: varchar('delivery_time_slot', { length: 50 }),
        delivery_instructions: text('delivery_instructions'),

        // ==========================================
        // Pickup (for returns)
        // ==========================================
        pickup_date: timestamp('pickup_date'),
        pickup_time_slot: varchar('pickup_time_slot', { length: 50 }),
        pickup_address_id: uuid('pickup_address_id').references(
            () => userAddresses.id,
            { onDelete: 'set null' }
        ),

        // ==========================================
        // Status
        // ==========================================
        booking_status: bookingStatusEnum('booking_status').default('pending').notNull(),
        channel: bookingChannelEnum('channel').default('web').notNull(),

        // ==========================================
        // Payment Summary (denormalized for dashboard)
        // Detailed transactions in payment feature
        // ==========================================
        payment_status: paymentSummaryStatusEnum('payment_status')
            .default('pending')
            .notNull(),
        currency: varchar('currency', { length: 3 }).default('INR').notNull(),
        subtotal: decimal('subtotal', { precision: 12, scale: 2 })
            .default('0.00')
            .notNull(),
        delivery_charges: decimal('delivery_charges', { precision: 10, scale: 2 })
            .default('0.00')
            .notNull(),
        security_deposit: decimal('security_deposit', { precision: 12, scale: 2 })
            .default('0.00')
            .notNull(),
        security_deposit_status: varchar('security_deposit_status', { length: 20 }).default(
            'pending'
        ),
        discount_code: varchar('discount_code', { length: 50 }),
        discount_amount: decimal('discount_amount', { precision: 10, scale: 2 })
            .default('0.00')
            .notNull(),
        tax_amount: decimal('tax_amount', { precision: 10, scale: 2 })
            .default('0.00')
            .notNull(),
        total_amount: decimal('total_amount', { precision: 12, scale: 2 })
            .default('0.00')
            .notNull(),
        paid_amount: decimal('paid_amount', { precision: 12, scale: 2 })
            .default('0.00')
            .notNull(),
        due_amount: decimal('due_amount', { precision: 12, scale: 2 })
            .default('0.00')
            .notNull(),
        refund_amount: decimal('refund_amount', { precision: 12, scale: 2 })
            .default('0.00')
            .notNull(),
        payment_method: varchar('payment_method', { length: 50 }),
        paid_at: timestamp('paid_at'),

        // ==========================================
        // B2B Fields
        // ==========================================
        customer_gstin: varchar('customer_gstin', { length: 20 }),
        company_name: varchar('company_name', { length: 255 }),
        purchase_order_number: varchar('purchase_order_number', { length: 100 }),

        // ==========================================
        // Assignment
        // ==========================================
        assigned_operator_id: uuid('assigned_operator_id').references(
            () => users.id,
            { onDelete: 'set null' }
        ),
        approved_by: uuid('approved_by').references(() => users.id, {
            onDelete: 'set null',
        }),
        approved_at: timestamp('approved_at'),

        // ==========================================
        // Notes
        // ==========================================
        customer_notes: text('customer_notes'),
        admin_notes: text('admin_notes'),

        // ==========================================
        // Flags
        // ==========================================
        requires_approval: boolean('requires_approval').default(true).notNull(),
        is_extended: boolean('is_extended').default(false).notNull(),
        extension_count: integer('extension_count').default(0).notNull(),

        // ==========================================
        // Audit Fields (following user.schema.ts pattern)
        // ==========================================
        created_by: uuid('created_by'),
        created_at: timestamp('created_at').defaultNow().notNull(),
        updated_by: uuid('updated_by'),
        updated_at: timestamp('updated_at').defaultNow().notNull(),
        is_deleted: boolean('is_deleted').default(false).notNull(),
        deleted_by: uuid('deleted_by'),
        deleted_at: timestamp('deleted_at'),
    },
    (table) => ({
        // Unique lookups
        bookingNumberIdx: index('bookings_number_idx').on(table.booking_number),

        // Customer bookings
        customerIdx: index('bookings_customer_idx').on(
            table.customer_id,
            table.is_deleted
        ),

        // Status filters
        statusIdx: index('bookings_status_idx').on(
            table.booking_status,
            table.is_deleted
        ),

        // Payment filters
        paymentStatusIdx: index('bookings_payment_status_idx').on(
            table.payment_status
        ),

        // Date range queries
        dateRangeIdx: index('bookings_date_range_idx').on(
            table.rental_start_date,
            table.rental_end_date
        ),

        // Operator dashboard
        operatorIdx: index('bookings_operator_idx').on(table.assigned_operator_id),

        // Sorting
        createdAtIdx: index('bookings_created_at_idx').on(table.created_at),
    })
);

// Export types for TypeScript
export type Booking = typeof bookings.$inferSelect;
export type NewBooking = typeof bookings.$inferInsert;
