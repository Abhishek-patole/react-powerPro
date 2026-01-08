# 🔧 Backend Schema Changes Documentation

> **Purpose:** Comprehensive guide for backend developer to update database schemas  
> **Generated:** 2026-01-08  
> **Status:** Ready for implementation

---

## Table of Contents

1. [Overview](#overview)
2. [Booking Feature Schemas](#booking-feature-schemas)
   - [bookings.schema.ts](#1-bookingsschematts)
   - [booking-items.schema.ts](#2-booking-itemsschematts)
   - [booking-extensions.schema.ts](#3-booking-extensionsschematts)
   - [booking-status-history.schema.ts](#4-booking-status-historyschematts)
   - [booking-dates.schema.ts (NEW)](#5-booking-datesschematts-new-file)
   - [enums.ts (Booking)](#6-enumsts-booking-feature)
3. [Product Feature Schemas](#product-feature-schemas)
   - [product.schema.ts](#7-productschematts)
   - [product-pricing.schema.ts](#8-product-pricingschematts)
   - [product-categories.schema.ts](#9-product-categoriesschematts)
   - [product-specifications.schema.ts](#10-product-specificationsschematts)
   - [product-availability.schema.ts](#11-product-availabilityschematts)
   - [product-images.schema.ts](#12-product-imagesschematts)
   - [product-features.schema.ts (NEW)](#13-product-featuresschematts-new-file)
   - [enums.ts (Product)](#14-enumsts-product-feature)
4. [Database Migration Steps](#database-migration-steps)

---

## Overview

### Legend

| Symbol | Meaning |
|--------|---------|
| ✅ **KEEP** | Field is correct, no changes needed |
| ➕ **ADD** | New field to be added |
| ❌ **REMOVE** | Field should be removed |
| 🔄 **MODIFY** | Field needs to be changed |
| ⚠️ **FIX** | Relationship or constraint issue to fix |

### Priority Levels

| Priority | Description |
|----------|-------------|
| **P0 - Critical** | Must have for bulk booking to work |
| **P1 - High** | Important for full functionality |
| **P2 - Medium** | Nice to have, improves UX |
| **P3 - Low** | Future enhancement |

---

# Booking Feature Schemas

---

## 1. bookings.schema.ts

**File:** `src/features/booking/shared/bookings.schema.ts`  
**Table:** `bookings`  
**Priority:** P0 - Critical

### ✅ KEEP (Correct Fields - No Changes)

```typescript
// Identity - KEEP ALL
id: uuid('id').primaryKey().defaultRandom(),
booking_number: varchar('booking_number', { length: 50 }).unique().notNull(),

// Customer - KEEP ALL
customer_id: uuid('customer_id').references(() => users.id, { onDelete: 'set null' }),
customer_name_snapshot: varchar('customer_name_snapshot', { length: 255 }),
customer_email_snapshot: varchar('customer_email_snapshot', { length: 255 }),
customer_phone_snapshot: varchar('customer_phone_snapshot', { length: 20 }),

// Rental Period - KEEP ALL
rental_start_date: timestamp('rental_start_date').notNull(),
rental_end_date: timestamp('rental_end_date').notNull(),
expected_duration_days: integer('expected_duration_days').notNull(),
actual_return_date: timestamp('actual_return_date'),

// Delivery - KEEP ALL
delivery_type: deliveryTypeEnum('delivery_type').default('delivery').notNull(),
delivery_address_id: uuid('delivery_address_id').references(() => userAddresses.id, { onDelete: 'set null' }),
delivery_address_snapshot: text('delivery_address_snapshot'),
delivery_date: timestamp('delivery_date'),
delivery_time_slot: varchar('delivery_time_slot', { length: 50 }),
delivery_instructions: text('delivery_instructions'),

// Pickup - KEEP ALL
pickup_date: timestamp('pickup_date'),
pickup_time_slot: varchar('pickup_time_slot', { length: 50 }),
pickup_address_id: uuid('pickup_address_id').references(() => userAddresses.id, { onDelete: 'set null' }),

// Status - KEEP ALL
booking_status: bookingStatusEnum('booking_status').default('pending').notNull(),
channel: bookingChannelEnum('channel').default('web').notNull(),

// Payment Summary - KEEP ALL
payment_status: paymentSummaryStatusEnum('payment_status').default('pending').notNull(),
currency: varchar('currency', { length: 3 }).default('INR').notNull(),
subtotal: decimal('subtotal', { precision: 12, scale: 2 }).default('0.00').notNull(),
delivery_charges: decimal('delivery_charges', { precision: 10, scale: 2 }).default('0.00').notNull(),
security_deposit: decimal('security_deposit', { precision: 12, scale: 2 }).default('0.00').notNull(),
security_deposit_status: varchar('security_deposit_status', { length: 20 }).default('pending'),
discount_code: varchar('discount_code', { length: 50 }),
discount_amount: decimal('discount_amount', { precision: 10, scale: 2 }).default('0.00').notNull(),
tax_amount: decimal('tax_amount', { precision: 10, scale: 2 }).default('0.00').notNull(),
total_amount: decimal('total_amount', { precision: 12, scale: 2 }).default('0.00').notNull(),
paid_amount: decimal('paid_amount', { precision: 12, scale: 2 }).default('0.00').notNull(),
due_amount: decimal('due_amount', { precision: 12, scale: 2 }).default('0.00').notNull(),
refund_amount: decimal('refund_amount', { precision: 12, scale: 2 }).default('0.00').notNull(),
payment_method: varchar('payment_method', { length: 50 }),
paid_at: timestamp('paid_at'),

// B2B Fields - KEEP ALL
customer_gstin: varchar('customer_gstin', { length: 20 }),
company_name: varchar('company_name', { length: 255 }),
purchase_order_number: varchar('purchase_order_number', { length: 100 }),

// Assignment - KEEP ALL
assigned_operator_id: uuid('assigned_operator_id').references(() => users.id, { onDelete: 'set null' }),
approved_by: uuid('approved_by').references(() => users.id, { onDelete: 'set null' }),
approved_at: timestamp('approved_at'),

// Notes - KEEP ALL
customer_notes: text('customer_notes'),
admin_notes: text('admin_notes'),

// Flags - KEEP ALL
requires_approval: boolean('requires_approval').default(true).notNull(),
is_extended: boolean('is_extended').default(false).notNull(),
extension_count: integer('extension_count').default(0).notNull(),

// Audit Fields - KEEP ALL
created_by: uuid('created_by'),
created_at: timestamp('created_at').defaultNow().notNull(),
updated_by: uuid('updated_by'),
updated_at: timestamp('updated_at').defaultNow().notNull(),
is_deleted: boolean('is_deleted').default(false).notNull(),
deleted_by: uuid('deleted_by'),
deleted_at: timestamp('deleted_at'),
```

### ➕ ADD (New Fields)

```typescript
// ==========================================
// Bulk Booking Support (NEW)
// ==========================================

/**
 * @description Flag indicating if this is a bulk/multi-date booking
 * @priority P0
 * @reason Needed to distinguish bulk bookings from single-date bookings
 */
is_bulk_booking: boolean('is_bulk_booking').default(false).notNull(),

/**
 * @description Total number of booking dates for bulk bookings
 * @priority P1
 * @reason Quick access to date count without joining booking_dates
 */
total_booking_dates: integer('total_booking_dates').default(1),

/**
 * @description Total add-on charges (transport + fuel + standby)
 * @priority P1
 * @reason Denormalized for quick dashboard display
 */
addon_charges: decimal('addon_charges', { precision: 10, scale: 2 }).default('0.00').notNull(),
```

### ❌ REMOVE (Not Needed)

**No fields to remove** - All existing fields are useful.

### 🔄 MODIFY (Changes Needed)

**No modifications needed** - Field definitions are correct.

### Indexes - KEEP ALL

```typescript
// All existing indexes are correct, KEEP AS-IS
bookingNumberIdx: index('bookings_number_idx').on(table.booking_number),
customerIdx: index('bookings_customer_idx').on(table.customer_id, table.is_deleted),
statusIdx: index('bookings_status_idx').on(table.booking_status, table.is_deleted),
paymentStatusIdx: index('bookings_payment_status_idx').on(table.payment_status),
dateRangeIdx: index('bookings_date_range_idx').on(table.rental_start_date, table.rental_end_date),
operatorIdx: index('bookings_operator_idx').on(table.assigned_operator_id),
createdAtIdx: index('bookings_created_at_idx').on(table.created_at),
```

---

## 2. booking-items.schema.ts

**File:** `src/features/booking/shared/booking-items.schema.ts`  
**Table:** `booking_items`  
**Priority:** P0 - Critical

### ✅ KEEP (Correct Fields - No Changes)

```typescript
// Identity - KEEP
id: uuid('id').primaryKey().defaultRandom(),
booking_id: uuid('booking_id').references(() => bookings.id, { onDelete: 'cascade' }).notNull(),
product_id: uuid('product_id').references(() => products.id, { onDelete: 'set null' }),

// Product Snapshot - KEEP ALL
product_name_snapshot: varchar('product_name_snapshot', { length: 255 }).notNull(),
product_asset_code_snapshot: varchar('product_asset_code_snapshot', { length: 50 }).notNull(),
product_kva_snapshot: decimal('product_kva_snapshot', { precision: 10, scale: 2 }),

// Pricing Snapshot - KEEP ALL
rate_type: varchar('rate_type', { length: 20 }).notNull(),
unit_rate: decimal('unit_rate', { precision: 10, scale: 2 }).notNull(),
quantity_units: integer('quantity_units').notNull(),
line_total: decimal('line_total', { precision: 12, scale: 2 }).notNull(),
security_deposit: decimal('security_deposit', { precision: 10, scale: 2 }).default('0.00').notNull(),

// Status & Tracking - KEEP ALL
item_status: bookingItemStatusEnum('item_status').default('pending').notNull(),
delivered_at: timestamp('delivered_at'),
returned_at: timestamp('returned_at'),

// Condition Notes - KEEP ALL
condition_on_delivery: text('condition_on_delivery'),
condition_on_return: text('condition_on_return'),
damage_charges: decimal('damage_charges', { precision: 10, scale: 2 }).default('0.00').notNull(),
damage_notes: text('damage_notes'),

// Audit - KEEP ALL
created_at: timestamp('created_at').defaultNow().notNull(),
updated_at: timestamp('updated_at').defaultNow().notNull(),
```

### ➕ ADD (New Fields) - HIGH PRIORITY

```typescript
// ==========================================
// Booking Date Reference (NEW - P0)
// ==========================================

/**
 * @description Links item to specific booking date for bulk bookings
 * @priority P0
 * @reason Required for multi-date bulk booking support
 * @relationship FK to booking_dates.id
 */
booking_date_id: uuid('booking_date_id').references(() => bookingDates.id, { 
    onDelete: 'cascade' 
}),

// ==========================================
// Shift Management (NEW - P0)
// ==========================================

/**
 * @description Number of 6-hour shifts booked
 * @priority P0
 * @reason Core to shift-based pricing model
 * @validation Must be 1-4
 * @default 1
 */
number_of_shifts: integer('number_of_shifts').default(1).notNull(),

/**
 * @description Shift start time in HH:MM format
 * @priority P0
 * @reason Required for scheduling and operator assignment
 * @example "09:00"
 */
shift_start_time: varchar('shift_start_time', { length: 10 }),

/**
 * @description Shift end time in HH:MM format
 * @priority P0
 * @reason Auto-calculated: startTime + (shifts × 6 hours)
 * @example "15:00"
 */
shift_end_time: varchar('shift_end_time', { length: 10 }),

/**
 * @description Hours per shift (default 6, can be customized)
 * @priority P2
 * @reason Allows flexible shift durations for special cases
 * @default 6
 */
shift_duration_hours: integer('shift_duration_hours').default(6),

// ==========================================
// Per-Item Delivery Location (NEW - P0)
// ==========================================

/**
 * @description Delivery location for this specific generator
 * @priority P0
 * @reason Each generator in bulk booking can go to different location
 * @example "Site A - Industrial Area, Mumbai"
 */
delivery_location: text('delivery_location'),

/**
 * @description GPS latitude for delivery location
 * @priority P1
 * @reason Enables map display and driver navigation
 */
delivery_latitude: decimal('delivery_latitude', { precision: 10, scale: 7 }),

/**
 * @description GPS longitude for delivery location
 * @priority P1
 * @reason Enables map display and driver navigation
 */
delivery_longitude: decimal('delivery_longitude', { precision: 10, scale: 7 }),

// ==========================================
// Add-on Services (NEW - P0)
// ==========================================

/**
 * @description Whether standby generator is included
 * @priority P0
 * @reason Business feature: backup generator on site
 * @default false
 */
has_standby_generator: boolean('has_standby_generator').default(false),

/**
 * @description Size of standby generator (if different from main)
 * @priority P1
 * @reason Standby may be smaller capacity
 * @example "25kva"
 */
standby_generator_size: varchar('standby_generator_size', { length: 20 }),

/**
 * @description Standby generator product reference
 * @priority P2
 * @reason Links to actual standby unit for tracking
 */
standby_product_id: uuid('standby_product_id').references(() => products.id, { 
    onDelete: 'set null' 
}),

/**
 * @description Whether customer can request extra shifts on-site
 * @priority P2
 * @reason Business feature: quick extension availability
 * @default false
 */
extra_shift_ready: boolean('extra_shift_ready').default(false),

/**
 * @description Include transport (delivery + pickup)
 * @priority P0
 * @reason Transport is optional add-on service
 * @default false
 */
include_transport: boolean('include_transport').default(false),

/**
 * @description Include fuel service
 * @priority P0
 * @reason Fuel is optional add-on service
 * @default false
 */
include_fuel: boolean('include_fuel').default(false),

/**
 * @description Include on-site operator
 * @priority P1
 * @reason Some customers need trained operator
 * @default false
 */
include_operator: boolean('include_operator').default(false),

// ==========================================
// Add-on Pricing Snapshot (NEW - P0)
// ==========================================

/**
 * @description Transport cost for this item at time of booking
 * @priority P0
 * @reason Snapshot for invoice accuracy
 */
transport_cost: decimal('transport_cost', { precision: 10, scale: 2 }).default('0.00'),

/**
 * @description Fuel cost for this item at time of booking
 * @priority P0
 * @reason Snapshot for invoice accuracy
 */
fuel_cost: decimal('fuel_cost', { precision: 10, scale: 2 }).default('0.00'),

/**
 * @description Standby cost for this item at time of booking
 * @priority P0
 * @reason Snapshot for invoice accuracy
 */
standby_cost: decimal('standby_cost', { precision: 10, scale: 2 }).default('0.00'),

/**
 * @description Operator cost for this item at time of booking
 * @priority P1
 * @reason Snapshot for invoice accuracy
 */
operator_cost: decimal('operator_cost', { precision: 10, scale: 2 }).default('0.00'),

// ==========================================
// Item Notes (NEW - P2)
// ==========================================

/**
 * @description Customer notes for this specific generator
 * @priority P2
 * @reason Special instructions per generator
 */
item_notes: text('item_notes'),
```

### ❌ REMOVE (Not Needed)

**No fields to remove** - All existing fields are useful.

### ➕ ADD (New Indexes)

```typescript
// Add these new indexes:
bookingDateIdx: index('booking_items_date_idx').on(table.booking_date_id),
shiftTimeIdx: index('booking_items_shift_time_idx').on(
    table.booking_id, 
    table.shift_start_time
),
```

---

## 3. booking-extensions.schema.ts

**File:** `src/features/booking/shared/booking-extensions.schema.ts`  
**Table:** `booking_extensions`  
**Priority:** P1 - High

### ✅ KEEP (All Fields - No Changes)

**This schema is complete and correct.** No changes needed.

```typescript
// ALL FIELDS ARE CORRECT - KEEP AS-IS
id: uuid('id').primaryKey().defaultRandom(),
booking_id: uuid('booking_id').references(() => bookings.id, { onDelete: 'cascade' }).notNull(),
original_end_date: timestamp('original_end_date').notNull(),
new_end_date: timestamp('new_end_date').notNull(),
extension_days: integer('extension_days').notNull(),
additional_amount: decimal('additional_amount', { precision: 10, scale: 2 }).notNull(),
additional_tax: decimal('additional_tax', { precision: 10, scale: 2 }).default('0.00').notNull(),
total_extension_amount: decimal('total_extension_amount', { precision: 10, scale: 2 }).notNull(),
extension_status: extensionStatusEnum('extension_status').default('requested').notNull(),
reason: text('reason'),
approved_by: uuid('approved_by').references(() => users.id, { onDelete: 'set null' }),
approved_at: timestamp('approved_at'),
rejection_reason: text('rejection_reason'),
created_by: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
created_at: timestamp('created_at').defaultNow().notNull(),
updated_at: timestamp('updated_at').defaultNow().notNull(),
```

### ➕ ADD (Optional Enhancement)

```typescript
/**
 * @description Number of additional shifts for shift-based extension
 * @priority P2
 * @reason Supports shift-based extension requests
 */
extension_shifts: integer('extension_shifts'),
```

---

## 4. booking-status-history.schema.ts

**File:** `src/features/booking/shared/booking-status-history.schema.ts`  
**Table:** `booking_status_history`  
**Priority:** P1 - High

### ✅ KEEP (All Fields - No Changes)

**This schema is complete and correct.** No changes needed.

```typescript
// ALL FIELDS ARE CORRECT - KEEP AS-IS
id: uuid('id').primaryKey().defaultRandom(),
booking_id: uuid('booking_id').references(() => bookings.id, { onDelete: 'cascade' }).notNull(),
previous_status: bookingStatusEnum('previous_status'),
new_status: bookingStatusEnum('new_status').notNull(),
changed_by: uuid('changed_by').references(() => users.id, { onDelete: 'set null' }),
change_reason: text('change_reason'),
metadata: jsonb('metadata').default({}),
created_at: timestamp('created_at').defaultNow().notNull(),
```

---

## 5. booking-dates.schema.ts (NEW FILE)

**File:** `src/features/booking/shared/booking-dates.schema.ts` *(CREATE NEW)*  
**Table:** `booking_dates`  
**Priority:** P0 - Critical

### ➕ CREATE NEW FILE

```typescript
/**
 * Booking Dates Schema
 *
 * Supports multi-date bulk booking by allowing
 * non-consecutive dates in a single booking transaction.
 *
 * Data Model:
 * - One booking can have many booking_dates
 * - Each booking_date has many booking_items (generators)
 *
 * Example:
 * Booking #RENT-2024-00001
 * ├── BookingDate: Jan 8, 2026
 * │   ├── Item: 62kVA × 2 @ Location A
 * │   └── Item: 25kVA × 1 @ Location B
 * └── BookingDate: Jan 10, 2026
 *     └── Item: 125kVA × 3 @ Location C
 */

import {
    pgTable,
    uuid,
    text,
    timestamp,
    varchar,
    index,
} from 'drizzle-orm/pg-core';
import { bookings } from './bookings.schema';
import { bookingItemStatusEnum } from './enums';

// ============================================
// BOOKING DATES TABLE
// ============================================

export const bookingDates = pgTable(
    'booking_dates',
    {
        // ==========================================
        // Identity
        // ==========================================
        id: uuid('id').primaryKey().defaultRandom(),
        
        /**
         * Parent booking reference
         */
        booking_id: uuid('booking_id')
            .references(() => bookings.id, { onDelete: 'cascade' })
            .notNull(),

        // ==========================================
        // Date Information
        // ==========================================
        
        /**
         * The specific date for this part of the booking
         * @example 2026-01-08
         */
        booking_date: timestamp('booking_date').notNull(),
        
        /**
         * Display label for this date (optional)
         * @example "Day 1 - Setup", "Event Day"
         */
        date_label: varchar('date_label', { length: 100 }),

        // ==========================================
        // Per-Date Address Override
        // ==========================================
        
        /**
         * Delivery address for this specific date
         * If null, uses parent booking's delivery address
         */
        delivery_address_snapshot: text('delivery_address_snapshot'),
        
        /**
         * Delivery date/time for this specific date
         */
        delivery_datetime: timestamp('delivery_datetime'),
        
        /**
         * Pickup datetime for this specific date
         */
        pickup_datetime: timestamp('pickup_datetime'),

        // ==========================================
        // Status
        // ==========================================
        
        /**
         * Status for this specific date
         * Allows partial fulfillment (some dates completed, others pending)
         */
        date_status: bookingItemStatusEnum('date_status').default('pending'),

        // ==========================================
        // Notes
        // ==========================================
        
        /**
         * Notes specific to this date
         */
        date_notes: text('date_notes'),

        // ==========================================
        // Audit
        // ==========================================
        created_at: timestamp('created_at').defaultNow().notNull(),
        updated_at: timestamp('updated_at').defaultNow().notNull(),
    },
    (table) => ({
        // Parent booking lookup
        bookingIdx: index('booking_dates_booking_idx').on(table.booking_id),
        
        // Date-based queries
        dateIdx: index('booking_dates_date_idx').on(table.booking_date),
        
        // Find dates by booking and status
        bookingStatusIdx: index('booking_dates_booking_status_idx').on(
            table.booking_id,
            table.date_status
        ),
    })
);

// Export types for TypeScript
export type BookingDate = typeof bookingDates.$inferSelect;
export type NewBookingDate = typeof bookingDates.$inferInsert;
```

---

## 6. enums.ts (Booking Feature)

**File:** `src/features/booking/shared/enums.ts`  
**Priority:** P0 - Critical

### ✅ KEEP (Correct Enums - No Changes)

```typescript
// ALL CORRECT - KEEP AS-IS
export const bookingStatusEnum = pgEnum('booking_status', [
    'draft', 'pending', 'confirmed', 'preparing', 'in_transit',
    'active', 'returning', 'completed', 'cancelled', 'expired',
]);

export const paymentSummaryStatusEnum = pgEnum('payment_summary_status', [
    'pending', 'partial', 'paid', 'refund_pending', 'refunded',
]);

export const bookingChannelEnum = pgEnum('booking_channel', [
    'web', 'mobile_app', 'phone', 'walk_in', 'whatsapp', 'bulk_booking',
]);

export const deliveryTypeEnum = pgEnum('delivery_type', [
    'delivery', 'self_pickup',
]);

export const bookingItemStatusEnum = pgEnum('booking_item_status', [
    'pending', 'assigned', 'prepared', 'delivered', 
    'in_use', 'pickup_scheduled', 'returned', 'damaged',
]);

export const extensionStatusEnum = pgEnum('extension_status', [
    'requested', 'approved', 'rejected', 'paid', 'active',
]);
```

### ➕ ADD (New Enum Values)

```typescript
/**
 * @description Add 'standby_assigned' to booking item status
 * @priority P1
 * @reason Track standby generator assignment separately
 */
// UPDATE bookingItemStatusEnum to include:
export const bookingItemStatusEnum = pgEnum('booking_item_status', [
    'pending', 
    'assigned', 
    'standby_assigned',  // ADD THIS
    'prepared', 
    'delivered', 
    'in_use', 
    'pickup_scheduled', 
    'returned', 
    'damaged',
]);
```

---

# Product Feature Schemas

---

## 7. product.schema.ts

**File:** `src/features/product/shared/product.schema.ts`  
**Table:** `products`  
**Priority:** P0 - Critical

### ✅ KEEP (Correct Fields - No Changes)

```typescript
// Identity - KEEP ALL
id: uuid('id').primaryKey().defaultRandom(),
asset_code: varchar('asset_code', { length: 50 }).unique().notNull(),
serial_number: varchar('serial_number', { length: 100 }).unique(),
slug: varchar('slug', { length: 255 }).unique().notNull(),

// Basic Info - KEEP ALL
name: varchar('name', { length: 255 }).notNull(),
description: text('description'),

// Classification - KEEP ALL
category_id: uuid('category_id').references(() => productCategories.id, { onDelete: 'set null' }),
product_type: productTypeEnum('product_type').notNull(),
status: productStatusEnum('status').default('available').notNull(),
fuel_type: fuelTypeEnum('fuel_type').notNull(),

// Technical Specifications - KEEP ALL
power_output_kva: decimal('power_output_kva', { precision: 10, scale: 2 }).notNull(),
power_output_kw: decimal('power_output_kw', { precision: 10, scale: 2 }).notNull(),
phase: phaseTypeEnum('phase'),
frequency_hz: decimal('frequency_hz', { precision: 5, scale: 1 }),
voltage: varchar('voltage', { length: 50 }),

// Fuel & Consumption - KEEP ALL
fuel_tank_capacity_liters: decimal('fuel_tank_capacity_liters', { precision: 8, scale: 2 }),
fuel_consumption_per_hour: decimal('fuel_consumption_per_hour', { precision: 6, scale: 2 }),
runtime_hours_full_tank: decimal('runtime_hours_full_tank', { precision: 6, scale: 1 }),

// Physical Properties - KEEP ALL
noise_level_db: decimal('noise_level_db', { precision: 5, scale: 1 }),
weight_kg: decimal('weight_kg', { precision: 8, scale: 2 }),
length_cm: decimal('length_cm', { precision: 8, scale: 2 }),
width_cm: decimal('width_cm', { precision: 8, scale: 2 }),
height_cm: decimal('height_cm', { precision: 8, scale: 2 }),

// Brand & Model - KEEP ALL
brand: varchar('brand', { length: 100 }),
model_number: varchar('model_number', { length: 100 }),
year_of_manufacture: integer('year_of_manufacture'),
warranty_months: integer('warranty_months'),

// Media - KEEP ALL
primary_image_url: text('primary_image_url'),
manual_pdf_url: text('manual_pdf_url'),
video_url: text('video_url'),

// Location & Assignment - KEEP ALL
current_location: varchar('current_location', { length: 255 }),
assigned_operator_id: uuid('assigned_operator_id').references(() => employees.id, { onDelete: 'set null' }),

// Maintenance Tracking - KEEP ALL
last_service_date: timestamp('last_service_date'),
next_service_due: timestamp('next_service_due'),
total_runtime_hours: decimal('total_runtime_hours', { precision: 10, scale: 1 }).default('0'),

// Display Flags - KEEP ALL
is_featured: boolean('is_featured').default(false).notNull(),
is_active: boolean('is_active').default(true).notNull(),

// SEO - KEEP ALL
meta_title: varchar('meta_title', { length: 255 }),
meta_description: text('meta_description'),

// Audit Fields - KEEP ALL
created_by: uuid('created_by'),
created_at: timestamp('created_at').defaultNow().notNull(),
updated_by: uuid('updated_by'),
updated_at: timestamp('updated_at').defaultNow().notNull(),
is_deleted: boolean('is_deleted').default(false).notNull(),
deleted_by: uuid('deleted_by'),
deleted_at: timestamp('deleted_at'),
```

### ➕ ADD (New Fields)

```typescript
// ==========================================
// Engine & Alternator Details (NEW - P1)
// ==========================================

/**
 * @description Engine manufacturer
 * @priority P1
 * @reason Frontend shows engine make (e.g., "Kirloskar")
 * @example "Kirloskar", "Cummins", "Perkins"
 */
engine_make: varchar('engine_make', { length: 100 }),

/**
 * @description Engine model number
 * @priority P2
 * @reason Detailed specification tracking
 */
engine_model: varchar('engine_model', { length: 100 }),

/**
 * @description Alternator manufacturer
 * @priority P1
 * @reason Frontend shows alternator make (e.g., "Stamford")
 * @example "Stamford", "Leroy Somer", "Marathon"
 */
alternator_make: varchar('alternator_make', { length: 100 }),

/**
 * @description Alternator model number
 * @priority P2
 * @reason Detailed specification tracking
 */
alternator_model: varchar('alternator_model', { length: 100 }),

// ==========================================
// Equipment Classification (NEW - P1)
// ==========================================

/**
 * @description How the generator starts
 * @priority P1
 * @reason Important operational specification
 * @values 'electric', 'recoil', 'auto_start'
 */
starting_type: startingTypeEnum('starting_type'),

/**
 * @description Canopy/enclosure type
 * @priority P1
 * @reason Affects noise levels and weather protection
 * @values 'open', 'silent', 'weatherproof', 'soundproof_enclosure'
 */
canopy_type: canopyTypeEnum('canopy_type'),

/**
 * @description Cooling system type
 * @priority P1
 * @reason Technical specification for industrial customers
 * @values 'air_cooled', 'water_cooled'
 */
cooling_system: coolingSystemEnum('cooling_system'),

// ==========================================
// Business Flags (NEW - P0)
// ==========================================

/**
 * @description Whether this generator is available for rental
 * @priority P0
 * @reason Some units may be for sale only or internal use
 * @default true
 */
is_rentable: boolean('is_rentable').default(true).notNull(),

/**
 * @description Whether this generator is available for sale
 * @priority P2
 * @reason Support hybrid rental/sale business model
 * @default false
 */
is_for_sale: boolean('is_for_sale').default(false).notNull(),

/**
 * @description Selling price if for sale
 * @priority P2
 * @reason Only relevant if is_for_sale = true
 */
sale_price: decimal('sale_price', { precision: 12, scale: 2 }),

// ==========================================
// Analytics & Ratings (NEW - P2)
// ==========================================

/**
 * @description Total number of times rented (for analytics)
 * @priority P2
 * @reason Helps identify popular generators
 * @default 0
 */
rental_count: integer('rental_count').default(0),

/**
 * @description Average customer rating (1.00 - 5.00)
 * @priority P2
 * @reason Display ratings on product cards
 */
average_rating: decimal('average_rating', { precision: 3, scale: 2 }),

/**
 * @description Total number of customer reviews
 * @priority P2
 * @reason Display review count on product cards
 * @default 0
 */
total_reviews: integer('total_reviews').default(0),

// ==========================================
// Operational Details (NEW - P1)
// ==========================================

/**
 * @description Minimum rental duration in hours
 * @priority P1
 * @reason Some generators have minimum rental requirements
 * @default 6 (one shift)
 */
minimum_rental_hours: integer('minimum_rental_hours').default(6),

/**
 * @description Maximum days advance booking allowed
 * @priority P2
 * @reason Limit how far in advance bookings can be made
 */
max_advance_booking_days: integer('max_advance_booking_days').default(90),
```

### ❌ REMOVE (Not Needed)

**No fields to remove** - All existing fields are useful.

---

## 8. product-pricing.schema.ts

**File:** `src/features/product/shared/product-pricing.schema.ts`  
**Table:** `product_pricing`  
**Priority:** P0 - Critical

### ✅ KEEP (Correct Fields - No Changes)

```typescript
// ALL CORRECT - KEEP AS-IS
id: uuid('id').primaryKey().defaultRandom(),
product_id: uuid('product_id').references(() => products.id, { onDelete: 'cascade' }).notNull(),
rate_type: rateTypeEnum('rate_type').notNull(),
rate_amount: decimal('rate_amount', { precision: 12, scale: 2 }).notNull(),
currency: varchar('currency', { length: 3 }).default('INR').notNull(),
security_deposit: decimal('security_deposit', { precision: 12, scale: 2 }).default('0').notNull(),
minimum_rental_hours: integer('minimum_rental_hours'),
effective_from: timestamp('effective_from').defaultNow().notNull(),
effective_to: timestamp('effective_to'),
is_active: boolean('is_active').default(true).notNull(),
created_by: uuid('created_by'),
created_at: timestamp('created_at').defaultNow().notNull(),
updated_by: uuid('updated_by'),
updated_at: timestamp('updated_at').defaultNow().notNull(),
```

### ➕ ADD (New Fields)

```typescript
// ==========================================
// Shift-Based Pricing (NEW - P0)
// ==========================================

/**
 * @description Rate per shift (6-hour block)
 * @priority P0
 * @reason Core pricing model for bulk booking
 * @note This is the PRIMARY rate for bulk booking
 */
shift_rate: decimal('shift_rate', { precision: 10, scale: 2 }),

/**
 * @description Hours per shift for this pricing tier
 * @priority P1
 * @reason Allows flexible shift durations
 * @default 6
 */
shift_duration_hours: integer('shift_duration_hours').default(6),

// ==========================================
// Add-on Service Costs (NEW - P0)
// ==========================================

/**
 * @description Base transport cost (delivery + pickup)
 * @priority P0
 * @reason Transport is billable add-on
 */
transport_base_cost: decimal('transport_base_cost', { precision: 10, scale: 2 }),

/**
 * @description Additional cost per km beyond base distance
 * @priority P2
 * @reason Distance-based transport pricing
 */
transport_per_km_cost: decimal('transport_per_km_cost', { precision: 8, scale: 2 }),

/**
 * @description Fuel cost per shift
 * @priority P0
 * @reason Fuel service is billable add-on
 */
fuel_cost_per_shift: decimal('fuel_cost_per_shift', { precision: 10, scale: 2 }),

/**
 * @description Standby generator cost per day
 * @priority P0
 * @reason Standby is billable add-on
 */
standby_cost: decimal('standby_cost', { precision: 10, scale: 2 }),

/**
 * @description On-site operator cost per shift
 * @priority P1
 * @reason Operator service is billable add-on
 */
operator_cost_per_shift: decimal('operator_cost_per_shift', { precision: 10, scale: 2 }),

// ==========================================
// Discount Thresholds (NEW - P2)
// ==========================================

/**
 * @description Discount percentage for bulk bookings (> 3 dates)
 * @priority P2
 * @reason Incentivize bulk bookings
 */
bulk_discount_percentage: decimal('bulk_discount_percentage', { precision: 5, scale: 2 }),

/**
 * @description Minimum dates to qualify for bulk discount
 * @priority P2
 * @reason Threshold for bulk discount
 * @default 3
 */
bulk_discount_min_dates: integer('bulk_discount_min_dates').default(3),
```

---

## 9. product-categories.schema.ts

**File:** `src/features/product/shared/product-categories.schema.ts`  
**Table:** `product_categories`  
**Priority:** P1 - High

### ✅ KEEP (Correct Fields - No Changes)

```typescript
// ALL CORRECT - KEEP AS-IS
id: uuid('id').primaryKey().defaultRandom(),
name: varchar('name', { length: 255 }).notNull(),
slug: varchar('slug', { length: 255 }).unique().notNull(),
description: text('description'),
parent_id: uuid('parent_id'),  // ⚠️ FIX NEEDED (see below)
image_url: text('image_url'),
icon_name: varchar('icon_name', { length: 50 }),
display_order: integer('display_order').default(0).notNull(),
is_active: boolean('is_active').default(true).notNull(),
created_at: timestamp('created_at').defaultNow().notNull(),
updated_at: timestamp('updated_at').defaultNow().notNull(),
is_deleted: boolean('is_deleted').default(false).notNull(),
```

### ⚠️ FIX (Constraint Issue)

```typescript
// CURRENT (missing FK constraint):
parent_id: uuid('parent_id'),

// CHANGE TO (with self-referencing FK):
import { type AnyPgColumn } from 'drizzle-orm/pg-core';

parent_id: uuid('parent_id').references(
    (): AnyPgColumn => productCategories.id, 
    { onDelete: 'set null' }
),
```

**Reason:** Self-referencing FK ensures data integrity for hierarchical categories.

---

## 10. product-specifications.schema.ts

**File:** `src/features/product/shared/product-specifications.schema.ts`  
**Table:** `product_specifications`  
**Priority:** P2 - Medium

### ✅ KEEP (All Fields - No Changes)

**This schema is complete and correct.** No changes needed.

```typescript
// ALL FIELDS ARE CORRECT - KEEP AS-IS
id: uuid('id').primaryKey().defaultRandom(),
product_id: uuid('product_id').references(() => products.id, { onDelete: 'cascade' }).notNull(),
group_name: varchar('group_name', { length: 100 }).notNull(),
spec_key: varchar('spec_key', { length: 100 }).notNull(),
spec_value: varchar('spec_value', { length: 255 }).notNull(),
display_order: integer('display_order').default(0).notNull(),
created_at: timestamp('created_at').defaultNow().notNull(),
updated_at: timestamp('updated_at').defaultNow().notNull(),
```

---

## 11. product-availability.schema.ts

**File:** `src/features/product/shared/product-availability.schema.ts`  
**Table:** `product_availability`  
**Priority:** P0 - Critical

### ✅ KEEP (Correct Fields)

```typescript
// KEEP AS-IS
id: uuid('id').primaryKey().defaultRandom(),
product_id: uuid('product_id').references(() => products.id, { onDelete: 'cascade' }).notNull(),
block_type: availabilityBlockTypeEnum('block_type').notNull(),
start_date: timestamp('start_date').notNull(),
end_date: timestamp('end_date').notNull(),
booking_id: uuid('booking_id'),  // ⚠️ FIX NEEDED (see below)
block_reason: varchar('block_reason', { length: 255 }),
created_by: uuid('created_by').references(() => users.id, { onDelete: 'set null' }),
created_at: timestamp('created_at').defaultNow().notNull(),
```

### ⚠️ FIX (Constraint Issue)

```typescript
// CURRENT (weak reference - no FK constraint):
booking_id: uuid('booking_id'),

// CHANGE TO (with FK constraint):
booking_id: uuid('booking_id').references(
    () => bookings.id, 
    { onDelete: 'cascade' }
),
```

**Reason:** Ensures availability blocks are automatically removed when booking is deleted.

### ➕ ADD (New Fields)

```typescript
/**
 * @description Reference to specific booking date (for bulk booking)
 * @priority P1
 * @reason Link availability block to specific date in bulk booking
 */
booking_date_id: uuid('booking_date_id').references(
    () => bookingDates.id, 
    { onDelete: 'cascade' }
),

/**
 * @description Reference to specific booking item
 * @priority P1
 * @reason Link availability block to specific generator assignment
 */
booking_item_id: uuid('booking_item_id').references(
    () => bookingItems.id, 
    { onDelete: 'cascade' }
),
```

---

## 12. product-images.schema.ts

**File:** `src/features/product/shared/product-images.schema.ts`  
**Table:** `product_images`  
**Priority:** P2 - Medium

### ✅ KEEP (All Fields - No Changes)

**Assuming standard image gallery schema exists.** No changes needed.

---

## 13. product-features.schema.ts (NEW FILE)

**File:** `src/features/product/shared/product-features.schema.ts` *(CREATE NEW)*  
**Table:** `product_features`  
**Priority:** P2 - Medium

### ➕ CREATE NEW FILE

```typescript
/**
 * Product Features Schema
 *
 * Marketing features displayed on product detail pages.
 * These are the bullet-point highlights like:
 * - "Compact & Portable"
 * - "Low Noise Operation"
 * - "Fuel Efficient"
 *
 * Separate from technical specifications (key-value pairs).
 */

import {
    pgTable,
    uuid,
    varchar,
    text,
    integer,
    timestamp,
    boolean,
    index,
} from 'drizzle-orm/pg-core';
import { products } from './product.schema';

// ============================================
// PRODUCT FEATURES TABLE
// ============================================

export const productFeatures = pgTable(
    'product_features',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        
        product_id: uuid('product_id')
            .references(() => products.id, { onDelete: 'cascade' })
            .notNull(),

        /**
         * Short title of the feature
         * @example "Compact & Portable"
         */
        feature_title: varchar('feature_title', { length: 100 }).notNull(),

        /**
         * Detailed description of the feature
         * @example "Easy to transport and install in small spaces"
         */
        feature_description: text('feature_description'),

        /**
         * Icon name for display (Lucide icon name)
         * @example "truck", "volume-2", "fuel", "shield"
         */
        icon_name: varchar('icon_name', { length: 50 }),

        /**
         * Display order on product page
         */
        display_order: integer('display_order').default(0),

        /**
         * Whether to show this feature
         */
        is_active: boolean('is_active').default(true),

        created_at: timestamp('created_at').defaultNow().notNull(),
        updated_at: timestamp('updated_at').defaultNow().notNull(),
    },
    (table) => ({
        productIdx: index('product_features_product_idx').on(table.product_id),
        activeIdx: index('product_features_active_idx').on(
            table.product_id,
            table.is_active,
            table.display_order
        ),
    })
);

export type ProductFeature = typeof productFeatures.$inferSelect;
export type NewProductFeature = typeof productFeatures.$inferInsert;
```

---

## 14. enums.ts (Product Feature)

**File:** `src/features/product/shared/enums.ts`  
**Priority:** P0 - Critical

### ✅ KEEP (Correct Enums)

```typescript
// ALL CORRECT - KEEP AS-IS
export const productStatusEnum = pgEnum('product_status', [
    'available', 'rented', 'maintenance', 'transit', 'retired',
]);

export const productTypeEnum = pgEnum('product_type', [
    'portable', 'standby', 'industrial', 'inverter', 'towable',
]);

export const fuelTypeEnum = pgEnum('fuel_type', [
    'diesel', 'petrol', 'natural_gas', 'dual_fuel', 'lpg',
]);

export const phaseTypeEnum = pgEnum('phase_type', [
    'single_phase', 'three_phase',
]);

export const availabilityBlockTypeEnum = pgEnum('availability_block_type', [
    'booked', 'blocked', 'maintenance',
]);
```

### 🔄 MODIFY (Update Existing Enum)

```typescript
// CURRENT:
export const rateTypeEnum = pgEnum('rate_type', [
    'hourly', 'daily', 'weekly', 'monthly',
]);

// CHANGE TO (add 'shift'):
export const rateTypeEnum = pgEnum('rate_type', [
    'shift',      // ADD THIS - for bulk booking
    'hourly',
    'daily',
    'weekly',
    'monthly',
]);
```

### ➕ ADD (New Enums)

```typescript
// ============================================
// CANOPY TYPE (NEW)
// ============================================

/**
 * Generator enclosure/canopy type
 * Affects noise levels and weather protection
 */
export const canopyTypeEnum = pgEnum('canopy_type', [
    'open',                  // No enclosure
    'silent',                // Sound-dampened enclosure
    'weatherproof',          // Weather-resistant enclosure
    'soundproof_enclosure',  // Maximum sound insulation
]);

// ============================================
// COOLING SYSTEM (NEW)
// ============================================

/**
 * Generator cooling system type
 */
export const coolingSystemEnum = pgEnum('cooling_system', [
    'air_cooled',
    'water_cooled',
]);

// ============================================
// STARTING TYPE (NEW)
// ============================================

/**
 * How the generator is started
 */
export const startingTypeEnum = pgEnum('starting_type', [
    'electric',    // Electric key/button start
    'recoil',      // Pull-cord manual start
    'auto_start',  // Automatic start on power failure
]);
```

---

# Database Migration Steps

## Step-by-Step Migration Guide

### Phase 1: Create New Enums (Run First)

```sql
-- Add new enum values
ALTER TYPE rate_type ADD VALUE 'shift' BEFORE 'hourly';

-- Create new enums
CREATE TYPE canopy_type AS ENUM ('open', 'silent', 'weatherproof', 'soundproof_enclosure');
CREATE TYPE cooling_system AS ENUM ('air_cooled', 'water_cooled');
CREATE TYPE starting_type AS ENUM ('electric', 'recoil', 'auto_start');

-- Add to booking_item_status
ALTER TYPE booking_item_status ADD VALUE 'standby_assigned' AFTER 'assigned';
```

### Phase 2: Create New Tables

```bash
# Generate migration after creating new schema files
npm run db:generate

# Review generated migration files

# Apply migration
npm run db:migrate
```

### Phase 3: Add Columns to Existing Tables

Drizzle will auto-generate ALTER TABLE statements. Review them before running.

### Phase 4: Add FK Constraints

```sql
-- Fix product_availability.booking_id
ALTER TABLE product_availability 
ADD CONSTRAINT fk_booking 
FOREIGN KEY (booking_id) REFERENCES bookings(id) ON DELETE CASCADE;

-- Fix product_categories.parent_id
ALTER TABLE product_categories 
ADD CONSTRAINT fk_parent 
FOREIGN KEY (parent_id) REFERENCES product_categories(id) ON DELETE SET NULL;
```

### Phase 5: Update TypeScript Interfaces

After schema changes, regenerate types and update:
- `interface.ts` files
- API request/response types
- Service layer types

---

## Summary Checklist

### Booking Feature

- [ ] Update `bookings.schema.ts` - Add 3 new fields
- [ ] Update `booking-items.schema.ts` - Add 20+ new fields
- [ ] Create `booking-dates.schema.ts` - New file
- [ ] Update `enums.ts` - Add 'standby_assigned' status

### Product Feature

- [ ] Update `product.schema.ts` - Add 15+ new fields
- [ ] Update `product-pricing.schema.ts` - Add 9 new fields
- [ ] Fix `product-categories.schema.ts` - Add parent_id FK
- [ ] Fix `product-availability.schema.ts` - Add booking FK, new fields
- [ ] Create `product-features.schema.ts` - New file
- [ ] Update `enums.ts` - Add 'shift' rate type, 3 new enums

### Migration

- [ ] Run `npm run db:generate`
- [ ] Review migration files
- [ ] Run `npm run db:migrate`
- [ ] Update TypeScript interfaces
- [ ] Test all affected APIs
