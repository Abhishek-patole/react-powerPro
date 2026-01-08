/**
 * Product Feature Enums
 * 
 * Centralized enum definitions for the product (generator rental) feature.
 * Following user/shared patterns.
 */

import { pgEnum } from 'drizzle-orm/pg-core';

// ============================================
// PRODUCT STATUS
// ============================================

/**
 * Product availability status
 * - available: Ready for rent
 * - rented: Currently on rent
 * - maintenance: Under service
 * - transit: Being delivered/picked up
 * - retired: No longer in fleet
 */
export const productStatusEnum = pgEnum('product_status', [
    'available',
    'rented',
    'maintenance',
    'transit',
    'retired',
]);

// ============================================
// PRODUCT TYPE
// ============================================

/**
 * Generator type classification
 * - portable: Small, movable generators
 * - standby: Home backup generators
 * - industrial: Heavy duty industrial generators
 * - inverter: Silent operation generators
 * - towable: Large generators that need towing
 */
export const productTypeEnum = pgEnum('product_type', [
    'portable',
    'standby',
    'industrial',
    'inverter',
    'towable',
]);

// ============================================
// FUEL TYPE
// ============================================

/**
 * Generator fuel type
 */
export const fuelTypeEnum = pgEnum('fuel_type', [
    'diesel',
    'petrol',
    'natural_gas',
    'dual_fuel',
    'lpg',
]);

// ============================================
// PHASE TYPE
// ============================================

/**
 * Electrical phase type
 */
export const phaseTypeEnum = pgEnum('phase_type', [
    'single_phase',
    'three_phase',
]);

// ============================================
// RATE TYPE
// ============================================

/**
 * Rental rate calculation type
 */
export const rateTypeEnum = pgEnum('rate_type', [
    'hourly',
    'daily',
    'weekly',
    'monthly',
]);

// ============================================
// AVAILABILITY BLOCK TYPE
// ============================================

/**
 * Calendar block type for availability
 * - booked: Reserved by a customer booking
 * - blocked: Manually blocked by admin
 * - maintenance: Scheduled for maintenance
 */
export const availabilityBlockTypeEnum = pgEnum('availability_block_type', [
    'booked',
    'blocked',
    'maintenance',
]);
