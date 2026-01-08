/**
 * Booking Feature Interfaces
 *
 * TypeScript interface definitions for the booking feature.
 */

import type { Booking, NewBooking } from './bookings.schema';
import type { BookingItem, NewBookingItem } from './booking-items.schema';
import type { BookingExtension, NewBookingExtension } from './booking-extensions.schema';
import type { BookingStatusHistory, NewBookingStatusHistory } from './booking-status-history.schema';

// ============================================
// RE-EXPORT SCHEMA TYPES
// ============================================

export type {
    Booking,
    NewBooking,
    BookingItem,
    NewBookingItem,
    BookingExtension,
    NewBookingExtension,
    BookingStatusHistory,
    NewBookingStatusHistory,
};

// ============================================
// ENUM TYPES
// ============================================

export type BookingStatus =
    | 'draft'
    | 'pending'
    | 'confirmed'
    | 'preparing'
    | 'in_transit'
    | 'active'
    | 'returning'
    | 'completed'
    | 'cancelled'
    | 'expired';

export type PaymentSummaryStatus =
    | 'pending'
    | 'partial'
    | 'paid'
    | 'refund_pending'
    | 'refunded';

export type BookingChannel =
    | 'web'
    | 'mobile_app'
    | 'phone'
    | 'walk_in'
    | 'whatsapp'
    | 'bulk_booking';

export type DeliveryType = 'delivery' | 'self_pickup';

export type BookingItemStatus =
    | 'pending'
    | 'assigned'
    | 'prepared'
    | 'delivered'
    | 'in_use'
    | 'pickup_scheduled'
    | 'returned'
    | 'damaged';

export type ExtensionStatus =
    | 'requested'
    | 'approved'
    | 'rejected'
    | 'paid'
    | 'active';

// ============================================
// API REQUEST TYPES
// ============================================

export interface CreateBookingRequest {
    customer_id: string;
    rental_start_date: Date;
    rental_end_date: Date;
    delivery_type: DeliveryType;
    delivery_address_id?: string;
    delivery_date?: Date;
    delivery_time_slot?: string;
    delivery_instructions?: string;
    channel?: BookingChannel;
    customer_gstin?: string;
    company_name?: string;
    purchase_order_number?: string;
    customer_notes?: string;
    items: CreateBookingItemRequest[];
}

export interface CreateBookingItemRequest {
    product_id: string;
    rate_type: 'hourly' | 'daily' | 'weekly' | 'monthly';
    quantity_units: number;
}

export interface UpdateBookingStatusRequest {
    booking_id: string;
    new_status: BookingStatus;
    reason?: string;
}

export interface ExtendBookingRequest {
    booking_id: string;
    new_end_date: Date;
    reason?: string;
}

// ============================================
// API RESPONSE TYPES
// ============================================

export interface BookingListResponse {
    data: Booking[];
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

export interface BookingDetailResponse {
    booking: Booking;
    items: BookingItem[];
    extensions: BookingExtension[];
    statusHistory: BookingStatusHistory[];
}

// ============================================
// QUERY FILTER TYPES
// ============================================

export interface BookingFilters {
    customer_id?: string;
    status?: BookingStatus;
    payment_status?: PaymentSummaryStatus;
    assigned_operator_id?: string;
    start_date?: Date;
    end_date?: Date;
    channel?: BookingChannel;
    search?: string;
}

export interface BookingSortOptions {
    field: 'created_at' | 'rental_start_date' | 'total_amount' | 'booking_number';
    direction: 'asc' | 'desc';
}
