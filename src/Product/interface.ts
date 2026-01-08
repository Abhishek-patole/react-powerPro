/**
 * Product Feature Interfaces
 *
 * TypeScript interface definitions for the product (generator) feature.
 */

import type { Product, NewProduct } from './product.schema';
import type { ProductCategory, NewProductCategory } from './product-categories.schema';
import type { ProductImage, NewProductImage } from './product-images.schema';
import type { ProductSpecification, NewProductSpecification } from './product-specifications.schema';
import type { ProductPricing, NewProductPricing } from './product-pricing.schema';
import type { ProductAvailability, NewProductAvailability } from './product-availability.schema';

// ============================================
// RE-EXPORT SCHEMA TYPES
// ============================================

export type {
    Product,
    NewProduct,
    ProductCategory,
    NewProductCategory,
    ProductImage,
    NewProductImage,
    ProductSpecification,
    NewProductSpecification,
    ProductPricing,
    NewProductPricing,
    ProductAvailability,
    NewProductAvailability,
};

// ============================================
// ENUM TYPES
// ============================================

export type ProductStatus = 'available' | 'rented' | 'maintenance' | 'transit' | 'retired';
export type ProductType = 'portable' | 'standby' | 'industrial' | 'inverter' | 'towable';
export type FuelType = 'diesel' | 'petrol' | 'natural_gas' | 'dual_fuel' | 'lpg';
export type PhaseType = 'single_phase' | 'three_phase';
export type RateType = 'hourly' | 'daily' | 'weekly' | 'monthly';
export type AvailabilityBlockType = 'booked' | 'blocked' | 'maintenance';

// ============================================
// API REQUEST TYPES
// ============================================

export interface CreateProductRequest {
    asset_code: string;
    serial_number?: string;
    slug: string;
    name: string;
    description?: string;
    category_id?: string;
    product_type: ProductType;
    fuel_type: FuelType;
    power_output_kva: number;
    power_output_kw: number;
    phase?: PhaseType;
    frequency_hz?: number;
    voltage?: string;
    fuel_tank_capacity_liters?: number;
    fuel_consumption_per_hour?: number;
    runtime_hours_full_tank?: number;
    noise_level_db?: number;
    weight_kg?: number;
    length_cm?: number;
    width_cm?: number;
    height_cm?: number;
    brand?: string;
    model_number?: string;
    year_of_manufacture?: number;
    warranty_months?: number;
    primary_image_url?: string;
    manual_pdf_url?: string;
    video_url?: string;
    current_location?: string;
    is_featured?: boolean;
    is_active?: boolean;
    meta_title?: string;
    meta_description?: string;
}

export interface UpdateProductRequest extends Partial<CreateProductRequest> {
    id: string;
}

// ============================================
// API RESPONSE TYPES
// ============================================

export interface ProductListResponse {
    data: Product[];
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

export interface ProductDetailResponse {
    product: Product;
    category: ProductCategory | null;
    images: ProductImage[];
    specifications: ProductSpecification[];
    pricing: ProductPricing[];
}

// ============================================
// QUERY FILTER TYPES
// ============================================

export interface ProductFilters {
    category_id?: string;
    product_type?: ProductType;
    status?: ProductStatus;
    fuel_type?: FuelType;
    min_kva?: number;
    max_kva?: number;
    min_price?: number;
    max_price?: number;
    is_featured?: boolean;
    is_active?: boolean;
    search?: string;
}

export interface ProductSortOptions {
    field: 'name' | 'power_output_kva' | 'created_at' | 'daily_rate';
    direction: 'asc' | 'desc';
}

// ============================================
// AVAILABILITY TYPES
// ============================================

export interface AvailabilityCheckRequest {
    product_id: string;
    start_date: Date;
    end_date: Date;
}

export interface AvailabilityCheckResponse {
    is_available: boolean;
    conflicts: ProductAvailability[];
}
