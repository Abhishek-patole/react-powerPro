# 📅 Bulk Booking System Guide

> **How generator booking works with single/multiple generators across different dates**

---

## Overview

The bulk booking system allows customers to:
- ✅ Select **multiple non-consecutive dates** in one transaction
- ✅ Add **multiple generators** per date
- ✅ Configure **different locations** for each generator
- ✅ Set **shift-based timing** (6-hour shifts)
- ✅ Add **optional services** (transport, fuel, standby)

---

## Booking Flow

```
┌─────────────────────────────────────────────────────────────────────┐
│  STEP 1: SELECT DATES                                               │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │  Calendar View                                                 │ │
│  │  ┌───┬───┬───┬───┬───┬───┬───┐                               │ │
│  │  │ S │ M │ T │ W │ T │ F │ S │                               │ │
│  │  ├───┼───┼───┼───┼───┼───┼───┤                               │ │
│  │  │   │   │   │ 1 │ 2 │ 3 │ 4 │                               │ │
│  │  │   │   │   │   │ ● │   │   │  ← Selected dates             │ │
│  │  ├───┼───┼───┼───┼───┼───┼───┤                               │ │
│  │  │ 5 │ 6 │ 7 │ 8 │ 9 │10 │11 │                               │ │
│  │  │   │   │   │ ● │   │ ● │   │  ← Multiple dates allowed     │ │
│  │  └───┴───┴───┴───┴───┴───┴───┘                               │ │
│  └───────────────────────────────────────────────────────────────┘ │
│                              ↓                                      │
│  [Continue to Configuration]                                        │
└─────────────────────────────────────────────────────────────────────┘
                               ↓
┌─────────────────────────────────────────────────────────────────────┐
│  STEP 2: CONFIGURE BOOKING (per date)                               │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │  📅 January 8, 2026                                           │ │
│  │  ├── Generator #1: 62kVA × 2 units                           │ │
│  │  │   ├── Location: Site A                                    │ │
│  │  │   ├── Shifts: 2 (09:00 - 21:00)                          │ │
│  │  │   └── Add-ons: Transport ✓, Fuel ✓                       │ │
│  │  │                                                           │ │
│  │  └── Generator #2: 25kVA × 1 unit                           │ │
│  │       ├── Location: Site B                                   │ │
│  │       └── Shifts: 1 (14:00 - 20:00)                         │ │
│  │                                                               │ │
│  │  [+ Add Generator]                                           │ │
│  └───────────────────────────────────────────────────────────────┘ │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │  📅 January 10, 2026                                          │ │
│  │  └── Generator #1: 125kVA × 3 units                          │ │
│  │       ├── Location: Site C                                   │ │
│  │       ├── Shifts: 3 (06:00 - 00:00)                         │ │
│  │       └── Add-ons: Standby ✓                                │ │
│  └───────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
                               ↓
┌─────────────────────────────────────────────────────────────────────┐
│  STEP 3: REVIEW & PAY                                               │
│  ┌───────────────────────────────────────────────────────────────┐ │
│  │  Order Summary                                                │ │
│  │  ─────────────────────────────────────────────────────────── │ │
│  │  Jan 8: 2× 62kVA (2 shifts) + 1× 25kVA (1 shift)            │ │
│  │  Jan 10: 3× 125kVA (3 shifts) with standby                  │ │
│  │  ─────────────────────────────────────────────────────────── │ │
│  │  Subtotal:              ₹45,000                              │ │
│  │  Transport:             ₹2,400                               │ │
│  │  Fuel:                  ₹3,000                               │ │
│  │  Tax (18%):             ₹9,072                               │ │
│  │  ─────────────────────────────────────────────────────────── │ │
│  │  TOTAL:                 ₹59,472                              │ │
│  └───────────────────────────────────────────────────────────────┘ │
│                                                                     │
│  [Confirm & Pay]                                                    │
└─────────────────────────────────────────────────────────────────────┘
```

---

## Shift Management

### Shift Duration
- **1 Shift = 6 Hours**
- Maximum 4 shifts per day (24 hours)

### End Time Calculation
```
End Time = Start Time + (Number of Shifts × 6 hours)
```

### Examples

| Start Time | Shifts | End Time | Coverage |
|------------|--------|----------|----------|
| 06:00 | 1 | 12:00 | Morning only |
| 06:00 | 2 | 18:00 | Morning + Afternoon |
| 09:00 | 2 | 21:00 | Business hours |
| 18:00 | 2 | 06:00 (next day) | Night shift |
| 00:00 | 4 | 00:00 (next day) | Full 24 hours |

---

## Generator Types & Pricing

| Generator | Base Price/Shift | Use Case |
|-----------|------------------|----------|
| **5 kVA** | ₹500 | Homes, small shops |
| **25 kVA** | ₹1,200 | Small offices, events |
| **62 kVA** | ₹2,500 | Medium commercial |
| **82 kVA** | ₹3,200 | Large commercial |
| **125 kVA** | ₹4,500 | Industrial |
| **180 kVA** | ₹6,000 | Heavy industrial |
| **250 kVA** | ₹8,500 | Large industrial |

---

## Add-on Services

| Service | Description | Pricing |
|---------|-------------|---------|
| **Transport** | Delivery & pickup | ₹800 per generator |
| **Fuel** | Full tank on delivery | ₹500 per shift |
| **Standby** | Backup generator on-site | ₹1,000 per day |
| **Extra Shift Ready** | Quick availability for extension | Free |

---

## Data Model

### Frontend Interface
```typescript
interface DateBooking {
  id: string;
  date: Date;
  generators: GeneratorBooking[];
}

interface GeneratorBooking {
  id: string;
  generatorType: string;     // '5kva', '25kva', etc.
  quantity: number;          // How many units
  location: string;          // Delivery address
  numberOfShifts: number;    // 1-4
  startTime: string;         // "09:00"
  endTime: string;           // Auto-calculated
  standbyGenerator: boolean;
  extraShiftReady: boolean;
  includeTransport: boolean;
  includeFuel: boolean;
}
```

### Backend Schema Mapping

```
Frontend                    Backend
────────────────────────    ────────────────────────
DateBooking[]           →   booking_dates[]
  └── generators[]      →     └── booking_items[]
                            
generatorType           →   product_id + snapshot fields
quantity                →   (multiple booking_items)
location                →   delivery_location
numberOfShifts          →   number_of_shifts
startTime/endTime       →   shift_start_time/shift_end_time
standbyGenerator        →   has_standby_generator
includeTransport        →   include_transport
includeFuel             →   include_fuel
```

---

## Validation Rules

1. **Minimum 1 date** must be selected
2. **Minimum 1 generator** per date
3. **Location required** for each generator
4. **Start time** must be in future
5. **Quantity** must be ≥ 1
6. **Shifts** must be 1-4

---

## Cost Calculation Example

**Booking:**
- Date: January 10, 2026
- 2× 62kVA generators, 2 shifts each, with transport and fuel

**Calculation:**
```
Generator Cost:  2 × ₹2,500 × 2 shifts = ₹10,000
Transport:       2 × ₹800              = ₹1,600
Fuel:            2 × ₹500 × 2 shifts   = ₹2,000
─────────────────────────────────────────────────
Subtotal:                              = ₹13,600
Tax (18%):                             = ₹2,448
─────────────────────────────────────────────────
TOTAL:                                 = ₹16,048
```
