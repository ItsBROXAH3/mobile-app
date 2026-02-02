import { useState, useCallback } from "react";
import { trpc } from "@/lib/trpc";

export function usePriceComparison() {
  const [productA, setProductA] = useState<any>(null);
  const [productB, setProductB] = useState<any>(null);
  const [storeA, setStoreA] = useState<any>(null);
  const [storeB, setStoreB] = useState<any>(null);

  // Use tRPC mutation for comparison
  const comparisonMutation = trpc.comparison.compare.useQuery(
    {
      productIdA: productA?.id || "",
      productIdB: productB?.id || "",
      storeIdA: storeA?.id || "",
      storeIdB: storeB?.id || "",
    },
    {
      enabled: !!(productA && productB && storeA && storeB),
    }
  );

  const handleSelectProductA = useCallback((product: any) => {
    setProductA(product);
  }, []);

  const handleSelectProductB = useCallback((product: any) => {
    setProductB(product);
  }, []);

  const handleSelectStoreA = useCallback((store: any) => {
    setStoreA(store);
  }, []);

  const handleSelectStoreB = useCallback((store: any) => {
    setStoreB(store);
  }, []);

  const handleReset = useCallback(() => {
    setProductA(null);
    setProductB(null);
    setStoreA(null);
    setStoreB(null);
  }, []);

  return {
    productA,
    productB,
    storeA,
    storeB,
    comparison: comparisonMutation.data,
    isLoading: comparisonMutation.isLoading,
    error: comparisonMutation.error,
    handleSelectProductA,
    handleSelectProductB,
    handleSelectStoreA,
    handleSelectStoreB,
    handleReset,
  };
}
