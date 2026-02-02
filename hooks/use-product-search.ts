import { useState, useCallback } from "react";
import { trpc } from "@/lib/trpc";

export interface SearchParams {
  q: string;
  category?: string;
  page?: number;
  limit?: number;
}

export function useProductSearch() {
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  // Use tRPC query for product search
  const { data: searchResults, isLoading, error, refetch } = trpc.products.search.useQuery(
    {
      q: searchQuery,
      category: selectedCategory || undefined,
      page,
      limit: 20,
    },
    {
      enabled: searchQuery.length > 0,
    }
  );

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setPage(1);
  }, []);

  const handleCategoryChange = useCallback((category: string | null) => {
    setSelectedCategory(category);
    setPage(1);
  }, []);

  const handleLoadMore = useCallback(() => {
    setPage((prev) => prev + 1);
  }, []);

  return {
    searchQuery,
    selectedCategory,
    searchResults,
    isLoading,
    error,
    page,
    handleSearch,
    handleCategoryChange,
    handleLoadMore,
    refetch,
  };
}
