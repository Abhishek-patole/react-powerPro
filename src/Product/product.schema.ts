/**
 * Products Schema (Generator Rental)
 *
 * Core entity for generator rental business.
 * Follows user.schema.ts patterns for consistency.
 *
 * Features:
 * - Generator identification (asset_code, serial_number, slug)
 * - Technical specifications (power, fuel, dimensions)
 * - Maintenance tracking (service dates, runtime hours)
 * - Operator assignment
 * - SEO fields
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
import { employees } from '../../employee/shared/employees.schema';
import {
    productStatusEnum,
    productTypeEnum,
    fuelTypeEnum,
    phaseTypeEnum,
} from './enums';
import { productCategories } from './product-categories.schema';

// ============================================
// PRODUCTS TABLE (Generators)
// ============================================

export const products = pgTable(
    'products',
    {
        // ==========================================
        // Identity
        // ==========================================
        id: uuid('id').primaryKey().defaultRandom(),
        asset_code: varchar('asset_code', { length: 50 }).unique().notNull(), // GEN-001
        serial_number: varchar('serial_number', { length: 100 }).unique(), // Manufacturer serial
        slug: varchar('slug', { length: 255 }).unique().notNull(), // URL-friendly

        // ==========================================
        // Basic Info
        // ==========================================
        name: varchar('name', { length: 255 }).notNull(), // "5KVA Portable Generator"
        description: text('description'),

        // ==========================================
        // Classification
        // ==========================================
        category_id: uuid('category_id').references(() => productCategories.id, {
            onDelete: 'set null',
        }),
        product_type: productTypeEnum('product_type').notNull(),
        status: productStatusEnum('status').default('available').notNull(),
        fuel_type: fuelTypeEnum('fuel_type').notNull(),

        // ==========================================
        // Technical Specifications
        // ==========================================
        power_output_kva: decimal('power_output_kva', {
            precision: 10,
            scale: 2,
        }).notNull(),
        power_output_kw: decimal('power_output_kw', {
            precision: 10,
            scale: 2,
        }).notNull(),
        phase: phaseTypeEnum('phase'),
        frequency_hz: decimal('frequency_hz', { precision: 5, scale: 1 }), // 50.0
        voltage: varchar('voltage', { length: 50 }), // "220V / 380V"

        // ==========================================
        // Fuel & Consumption
        // ==========================================
        fuel_tank_capacity_liters: decimal('fuel_tank_capacity_liters', {
            precision: 8,
            scale: 2,
        }),
        fuel_consumption_per_hour: decimal('fuel_consumption_per_hour', {
            precision: 6,
            scale: 2,
        }), // L/hr
        runtime_hours_full_tank: decimal('runtime_hours_full_tank', {
            precision: 6,
            scale: 1,
        }),

        // ==========================================
        // Physical Properties
        // ==========================================
        noise_level_db: decimal('noise_level_db', { precision: 5, scale: 1 }),
        weight_kg: decimal('weight_kg', { precision: 8, scale: 2 }),
        length_cm: decimal('length_cm', { precision: 8, scale: 2 }),
        width_cm: decimal('width_cm', { precision: 8, scale: 2 }),
        height_cm: decimal('height_cm', { precision: 8, scale: 2 }),

        // ==========================================
        // Brand & Model
        // ==========================================
        brand: varchar('brand', { length: 100 }),
        model_number: varchar('model_number', { length: 100 }),
        year_of_manufacture: integer('year_of_manufacture'),
        warranty_months: integer('warranty_months'),

        // ==========================================
        // Media
        // ==========================================
        primary_image_url: text('primary_image_url'),
        manual_pdf_url: text('manual_pdf_url'),
        video_url: text('video_url'),

        // ==========================================
        // Location & Assignment
        // ==========================================
        current_location: varchar('current_location', { length: 255 }),
        // Assigned operator is an employee (no login)
        assigned_operator_id: uuid('assigned_operator_id').references(
            () => employees.id,
            { onDelete: 'set null' }
        ),

        // ==========================================
        // Maintenance Tracking
        // ==========================================
        last_service_date: timestamp('last_service_date'),
        next_service_due: timestamp('next_service_due'),
        total_runtime_hours: decimal('total_runtime_hours', {
            precision: 10,
            scale: 1,
        }).default('0'),

        // ==========================================
        // Display Flags
        // ==========================================
        is_featured: boolean('is_featured').default(false).notNull(),
        is_active: boolean('is_active').default(true).notNull(),

        // ==========================================
        // SEO
        // ==========================================
        meta_title: varchar('meta_title', { length: 255 }),
        meta_description: text('meta_description'),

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
        assetCodeIdx: index('products_asset_code_idx').on(table.asset_code),
        slugIdx: index('products_slug_idx').on(table.slug),

        // Filtering
        statusIsDeletedIdx: index('products_status_is_deleted_idx').on(
            table.status,
            table.is_deleted
        ),
        categoryIdx: index('products_category_idx').on(
            table.category_id,
            table.is_deleted
        ),
        productTypeIdx: index('products_type_idx').on(
            table.product_type,
            table.is_deleted
        ),

        // Range queries
        powerOutputIdx: index('products_power_output_idx').on(
            table.power_output_kva
        ),

        // Homepage featured
        featuredActiveIdx: index('products_featured_active_idx').on(
            table.is_featured,
            table.is_active,
            table.is_deleted
        ),

        // Sorting/pagination
        createdAtIdx: index('products_created_at_idx').on(table.created_at),
    })
);

// Export types for TypeScript
export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
