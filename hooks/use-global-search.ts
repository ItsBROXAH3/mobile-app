/**
 * Hook for Global Product Search
 * Searches across all worldwide stores and countries
 */

import { useState, useCallback } from "react";
import { GlobalWebScraper, type GlobalSearchResult } from "@/lib/global-web-scraper";

export function useGlobalSearch() {
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<GlobalSearchResult[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [selectedCountries, setSelectedCountries] = useState<string[]>(
    Object.keys({
      US: true,
      UK: true,
      FR: true,
      DE: true,
      TN: true,
      CN: true,
      JP: true,
      IN: true,
    })
  );

  /**
   * Perform global search
   */
  const search = useCallback(
    async (searchQuery: string, countries?: string[]) => {
      if (searchQuery.length < 2) {
        return null;
      }

      setQuery(searchQuery);
      setIsSearching(true);
      setError(null);

      try {
        const searchCountries = countries || selectedCountries;
        const searchResults = await GlobalWebScraper.searchGlobal(searchQuery, {
          countries: searchCountries,
          maxResults: 100,
        });

        setResults(searchResults);

        return {
          success: true,
          results: searchResults,
          count: searchResults.length,
        };
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Search failed";
        setError(errorMessage);
        return {
          success: false,
          results: [],
          error: errorMessage,
        };
      } finally {
        setIsSearching(false);
      }
    },
    [selectedCountries]
  );

  /**
   * Reset search
   */
  const reset = useCallback(() => {
    setQuery("");
    setResults([]);
    setError(null);
  }, []);

  /**
   * Update selected countries
   */
  const updateCountries = useCallback((countries: string[]) => {
    setSelectedCountries(countries);
  }, []);

  /**
   * Get available countries
   */
  const getAvailableCountries = useCallback(() => {
    return GlobalWebScraper.getAvailableCountries();
  }, []);

  /**
   * Compare prices across countries
   */
  const comparePrices = useCallback(async (productName: string, countries: string[]) => {
    return await GlobalWebScraper.comparePricesGlobal(productName, countries);
  }, []);

  /**
   * Get best price
   */
  const getBestPrice = useCallback(() => {
    if (results.length === 0) return null;
    return results[0];
  }, [results]);

  /**
   * Get price range
   */
  const getPriceRange = useCallback(() => {
    if (results.length === 0) return null;
    const prices = results.map((r) => r.price);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices),
      average: prices.reduce((a, b) => a + b, 0) / prices.length,
    };
  }, [results]);

  /**
   * Group results by country
   */
  const getResultsByCountry = useCallback(() => {
    const grouped: Record<string, GlobalSearchResult[]> = {};
    results.forEach((result) => {
      if (!grouped[result.countryCode]) {
        grouped[result.countryCode] = [];
      }
      grouped[result.countryCode].push(result);
    });
    return grouped;
  }, [results]);

  /**
   * Group results by store
   */
  const getResultsByStore = useCallback(() => {
    const grouped: Record<string, GlobalSearchResult[]> = {};
    results.forEach((result) => {
      if (!grouped[result.store]) {
        grouped[result.store] = [];
      }
      grouped[result.store].push(result);
    });
    return grouped;
  }, [results]);

  return {
    query,
    isSearching,
    results,
    error,
    selectedCountries,
    search,
    reset,
    updateCountries,
    getAvailableCountries,
    comparePrices,
    getBestPrice,
    getPriceRange,
    getResultsByCountry,
    getResultsByStore,
  };
}
