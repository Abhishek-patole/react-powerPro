# 📊 Schema Analysis Documentation

> **Generated:** 2026-01-08  
> **Purpose:** Analysis of booking and product schemas for bulk booking support

---

## Table of Contents

1. [Bulk Booking System Overview](#bulk-booking-system-overview)
2. [Booking Schema Analysis](#booking-schema-analysis)
3. [Product Schema Analysis](#product-schema-analysis)
4. [Recommended Changes](#recommended-changes)

---

## Bulk Booking System Overview

### Data Structure Hierarchy

```
Date Bookings (Array)
└── Each DateBooking contains:
    ├── id: unique identifier
    ├── date: specific booking date
    └── generators: Array of GeneratorBooking
        ├── generatorType (5kVA to 250kVA)
        ├── quantity (number of units)
        ├── location
        ├── numberOfShifts (1-4 shifts)
        ├── startTime & endTime
        ├── standbyGenerator (backup option)
        ├── extraShiftReady
        ├── includeTransport
        └── includeFuel
```

### 3-Step Booking Flow

| Step | Name | Purpose |
|------|------|---------|
| **1** | **Select Dates** | User picks one or multiple dates from calendar |
| **2** | **Configure Booking** | For each date, configure generator(s) with details |
| **3** | **Review & Pay** | Review summary and proceed to payment |

### Shift Management

- Each shift = **6 hours** (`SHIFT_DURATION = 6`)
- End time auto-calculates: `startTime + (shifts × 6 hours)`
- Example: Start at 09:00 with 2 shifts → End at 21:00

### Cost Calculation Formula

```
Total Cost = Σ (Generator Price × Quantity × Number of Shifts)
           + Transport Cost (if included)
           + Fuel Cost per Shift (if included)  
           + Standby Cost (if included)
```

---

## Booking Schema Analysis

### Current Schema Status

| Schema File | Status | Notes |
|-------------|--------|-------|
| `bookings.schema.ts` | ✅ Good | Core booking entity well-designed |
| `booking-items.schema.ts` | ⚠️ Incomplete | Missing shift & location fields |
| `booking-extensions.schema.ts` | ✅ Good | Extension workflow complete |
| `booking-status-history.schema.ts` | ✅ Excellent | Full audit trail |
| `enums.ts` | ⚠️ Incomplete | Missing shift rate type |

### Gaps for Bulk Booking

#### 1. Missing: Shift-Based Pricing

**Frontend has:**
```typescript
numberOfShifts: number;
startTime: string;
endTime: string;
```

**Schema needs:**
```typescript
// Add to booking_items:
number_of_shifts: integer('number_of_shifts').default(1),
shift_start_time: varchar('shift_start_time', { length: 10 }),
shift_end_time: varchar('shift_end_time', { length: 10 }),
shift_duration_hours: integer('shift_duration_hours').default(6),
```

#### 2. Missing: Multi-Date Booking Support

**Problem:** Current schema has one `rental_start_date` to `rental_end_date` range.

**Solution:** Create new `booking_dates` table for non-consecutive date selection.

#### 3. Missing: Per-Generator Location

**Frontend allows:**
```typescript
interface GeneratorBooking {
  location: string; // Each generator can have different location
}
```

**Schema needs:**
```typescript
// Add to booking_items:
delivery_location: text('delivery_location'),
delivery_latitude: decimal('delivery_latitude', { precision: 10, scale: 7 }),
delivery_longitude: decimal('delivery_longitude', { precision: 10, scale: 7 }),
```

#### 4. Missing: Add-on Services

**Frontend has:**
```typescript
standbyGenerator: boolean;
extraShiftReady: boolean;
includeTransport: boolean;
includeFuel: boolean;
```

**Schema needs:**
```typescript
// Add to booking_items:
has_standby_generator: boolean('has_standby_generator').default(false),
standby_generator_size: varchar('standby_generator_size', { length: 20 }),
extra_shift_ready: boolean('extra_shift_ready').default(false),
include_transport: boolean('include_transport').default(false),
include_fuel: boolean('include_fuel').default(false),
transport_cost: decimal('transport_cost', { precision: 10, scale: 2 }),
fuel_cost: decimal('fuel_cost', { precision: 10, scale: 2 }),
standby_cost: decimal('standby_cost', { precision: 10, scale: 2 }),
```

---

## Product Schema Analysis

### Current Schema Files

| File | Purpose | Status |
|------|---------|--------|
| `product.schema.ts` | Core generator entity | ⚠️ Missing some fields |
| `product-pricing.schema.ts` | Rate cards | ⚠️ Missing shift pricing |
| `product-specifications.schema.ts` | Key-value specs | ✅ Excellent |
| `product-categories.schema.ts` | Category hierarchy | ⚠️ Missing FK |
| `product-availability.schema.ts` | Booking calendar | ⚠️ Weak booking ref |
| `product-images.schema.ts` | Image gallery | ✅ Good |
| `enums.ts` | Enum definitions | ⚠️ Missing enums |

### Fields to ADD to product.schema.ts

```typescript
// Engine & Alternator
engine_make: varchar('engine_make', { length: 100 }),
alternator_make: varchar('alternator_make', { length: 100 }),

// Equipment Type
starting_type: startingTypeEnum('starting_type'),
canopy_type: canopyTypeEnum('canopy_type'),
cooling_system: coolingSystemEnum('cooling_system'),

// Business Flags
is_rentable: boolean('is_rentable').default(true),
is_for_sale: boolean('is_for_sale').default(false),

// Analytics
rental_count: integer('rental_count').default(0),
average_rating: decimal('average_rating', { precision: 3, scale: 2 }),
```

### Fields to ADD to product-pricing.schema.ts

```typescript
// Shift-based pricing
shift_rate: decimal('shift_rate', { precision: 10, scale: 2 }),

// Add-on costs
transport_base_cost: decimal('transport_base_cost', { precision: 10, scale: 2 }),
fuel_cost_per_shift: decimal('fuel_cost_per_shift', { precision: 10, scale: 2 }),
standby_cost: decimal('standby_cost', { precision: 10, scale: 2 }),
operator_cost_per_shift: decimal('operator_cost_per_shift', { precision: 10, scale: 2 }),
```

### Enums to ADD

```typescript
export const canopyTypeEnum = pgEnum('canopy_type', [
    'open',
    'silent',
    'weatherproof',
    'soundproof_enclosure',
]);

export const coolingSystemEnum = pgEnum('cooling_system', [
    'air_cooled',
    'water_cooled',
]);

export const startingTypeEnum = pgEnum('starting_type', [
    'electric',
    'recoil',
    'auto_start',
]);

// UPDATE existing:
export const rateTypeEnum = pgEnum('rate_type', [
    'shift',      // ADD THIS
    'hourly',
    'daily',
    'weekly',
    'monthly',
]);
```

### FK Issues to Fix

**product-availability.schema.ts:**
```typescript
// CHANGE FROM:
booking_id: uuid('booking_id'),

// CHANGE TO:
booking_id: uuid('booking_id').references(() => bookings.id, { onDelete: 'cascade' }),
```

**product-categories.schema.ts:**
```typescript
// CHANGE FROM:
parent_id: uuid('parent_id'),

// CHANGE TO:
parent_id: uuid('parent_id').references((): AnyPgColumn => productCategories.id, { onDelete: 'set null' }),
```

---

## Recommended Changes

### Priority 1: Booking Schema Updates

1. Add shift fields to `booking_items`
2. Add per-item location fields
3. Add add-on service fields
4. Add 'shift' to rate type enum

### Priority 2: Product Schema Updates

1. Add engine/alternator fields to `product`
2. Add new enums (canopy, cooling, starting)
3. Add shift pricing to `product_pricing`
4. Fix FK constraints

### Priority 3: New Table Required

Create `booking_dates` table for multi-date support:

```typescript
export const bookingDates = pgTable('booking_dates', {
    id: uuid('id').primaryKey().defaultRandom(),
    booking_id: uuid('booking_id').references(() => bookings.id).notNull(),
    booking_date: timestamp('booking_date').notNull(),
    delivery_address_snapshot: text('delivery_address_snapshot'),
    date_status: bookingItemStatusEnum('date_status').default('pending'),
    created_at: timestamp('created_at').defaultNow().notNull(),
});
```

---

## Recommended Schema Structure

```
bookings (parent booking)
├── booking_dates[] (one entry per selected date)
│   └── booking_items[] (generators for that date)
│       ├── shift info
│       ├── location
│       ├── add-ons
│       └── pricing snapshot
├── booking_extensions[]
└── booking_status_history[]
```

---

## Next Steps

1. Review this document
2. Update schemas based on recommendations
3. Create database migrations
4. Update TypeScript interfaces
5. Test with frontend bulk booking flow
