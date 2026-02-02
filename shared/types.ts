/**
 * Unified type exports
 * Import shared types from this single entry point.
 */

export type * from "../drizzle/schema";
export * from "./_core/errors";

// PriceCheck Custom Types
export type ProductCategory =
  | "groceries"
  | "electronics"
  | "cosmetics"
  | "appliances"
  | "pharma"
  | "tools"
  | "beauty"
  | "other";

export type StoreType = "online" | "retail" | "marketplace";
export type PriceSource = "scraper" | "api" | "user";

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: ProductCategory;
  barcode: string;
  specs: Record<string, string>;
  chipsetOrigin?: string;
  manufactureCountry?: string;
  assemblyCountry?: string;
  hsCode?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Store {
  id: string;
  name: string;
  countryId: string;
  city: string;
  type: StoreType;
  url: string;
  supportsDelivery: boolean;
  deliveryFeesPolicy?: Record<string, number>;
}

export interface Country {
  id: string;
  name: string;
  iso2: string;
  currency: string;
  timezone: string;
}

export interface PriceEntry {
  id: string;
  productId: string;
  storeId: string;
  countryId: string;
  price: number;
  currency: string;
  inStock: boolean;
  deliveryFee?: number;
  warranty?: string;
  promoLabel?: string;
  collectedAt: Date;
  source: PriceSource;
  qualityScore: number;
}

export interface CurrencyRate {
  base: string;
  quote: string;
  rate: number;
  source: string;
  collectedAt: Date;
}

export interface Alert {
  id: string;
  userId: number;
  productId: string;
  targetPrice: number;
  countries: string[];
  stores: string[];
  active: boolean;
  lastTriggeredAt?: Date;
  createdAt: Date;
}

export interface WishlistItem {
  id: string;
  userId: number;
  productId: string;
  addedAt: Date;
  notes?: string;
}

export interface ComparisonResult {
  productId: string;
  productA: {
    product: Product;
    store: Store;
    country: Country;
    price: number;
    currency: string;
    normalizedPrice: number;
    inStock: boolean;
  };
  productB: {
    product: Product;
    store: Store;
    country: Country;
    price: number;
    currency: string;
    normalizedPrice: number;
    inStock: boolean;
  };
  importCosts?: {
    duty: number;
    vat: number;
    shipping: number;
    handling: number;
    total: number;
  };
  difference: {
    amount: number;
    currency: string;
    percent: number;
  };
  cheaper: "A" | "B";
}

export interface SearchQuery {
  q: string;
  category?: ProductCategory;
  brand?: string;
  country?: string;
  page?: number;
  limit?: number;
}

export interface SearchResult {
  products: Product[];
  total: number;
  page: number;
  hasMore: boolean;
}
