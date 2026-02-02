/**
 * Price History Service
 * Tracks price changes over time for products and stores
 */

import AsyncStorage from "@react-native-async-storage/async-storage";

export interface PriceHistoryEntry {
  productName: string;
  store: string;
  price: number;
  currency: string;
  country: string;
  timestamp: number; // Unix timestamp
  availability: "in_stock" | "out_of_stock" | "unknown";
}

export interface PriceStats {
  productName: string;
  store: string;
  currentPrice: number;
  lowestPrice: number;
  highestPrice: number;
  averagePrice: number;
  priceChange: number; // percentage
  daysTracked: number;
  lastUpdated: number;
}

const STORAGE_KEY = "pricecheck_price_history";
const MAX_HISTORY_ENTRIES = 10000; // Limit storage

export class PriceHistoryService {
  /**
   * Add a price entry to history
   */
  static async addPriceEntry(entry: PriceHistoryEntry): Promise<void> {
    try {
      const history = await this.getHistory();
      history.push(entry);

      // Keep only recent entries if exceeding limit
      if (history.length > MAX_HISTORY_ENTRIES) {
        history.splice(0, history.length - MAX_HISTORY_ENTRIES);
      }

      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch (error) {
      console.error("Failed to add price entry:", error);
    }
  }

  /**
   * Get all price history
   */
  static async getHistory(): Promise<PriceHistoryEntry[]> {
    try {
      const data = await AsyncStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error("Failed to get price history:", error);
      return [];
    }
  }

  /**
   * Get price history for a specific product
   */
  static async getProductHistory(productName: string): Promise<PriceHistoryEntry[]> {
    const history = await this.getHistory();
    return history.filter((entry) =>
      entry.productName.toLowerCase().includes(productName.toLowerCase())
    );
  }

  /**
   * Get price history for a specific store
   */
  static async getStoreHistory(store: string): Promise<PriceHistoryEntry[]> {
    const history = await this.getHistory();
    return history.filter((entry) => entry.store === store);
  }

  /**
   * Get price statistics for a product at a store
   */
  static async getPriceStats(productName: string, store: string): Promise<PriceStats | null> {
    const history = await this.getHistory();
    const entries = history.filter(
      (entry) =>
        entry.productName.toLowerCase() === productName.toLowerCase() &&
        entry.store === store
    );

    if (entries.length === 0) return null;

    const prices = entries.map((e) => e.price);
    const currentPrice = entries[entries.length - 1].price;
    const lowestPrice = Math.min(...prices);
    const highestPrice = Math.max(...prices);
    const averagePrice = prices.reduce((a, b) => a + b, 0) / prices.length;
    const firstEntry = entries[0];
    const lastEntry = entries[entries.length - 1];
    const priceChange = ((currentPrice - firstEntry.price) / firstEntry.price) * 100;
    const daysTracked = Math.ceil(
      (lastEntry.timestamp - firstEntry.timestamp) / (1000 * 60 * 60 * 24)
    );

    return {
      productName,
      store,
      currentPrice,
      lowestPrice,
      highestPrice,
      averagePrice,
      priceChange,
      daysTracked,
      lastUpdated: lastEntry.timestamp,
    };
  }

  /**
   * Get price trend for a product (last 30 days)
   */
  static async getPriceTrend(
    productName: string,
    store: string,
    days: number = 30
  ): Promise<PriceHistoryEntry[]> {
    const history = await this.getHistory();
    const cutoffTime = Date.now() - days * 24 * 60 * 60 * 1000;

    return history.filter(
      (entry) =>
        entry.productName.toLowerCase() === productName.toLowerCase() &&
        entry.store === store &&
        entry.timestamp >= cutoffTime
    );
  }

  /**
   * Detect price drops
   */
  static async detectPriceDrops(
    productName: string,
    store: string,
    dropPercentage: number = 10
  ): Promise<{ dropped: boolean; previousPrice: number; currentPrice: number; dropAmount: number }> {
    const history = await this.getHistory();
    const entries = history
      .filter(
        (entry) =>
          entry.productName.toLowerCase() === productName.toLowerCase() &&
          entry.store === store
      )
      .sort((a, b) => a.timestamp - b.timestamp);

    if (entries.length < 2) {
      return { dropped: false, previousPrice: 0, currentPrice: 0, dropAmount: 0 };
    }

    const previousPrice = entries[entries.length - 2].price;
    const currentPrice = entries[entries.length - 1].price;
    const percentageDrop = ((previousPrice - currentPrice) / previousPrice) * 100;
    const dropped = percentageDrop >= dropPercentage;

    return {
      dropped,
      previousPrice,
      currentPrice,
      dropAmount: previousPrice - currentPrice,
    };
  }

  /**
   * Clear old entries (older than specified days)
   */
  static async clearOldEntries(olderThanDays: number = 90): Promise<void> {
    try {
      const history = await this.getHistory();
      const cutoffTime = Date.now() - olderThanDays * 24 * 60 * 60 * 1000;
      const filtered = history.filter((entry) => entry.timestamp >= cutoffTime);

      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
    } catch (error) {
      console.error("Failed to clear old entries:", error);
    }
  }

  /**
   * Clear all price history
   */
  static async clearAll(): Promise<void> {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error("Failed to clear price history:", error);
    }
  }

  /**
   * Get storage stats
   */
  static async getStorageStats(): Promise<{ entries: number; oldestEntry: number; newestEntry: number }> {
    const history = await this.getHistory();
    if (history.length === 0) {
      return { entries: 0, oldestEntry: 0, newestEntry: 0 };
    }

    const timestamps = history.map((e) => e.timestamp);
    return {
      entries: history.length,
      oldestEntry: Math.min(...timestamps),
      newestEntry: Math.max(...timestamps),
    };
  }
}
