import { int, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

// Products table
export const products = mysqlTable("products", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  brand: varchar("brand", { length: 255 }),
  category: varchar("category", { length: 64 }).notNull(),
  barcode: varchar("barcode", { length: 64 }).unique(),
  specs: text("specs"),
  chipsetOrigin: varchar("chipsetOrigin", { length: 255 }),
  manufactureCountry: varchar("manufactureCountry", { length: 255 }),
  assemblyCountry: varchar("assemblyCountry", { length: 255 }),
  hsCode: varchar("hsCode", { length: 20 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Product = typeof products.$inferSelect;
export type InsertProduct = typeof products.$inferInsert;

// Stores table
export const stores = mysqlTable("stores", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  countryId: varchar("countryId", { length: 36 }).notNull(),
  city: varchar("city", { length: 255 }),
  type: mysqlEnum("type", ["online", "retail", "marketplace"]).notNull(),
  url: varchar("url", { length: 512 }),
  supportsDelivery: int("supportsDelivery").default(0).notNull(),
  deliveryFeesPolicy: text("deliveryFeesPolicy"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Store = typeof stores.$inferSelect;
export type InsertStore = typeof stores.$inferInsert;

// Countries table
export const countries = mysqlTable("countries", {
  id: varchar("id", { length: 36 }).primaryKey(),
  name: varchar("name", { length: 255 }).notNull(),
  iso2: varchar("iso2", { length: 2 }).unique().notNull(),
  currency: varchar("currency", { length: 10 }).notNull(),
  timezone: varchar("timezone", { length: 64 }),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type Country = typeof countries.$inferSelect;
export type InsertCountry = typeof countries.$inferInsert;

// Price entries table
export const priceEntries = mysqlTable("priceEntries", {
  id: varchar("id", { length: 36 }).primaryKey(),
  productId: varchar("productId", { length: 36 }).notNull(),
  storeId: varchar("storeId", { length: 36 }).notNull(),
  countryId: varchar("countryId", { length: 36 }).notNull(),
  price: int("price").notNull(),
  currency: varchar("currency", { length: 10 }).notNull(),
  inStock: int("inStock").default(1).notNull(),
  deliveryFee: int("deliveryFee"),
  warranty: varchar("warranty", { length: 255 }),
  promoLabel: varchar("promoLabel", { length: 255 }),
  collectedAt: timestamp("collectedAt").defaultNow().notNull(),
  source: mysqlEnum("source", ["scraper", "api", "user"]).notNull(),
  qualityScore: int("qualityScore").default(50).notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type PriceEntry = typeof priceEntries.$inferSelect;
export type InsertPriceEntry = typeof priceEntries.$inferInsert;

// Alerts table
export const alerts = mysqlTable("alerts", {
  id: varchar("id", { length: 36 }).primaryKey(),
  userId: int("userId").notNull(),
  productId: varchar("productId", { length: 36 }).notNull(),
  targetPrice: int("targetPrice").notNull(),
  countries: text("countries").notNull(),
  stores: text("stores"),
  active: int("active").default(1).notNull(),
  lastTriggeredAt: timestamp("lastTriggeredAt"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type Alert = typeof alerts.$inferSelect;
export type InsertAlert = typeof alerts.$inferInsert;

// Wishlist table
export const wishlistItems = mysqlTable("wishlistItems", {
  id: varchar("id", { length: 36 }).primaryKey(),
  userId: int("userId").notNull(),
  productId: varchar("productId", { length: 36 }).notNull(),
  notes: text("notes"),
  addedAt: timestamp("addedAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type WishlistItem = typeof wishlistItems.$inferSelect;
export type InsertWishlistItem = typeof wishlistItems.$inferInsert;

// Crowdsourced prices table
export const crowdsourcedPrices = mysqlTable("crowdsourcedPrices", {
  id: varchar("id", { length: 36 }).primaryKey(),
  userId: int("userId").notNull(),
  productId: varchar("productId", { length: 36 }).notNull(),
  storeId: varchar("storeId", { length: 36 }).notNull(),
  price: int("price").notNull(),
  currency: varchar("currency", { length: 10 }).notNull(),
  inStock: int("inStock").default(1).notNull(),
  photoUrl: varchar("photoUrl", { length: 512 }),
  trustScore: int("trustScore").default(50).notNull(),
  status: mysqlEnum("status", ["pending", "approved", "rejected"]).default("pending").notNull(),
  rejectionReason: text("rejectionReason"),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type CrowdsourcedPrice = typeof crowdsourcedPrices.$inferSelect;
export type InsertCrowdsourcedPrice = typeof crowdsourcedPrices.$inferInsert;

// Currency rates table
export const currencyRates = mysqlTable("currencyRates", {
  id: varchar("id", { length: 36 }).primaryKey(),
  base: varchar("base", { length: 10 }).notNull(),
  quote: varchar("quote", { length: 10 }).notNull(),
  rate: text("rate").notNull(),
  source: varchar("source", { length: 64 }).notNull(),
  collectedAt: timestamp("collectedAt").defaultNow().notNull(),
  expiresAt: timestamp("expiresAt").notNull(),
});

export type CurrencyRate = typeof currencyRates.$inferSelect;
export type InsertCurrencyRate = typeof currencyRates.$inferInsert;
