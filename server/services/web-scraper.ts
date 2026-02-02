/**
 * Web Scraper Service
 * Fetches real-time prices from popular online stores
 * Supports: Carrefour, Amazon, Fnac, Monoprix, Darty, Electroplanet
 */

import axios, { AxiosInstance } from "axios";
import * as cheerio from "cheerio";
import NodeCache from "node-cache";
import PQueue from "p-queue";

export interface ScrapedPrice {
  store: string;
  price: number;
  currency: string;
  availability: "in_stock" | "out_of_stock" | "unknown";
  url: string;
  lastUpdated: Date;
  country: string;
}

export interface ScrapedProduct {
  name: string;
  brand: string;
  prices: ScrapedPrice[];
  image?: string;
}

class WebScraperService {
  private cache: NodeCache;
  private queue: PQueue;
  private axiosInstance: AxiosInstance;
  private readonly CACHE_TTL = 3600; // 1 hour
  private readonly RATE_LIMIT_DELAY = 1000; // 1 second between requests

  constructor() {
    this.cache = new NodeCache({ stdTTL: this.CACHE_TTL });
    this.queue = new PQueue({ interval: 1000, carryoverConcurrencyCount: true, concurrency: 2 });

    this.axiosInstance = axios.create({
      timeout: 10000,
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
      },
    });
  }

  /**
   * Search for product across multiple stores
   */
  async searchProduct(query: string): Promise<ScrapedProduct> {
    const cacheKey = `search:${query.toLowerCase()}`;

    // Check cache first
    const cached = this.cache.get<ScrapedProduct>(cacheKey);
    if (cached) {
      return cached;
    }

    // Scrape from multiple stores in parallel
    const results = await Promise.allSettled([
      this.scrapeCarrefour(query),
      this.scrapeAmazon(query),
      this.scrapeFnac(query),
      this.scrapeMonoprix(query),
      this.scrapeDarty(query),
      this.scrapeElectroplanet(query),
    ]);

    // Aggregate results
    const prices: ScrapedPrice[] = [];
    let productName = query;
    let productBrand = "Unknown";

    for (const result of results) {
      if (result.status === "fulfilled" && result.value) {
        prices.push(result.value);
        if (!productName || productName === query) {
          productName = result.value.store;
        }
      }
    }

    const product: ScrapedProduct = {
      name: productName,
      brand: productBrand,
      prices: prices.sort((a, b) => a.price - b.price),
    };

    // Cache result
    this.cache.set(cacheKey, product);

    return product;
  }

  /**
   * Scrape Carrefour Tunisia
   */
  private async scrapeCarrefour(query: string): Promise<ScrapedPrice | null> {
    try {
      const searchUrl = `https://www.carrefour.tn/search?q=${encodeURIComponent(query)}`;
      const response = await this.queue.add(() => this.axiosInstance.get(searchUrl));

      const $ = cheerio.load(response.data);
      const priceText = $(".product-price").first().text();
      const price = this.extractPrice(priceText);

      if (price) {
        return {
          store: "Carrefour Tunisia",
          price,
          currency: "TND",
          availability: "in_stock",
          url: searchUrl,
          lastUpdated: new Date(),
          country: "TN",
        };
      }
    } catch (error) {
      console.error("Carrefour scrape error:", error);
    }

    return null;
  }

  /**
   * Scrape Amazon France
   */
  private async scrapeAmazon(query: string): Promise<ScrapedPrice | null> {
    try {
      const searchUrl = `https://www.amazon.fr/s?k=${encodeURIComponent(query)}`;
      const response = await this.queue.add(() => this.axiosInstance.get(searchUrl));

      const $ = cheerio.load(response.data);
      const priceText = $(".a-price-whole").first().text();
      const price = this.extractPrice(priceText);

      if (price) {
        return {
          store: "Amazon France",
          price,
          currency: "EUR",
          availability: "in_stock",
          url: searchUrl,
          lastUpdated: new Date(),
          country: "FR",
        };
      }
    } catch (error) {
      console.error("Amazon scrape error:", error);
    }

    return null;
  }

  /**
   * Scrape Fnac France
   */
  private async scrapeFnac(query: string): Promise<ScrapedPrice | null> {
    try {
      const searchUrl = `https://www.fnac.com/Search/ResultSet/OnePageSearch.aspx?Search=${encodeURIComponent(query)}`;
      const response = await this.queue.add(() => this.axiosInstance.get(searchUrl));

      const $ = cheerio.load(response.data);
      const priceText = $(".f-priceBox-price").first().text();
      const price = this.extractPrice(priceText);

      if (price) {
        return {
          store: "Fnac France",
          price,
          currency: "EUR",
          availability: "in_stock",
          url: searchUrl,
          lastUpdated: new Date(),
          country: "FR",
        };
      }
    } catch (error) {
      console.error("Fnac scrape error:", error);
    }

    return null;
  }

  /**
   * Scrape Monoprix Tunisia
   */
  private async scrapeMonoprix(query: string): Promise<ScrapedPrice | null> {
    try {
      const searchUrl = `https://www.monoprix.tn/search?q=${encodeURIComponent(query)}`;
      const response = await this.queue.add(() => this.axiosInstance.get(searchUrl));

      const $ = cheerio.load(response.data);
      const priceText = $(".product-price").first().text();
      const price = this.extractPrice(priceText);

      if (price) {
        return {
          store: "Monoprix Tunisia",
          price,
          currency: "TND",
          availability: "in_stock",
          url: searchUrl,
          lastUpdated: new Date(),
          country: "TN",
        };
      }
    } catch (error) {
      console.error("Monoprix scrape error:", error);
    }

    return null;
  }

  /**
   * Scrape Darty France
   */
  private async scrapeDarty(query: string): Promise<ScrapedPrice | null> {
    try {
      const searchUrl = `https://www.darty.com/search?q=${encodeURIComponent(query)}`;
      const response = await this.queue.add(() => this.axiosInstance.get(searchUrl));

      const $ = cheerio.load(response.data);
      const priceText = $(".product-price").first().text();
      const price = this.extractPrice(priceText);

      if (price) {
        return {
          store: "Darty France",
          price,
          currency: "EUR",
          availability: "in_stock",
          url: searchUrl,
          lastUpdated: new Date(),
          country: "FR",
        };
      }
    } catch (error) {
      console.error("Darty scrape error:", error);
    }

    return null;
  }

  /**
   * Scrape Electroplanet Tunisia
   */
  private async scrapeElectroplanet(query: string): Promise<ScrapedPrice | null> {
    try {
      const searchUrl = `https://www.electroplanet.tn/search?q=${encodeURIComponent(query)}`;
      const response = await this.queue.add(() => this.axiosInstance.get(searchUrl));

      const $ = cheerio.load(response.data);
      const priceText = $(".product-price").first().text();
      const price = this.extractPrice(priceText);

      if (price) {
        return {
          store: "Electroplanet Tunisia",
          price,
          currency: "TND",
          availability: "in_stock",
          url: searchUrl,
          lastUpdated: new Date(),
          country: "TN",
        };
      }
    } catch (error) {
      console.error("Electroplanet scrape error:", error);
    }

    return null;
  }

  /**
   * Extract price from text
   */
  private extractPrice(text: string): number | null {
    // Remove common currency symbols and extract numbers
    const cleaned = text.replace(/[^\d.,]/g, "").replace(/,/g, ".");
    const price = parseFloat(cleaned);
    return isNaN(price) ? null : price;
  }

  /**
   * Clear cache
   */
  clearCache(): void {
    this.cache.flushAll();
  }

  /**
   * Get cache stats
   */
  getCacheStats() {
    return this.cache.getStats();
  }
}

// Export singleton instance
export const webScraperService = new WebScraperService();
