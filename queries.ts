/**
 * Booking Queries
 *
 * Database query helpers for the booking feature.
 * Follows user/shared/queries.ts patterns.
 */

import { eq, and, desc, asc, gte, lte, ilike, or, sql } from 'drizzle-orm';
import { db } from '../../../database';
import { bookings } from './bookings.schema';
import { bookingItems } from './booking-items.schema';
import { bookingExtensions } from './booking-extensions.schema';
import { bookingStatusHistory } from './booking-status-history.schema';
import type { BookingFilters, BookingSortOptions } from './interface';

// ============================================
// BOOKING QUERIES
// ============================================

/**
 * Find booking by ID
 */
export const findBookingById = async (id: string) => {
    const result = await db
        .select()
        .from(bookings)
        .where(and(eq(bookings.id, id), eq(bookings.is_deleted, false)))
        .limit(1);

    return result[0] || null;
};

/**
 * Find booking by booking number
 */
export const findBookingByNumber = async (bookingNumber: string) => {
    const result = await db
        .select()
        .from(bookings)
        .where(
            and(
                eq(bookings.booking_number, bookingNumber),
                eq(bookings.is_deleted, false)
            )
        )
        .limit(1);

    return result[0] || null;
};

/**
 * Find all bookings with filters and pagination
 */
export const findAllBookings = async (
    filters: BookingFilters = {},
    sort: BookingSortOptions = { field: 'created_at', direction: 'desc' },
    page = 1,
    limit = 20
) => {
    const offset = (page - 1) * limit;
    const conditions = [eq(bookings.is_deleted, false)];

    // Apply filters
    if (filters.customer_id) {
        conditions.push(eq(bookings.customer_id, filters.customer_id));
    }
    if (filters.status) {
        conditions.push(eq(bookings.booking_status, filters.status));
    }
    if (filters.payment_status) {
        conditions.push(eq(bookings.payment_status, filters.payment_status));
    }
    if (filters.assigned_operator_id) {
        conditions.push(
            eq(bookings.assigned_operator_id, filters.assigned_operator_id)
        );
    }
    if (filters.channel) {
        conditions.push(eq(bookings.channel, filters.channel));
    }
    if (filters.start_date) {
        conditions.push(gte(bookings.rental_start_date, filters.start_date));
    }
    if (filters.end_date) {
        conditions.push(lte(bookings.rental_end_date, filters.end_date));
    }
    if (filters.search) {
        conditions.push(
            or(
                ilike(bookings.booking_number, `%${filters.search}%`),
                ilike(bookings.customer_name_snapshot, `%${filters.search}%`)
            )!
        );
    }

    // Get total count
    const countResult = await db
        .select({ count: sql<number>`count(*)::int` })
        .from(bookings)
        .where(and(...conditions));

    const total = countResult[0]?.count || 0;

    // Get paginated data
    const sortOrder = sort.direction === 'asc' ? asc : desc;
    const sortColumn =
        sort.field === 'rental_start_date'
            ? bookings.rental_start_date
            : sort.field === 'total_amount'
                ? bookings.total_amount
                : sort.field === 'booking_number'
                    ? bookings.booking_number
                    : bookings.created_at;

    const data = await db
        .select()
        .from(bookings)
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

/**
 * Find customer's bookings
 */
export const findCustomerBookings = async (customerId: string) => {
    return db
        .select()
        .from(bookings)
        .where(
            and(eq(bookings.customer_id, customerId), eq(bookings.is_deleted, false))
        )
        .orderBy(desc(bookings.created_at));
};

// ============================================
// BOOKING ITEMS QUERIES
// ============================================

/**
 * Find items for a booking
 */
export const findBookingItems = async (bookingId: string) => {
    return db
        .select()
        .from(bookingItems)
        .where(eq(bookingItems.booking_id, bookingId))
        .orderBy(asc(bookingItems.created_at));
};

// ============================================
// BOOKING EXTENSIONS QUERIES
// ============================================

/**
 * Find extensions for a booking
 */
export const findBookingExtensions = async (bookingId: string) => {
    return db
        .select()
        .from(bookingExtensions)
        .where(eq(bookingExtensions.booking_id, bookingId))
        .orderBy(desc(bookingExtensions.created_at));
};

// ============================================
// STATUS HISTORY QUERIES
// ============================================

/**
 * Find status history for a booking
 */
export const findBookingStatusHistory = async (bookingId: string) => {
    return db
        .select()
        .from(bookingStatusHistory)
        .where(eq(bookingStatusHistory.booking_id, bookingId))
        .orderBy(desc(bookingStatusHistory.created_at));
};

// ============================================
// DASHBOARD QUERIES
// ============================================

/**
 * Get booking statistics for dashboard
 */
export const getBookingStats = async () => {
    const stats = await db
        .select({
            status: bookings.booking_status,
            count: sql<number>`count(*)::int`,
        })
        .from(bookings)
        .where(eq(bookings.is_deleted, false))
        .groupBy(bookings.booking_status);

    return stats;
};
