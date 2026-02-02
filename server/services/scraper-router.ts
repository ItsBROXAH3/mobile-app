/**
 * tRPC Router for Web Scraper
 * Exposes web scraping functionality to the mobile app
 */

import { router, publicProcedure } from "../_core/trpc";
import { z } from "zod";
import { webScraperService, type ScrapedProduct } from "./web-scraper";

export const scraperRouter = router({
  /**
   * Search for product across all stores in real-time
   */
  searchRealTime: publicProcedure
    .input(
      z.object({
        query: z.string().min(2).max(100),
        country: z.enum(["TN", "FR", "ALL"]).optional().default("ALL"),
      })
    )
    .query(async ({ input }) => {
      try {
        const result = await webScraperService.searchProduct(input.query);

        // Filter by country if specified
        if (input.country !== "ALL") {
          result.prices = result.prices.filter((p) => p.country === input.country);
        }

        return {
          success: true,
          data: result,
          timestamp: new Date(),
        };
      } catch (error) {
        console.error("Real-time search error:", error);
        return {
          success: false,
          error: "Failed to fetch real-time prices",
          data: null,
        };
      }
    }),

  /**
   * Get prices for a specific product
   */
  getPrices: publicProcedure
    .input(
      z.object({
        productName: z.string().min(2).max(100),
        barcode: z.string().optional(),
      })
    )
    .query(async ({ input }) => {
      try {
        const searchQuery = input.barcode || input.productName;
        const result = await webScraperService.searchProduct(searchQuery);

        return {
          success: true,
          prices: result.prices,
          cheapest: result.prices[0] || null,
          mostExpensive: result.prices[result.prices.length - 1] || null,
        };
      } catch (error) {
        console.error("Get prices error:", error);
        return {
          success: false,
          error: "Failed to fetch prices",
          prices: [],
        };
      }
    }),

  /**
   * Compare prices across countries
   */
  comparePrices: publicProcedure
    .input(
      z.object({
        productName: z.string().min(2).max(100),
        country1: z.enum(["TN", "FR"]),
        country2: z.enum(["TN", "FR"]),
      })
    )
    .query(async ({ input }) => {
      try {
        const result = await webScraperService.searchProduct(input.productName);

        const prices1 = result.prices.filter((p) => p.country === input.country1);
        const prices2 = result.prices.filter((p) => p.country === input.country2);

        const cheapest1 = prices1[0];
        const cheapest2 = prices2[0];

        return {
          success: true,
          country1: {
            country: input.country1,
            cheapestPrice: cheapest1?.price || null,
            store: cheapest1?.store || null,
            currency: cheapest1?.currency || null,
            url: cheapest1?.url || null,
          },
          country2: {
            country: input.country2,
            cheapestPrice: cheapest2?.price || null,
            store: cheapest2?.store || null,
            currency: cheapest2?.currency || null,
            url: cheapest2?.url || null,
          },
          savings: cheapest1 && cheapest2 ? Math.abs(cheapest1.price - cheapest2.price) : null,
        };
      } catch (error) {
        console.error("Compare prices error:", error);
        return {
          success: false,
          error: "Failed to compare prices",
        };
      }
    }),

  /**
   * Get cache statistics
   */
  getCacheStats: publicProcedure.query(() => {
    return webScraperService.getCacheStats();
  }),

  /**
   * Clear cache (admin only in production)
   */
  clearCache: publicProcedure.mutation(() => {
    webScraperService.clearCache();
    return { success: true, message: "Cache cleared" };
  }),
});
