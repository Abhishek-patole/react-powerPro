/**
 * Booking Feature Enums
 *
 * Centralized enum definitions for the booking (generator rental) feature.
 * Following user/shared patterns.
 */

import { pgEnum } from 'drizzle-orm/pg-core';

// ============================================
// BOOKING STATUS
// ============================================

/**
 * Booking lifecycle status
 * - draft: Incomplete booking
 * - pending: Awaiting approval/payment
 * - confirmed: Approved, awaiting delivery
 * - preparing: Generator being prepared
 * - in_transit: Being delivered
 * - active: Currently on rent
 * - returning: Pickup scheduled
 * - completed: Returned and closed
 * - cancelled: Cancelled by customer/admin
 * - expired: Quote expired without payment
 */
export const bookingStatusEnum = pgEnum('booking_status', [
    'draft',
    'pending',
    'confirmed',
    'preparing',
    'in_transit',
    'active',
    'returning',
    'completed',
    'cancelled',
    'expired',
]);

// ============================================
// PAYMENT SUMMARY STATUS
// ============================================

/**
 * Payment summary status (denormalized for quick lookup)
 * Detailed transactions stored in payment feature
 */
export const paymentSummaryStatusEnum = pgEnum('payment_summary_status', [
    'pending',
    'partial',
    'paid',
    'refund_pending',
    'refunded',
]);

// ============================================
// BOOKING CHANNEL
// ============================================

/**
 * Booking source channel
 */
export const bookingChannelEnum = pgEnum('booking_channel', [
    'web',
    'mobile_app',
    'phone',
    'walk_in',
    'whatsapp',
    'bulk_booking',
]);

// ============================================
// DELIVERY TYPE
// ============================================

/**
 * How generator is delivered to customer
 */
export const deliveryTypeEnum = pgEnum('delivery_type', [
    'delivery',
    'self_pickup',
]);

// ============================================
// BOOKING ITEM STATUS
// ============================================

/**
 * Individual item status within a booking
 */
export const bookingItemStatusEnum = pgEnum('booking_item_status', [
    'pending',
    'assigned',
    'prepared',
    'delivered',
    'in_use',
    'pickup_scheduled',
    'returned',
    'damaged',
]);

// ============================================
// EXTENSION STATUS
// ============================================

/**
 * Rental extension request status
 */
export const extensionStatusEnum = pgEnum('extension_status', [
    'requested',
    'approved',
    'rejected',
    'paid',
    'active',
]);
