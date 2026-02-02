/**
 * Hook for Real-Time Product Search
 * Searches across multiple stores in the background
 */

import { useState, useCallback } from "react";
import { trpc } from "@/lib/trpc";

export interface RealTimeSearchResult {
  store: string;
  price: number;
  currency: string;
  availability: "in_stock" | "out_of_stock" | "unknown";
  url: string;
  lastUpdated: Date;
  country: string;
}

export function useRealtimeSearch() {
  const [query, setQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);

  // Use tRPC query for real-time search
  const searchMutation = trpc.scraper.searchRealTime.useQuery(
    { query: query, country: "ALL" },
    { enabled: false }
  );

  const search = useCallback(
    async (searchQuery: string, country: "TN" | "FR" | "ALL" = "ALL") => {
      if (searchQuery.length < 2) {
        return null;
      }

      setQuery(searchQuery);
      const result = await searchMutation.mutateAsync({
        query: searchQuery,
        country,
      });

      return result;
    },
    [searchMutation]
  );

  return {
    query,
    isSearching,
    results: searchMutation.data?.data?.prices || [],
    error: searchMutation.error,
    search,
    reset: () => {
      setQuery("");
      searchMutation.reset();
    },
  };
}

/**
 * Hook for Price Comparison
 * Compares prices across two countries in real-time
 */
export function usePriceComparison() {
  const [isComparing, setIsComparing] = useState(false);

  const compareMutation = trpc.scraper.comparePrices.useQuery(
    { productName: "", country1: "TN", country2: "FR" },
    { enabled: false }
  );

  const compare = useCallback(
    async (productName: string, country1: "TN" | "FR", country2: "TN" | "FR") => {
      setIsComparing(true);
      try {
        const result = await compareMutation.refetch();
        return result.data;
      } finally {
        setIsComparing(false);
      }
    },
    [compareMutation]
  );

  return {
    isComparing,
    comparison: compareMutation.data,
    error: compareMutation.error,
    compare,
    reset: () => {
      compareMutation.reset();
    },
  };
}
