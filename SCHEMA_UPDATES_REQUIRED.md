# 🔧 Schema Updates Required

> **Detailed code changes needed to support bulk booking**

---

## 1. booking-items.schema.ts Updates

### Add These Fields

```typescript
// ==========================================
// Shift Management (NEW)
// ==========================================
number_of_shifts: integer('number_of_shifts').default(1).notNull(),
shift_start_time: varchar('shift_start_time', { length: 10 }), // "09:00"
shift_end_time: varchar('shift_end_time', { length: 10 }),     // "15:00"
shift_duration_hours: integer('shift_duration_hours').default(6),

// ==========================================
// Per-Item Location (NEW)
// ==========================================
delivery_location: text('delivery_location'),
delivery_latitude: decimal('delivery_latitude', { precision: 10, scale: 7 }),
delivery_longitude: decimal('delivery_longitude', { precision: 10, scale: 7 }),

// ==========================================
// Add-on Services (NEW)
// ==========================================
has_standby_generator: boolean('has_standby_generator').default(false),
standby_generator_size: varchar('standby_generator_size', { length: 20 }),
extra_shift_ready: boolean('extra_shift_ready').default(false),
include_transport: boolean('include_transport').default(false),
include_fuel: boolean('include_fuel').default(false),

// ==========================================
// Add-on Pricing Snapshot (NEW)
// ==========================================
transport_cost: decimal('transport_cost', { precision: 10, scale: 2 }).default('0.00'),
fuel_cost: decimal('fuel_cost', { precision: 10, scale: 2 }).default('0.00'),
standby_cost: decimal('standby_cost', { precision: 10, scale: 2 }).default('0.00'),
```

---

## 2. NEW: booking-dates.schema.ts

Create this new file:

```typescript
/**
 * Booking Dates Schema
 *
 * Supports multi-date bulk booking by allowing
 * non-consecutive dates in a single booking.
 */

import {
    pgTable,
    uuid,
    text,
    timestamp,
    index,
} from 'drizzle-orm/pg-core';
import { bookings } from './bookings.schema';
import { bookingItemStatusEnum } from './enums';

export const bookingDates = pgTable(
    'booking_dates',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        booking_id: uuid('booking_id')
            .references(() => bookings.id, { onDelete: 'cascade' })
            .notNull(),

        // Specific date for this part of the booking
        booking_date: timestamp('booking_date').notNull(),

        // Per-date address override (optional)
        delivery_address_snapshot: text('delivery_address_snapshot'),

        // Status per date
        date_status: bookingItemStatusEnum('date_status').default('pending'),

        // Notes specific to this date
        date_notes: text('date_notes'),

        // Audit
        created_at: timestamp('created_at').defaultNow().notNull(),
        updated_at: timestamp('updated_at').defaultNow().notNull(),
    },
    (table) => ({
        bookingIdx: index('booking_dates_booking_idx').on(table.booking_id),
        dateIdx: index('booking_dates_date_idx').on(table.booking_date),
    })
);

export type BookingDate = typeof bookingDates.$inferSelect;
export type NewBookingDate = typeof bookingDates.$inferInsert;
```

---

## 3. enums.ts Updates

### Add to Booking Enums

```typescript
// ============================================
// RATE TYPE (UPDATE - add 'shift')
// ============================================
export const rateTypeEnum = pgEnum('rate_type', [
    'shift',      // NEW - shift-based pricing
    'hourly',
    'daily',
    'weekly',
    'monthly',
]);
```

### Add to Product Enums

```typescript
// ============================================
// CANOPY TYPE (NEW)
// ============================================
export const canopyTypeEnum = pgEnum('canopy_type', [
    'open',
    'silent',
    'weatherproof',
    'soundproof_enclosure',
]);

// ============================================
// COOLING SYSTEM (NEW)
// ============================================
export const coolingSystemEnum = pgEnum('cooling_system', [
    'air_cooled',
    'water_cooled',
]);

// ============================================
// STARTING TYPE (NEW)
// ============================================
export const startingTypeEnum = pgEnum('starting_type', [
    'electric',
    'recoil',
    'auto_start',
]);
```

---

## 4. product.schema.ts Updates

### Add These Fields

```typescript
// ==========================================
// Engine & Alternator (NEW)
// ==========================================
engine_make: varchar('engine_make', { length: 100 }),
alternator_make: varchar('alternator_make', { length: 100 }),

// ==========================================
// Equipment Classification (NEW)
// ==========================================
starting_type: startingTypeEnum('starting_type'),
canopy_type: canopyTypeEnum('canopy_type'),
cooling_system: coolingSystemEnum('cooling_system'),

// ==========================================
// Business Flags (NEW)
// ==========================================
is_rentable: boolean('is_rentable').default(true).notNull(),
is_for_sale: boolean('is_for_sale').default(false).notNull(),

// ==========================================
// Analytics (NEW)
// ==========================================
rental_count: integer('rental_count').default(0),
average_rating: decimal('average_rating', { precision: 3, scale: 2 }),
total_reviews: integer('total_reviews').default(0),
```

---

## 5. product-pricing.schema.ts Updates

### Add These Fields

```typescript
// ==========================================
// Shift-Based Pricing (NEW)
// ==========================================
shift_rate: decimal('shift_rate', { precision: 10, scale: 2 }),
shift_duration_hours: integer('shift_duration_hours').default(6),

// ==========================================
// Add-on Service Costs (NEW)
// ==========================================
transport_base_cost: decimal('transport_base_cost', { precision: 10, scale: 2 }),
fuel_cost_per_shift: decimal('fuel_cost_per_shift', { precision: 10, scale: 2 }),
standby_cost: decimal('standby_cost', { precision: 10, scale: 2 }),
operator_cost_per_shift: decimal('operator_cost_per_shift', { precision: 10, scale: 2 }),
```

---

## 6. NEW: product-features.schema.ts

Create this new file for marketing features:

```typescript
/**
 * Product Features Schema
 *
 * Marketing features displayed on product detail pages.
 * E.g., "Compact & Portable", "Low Noise Operation"
 */

import {
    pgTable,
    uuid,
    varchar,
    text,
    integer,
    timestamp,
    index,
} from 'drizzle-orm/pg-core';
import { products } from './product.schema';

export const productFeatures = pgTable(
    'product_features',
    {
        id: uuid('id').primaryKey().defaultRandom(),
        product_id: uuid('product_id')
            .references(() => products.id, { onDelete: 'cascade' })
            .notNull(),

        feature_title: varchar('feature_title', { length: 100 }).notNull(),
        feature_description: text('feature_description'),
        icon_name: varchar('icon_name', { length: 50 }),
        display_order: integer('display_order').default(0),

        created_at: timestamp('created_at').defaultNow().notNull(),
    },
    (table) => ({
        productIdx: index('product_features_product_idx').on(table.product_id),
    })
);

export type ProductFeature = typeof productFeatures.$inferSelect;
export type NewProductFeature = typeof productFeatures.$inferInsert;
```

---

## 7. FK Fixes Required

### product-availability.schema.ts

```typescript
// CHANGE FROM:
booking_id: uuid('booking_id'),

// CHANGE TO:
booking_id: uuid('booking_id').references(() => bookings.id, { 
    onDelete: 'cascade' 
}),
```

### product-categories.schema.ts

```typescript
// Add import at top:
import { type AnyPgColumn } from 'drizzle-orm/pg-core';

// CHANGE FROM:
parent_id: uuid('parent_id'),

// CHANGE TO:
parent_id: uuid('parent_id').references(
    (): AnyPgColumn => productCategories.id, 
    { onDelete: 'set null' }
),
```

---

## Migration Checklist

- [ ] Update `booking-items.schema.ts` with shift fields
- [ ] Update `booking-items.schema.ts` with location fields
- [ ] Update `booking-items.schema.ts` with add-on fields
- [ ] Create new `booking-dates.schema.ts`
- [ ] Update `enums.ts` with 'shift' rate type
- [ ] Update `enums.ts` with new product enums
- [ ] Update `product.schema.ts` with new fields
- [ ] Update `product-pricing.schema.ts` with shift pricing
- [ ] Create new `product-features.schema.ts`
- [ ] Fix FK in `product-availability.schema.ts`
- [ ] Fix FK in `product-categories.schema.ts`
- [ ] Run `npm run db:generate` to create migration
- [ ] Run `npm run db:migrate` to apply changes
- [ ] Update TypeScript interfaces
