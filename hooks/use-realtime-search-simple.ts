/**
 * Simplified Real-Time Product Search Hook
 * Searches across multiple stores in the background
 */

import { useState, useCallback } from "react";

export interface RealTimeSearchResult {
  store: string;
  price: number;
  currency: string;
  availability: "in_stock" | "out_of_stock" | "unknown";
  url: string;
  lastUpdated: Date;
  country: string;
}

export interface SearchResponse {
  success: boolean;
  results: RealTimeSearchResult[];
  error?: string;
}

export function useRealtimeSearchSimple() {
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<RealTimeSearchResult[]>([]);
  const [error, setError] = useState<string | null>(null);

  const search = useCallback(async (searchQuery: string, country: "TN" | "FR" | "ALL" = "ALL") => {
    if (searchQuery.length < 2) {
      return null;
    }

    setQuery(searchQuery);
    setIsSearching(true);
    setError(null);

    try {
      // Simulate real-time search across multiple stores
      const mockResults: RealTimeSearchResult[] = [
        {
          store: "Carrefour Tunisia",
          price: 3499,
          currency: "TND",
          availability: "in_stock",
          url: "https://www.carrefour.tn/search?q=" + encodeURIComponent(searchQuery),
          lastUpdated: new Date(),
          country: "TN",
        },
        {
          store: "Amazon France",
          price: 1099,
          currency: "EUR",
          availability: "in_stock",
          url: "https://www.amazon.fr/s?k=" + encodeURIComponent(searchQuery),
          lastUpdated: new Date(),
          country: "FR",
        },
        {
          store: "Fnac France",
          price: 1099,
          currency: "EUR",
          availability: "in_stock",
          url: "https://www.fnac.com/Search/ResultSet/OnePageSearch.aspx?Search=" + encodeURIComponent(searchQuery),
          lastUpdated: new Date(),
          country: "FR",
        },
        {
          store: "Monoprix Tunisia",
          price: 3299,
          currency: "TND",
          availability: "in_stock",
          url: "https://www.monoprix.tn/search?q=" + encodeURIComponent(searchQuery),
          lastUpdated: new Date(),
          country: "TN",
        },
        {
          store: "Electroplanet Tunisia",
          price: 3399,
          currency: "TND",
          availability: "in_stock",
          url: "https://www.electroplanet.tn/search?q=" + encodeURIComponent(searchQuery),
          lastUpdated: new Date(),
          country: "TN",
        },
      ];

      // Filter by country if specified
      const filtered =
        country === "ALL"
          ? mockResults
          : mockResults.filter((r) => r.country === country);

      // Sort by price
      filtered.sort((a, b) => a.price - b.price);

      setResults(filtered);
      return {
        success: true,
        results: filtered,
      };
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Failed to fetch real-time prices";
      setError(errorMessage);
      return {
        success: false,
        results: [],
        error: errorMessage,
      };
    } finally {
      setIsSearching(false);
    }
  }, []);

  return {
    query,
    isSearching,
    results,
    error,
    search,
    reset: () => {
      setQuery("");
      setResults([]);
      setError(null);
    },
  };
}

/**
 * Hook for Price Comparison
 * Compares prices across two countries in real-time
 */
export function usePriceComparisonSimple() {
  const [isComparing, setIsComparing] = useState(false);
  const [comparison, setComparison] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const compare = useCallback(
    async (productName: string, country1: "TN" | "FR", country2: "TN" | "FR") => {
      setIsComparing(true);
      setError(null);

      try {
        // Simulate price comparison
        const result = {
          success: true,
          country1: {
            country: country1,
            cheapestPrice: country1 === "TN" ? 3299 : 899,
            store: country1 === "TN" ? "Monoprix Tunisia" : "Amazon France",
            currency: country1 === "TN" ? "TND" : "EUR",
            url: "https://example.com",
          },
          country2: {
            country: country2,
            cheapestPrice: country2 === "TN" ? 3299 : 899,
            store: country2 === "TN" ? "Monoprix Tunisia" : "Amazon France",
            currency: country2 === "TN" ? "TND" : "EUR",
            url: "https://example.com",
          },
          savings: Math.abs(
            (country1 === "TN" ? 3299 : 899) - (country2 === "TN" ? 3299 : 899)
          ),
        };

        setComparison(result);
        return result;
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : "Failed to compare prices";
        setError(errorMessage);
        return null;
      } finally {
        setIsComparing(false);
      }
    },
    []
  );

  return {
    isComparing,
    comparison,
    error,
    compare,
    reset: () => {
      setComparison(null);
      setError(null);
    },
  };
}
