import { useState, useCallback } from "react";
import { trpc } from "@/lib/trpc";

export function useWishlist() {
  // List wishlist items
  const { data: wishlist, isLoading: wishlistLoading, refetch: refetchWishlist } = trpc.wishlist.list.useQuery();

  // Add to wishlist mutation
  const addMutation = trpc.wishlist.add.useMutation({
    onSuccess: () => {
      refetchWishlist();
    },
  });

  // Remove from wishlist mutation
  const removeMutation = trpc.wishlist.remove.useMutation({
    onSuccess: () => {
      refetchWishlist();
    },
  });

  const handleAddToWishlist = useCallback(
    async (productId: string) => {
      try {
        await addMutation.mutateAsync({ productId });
        return true;
      } catch (error) {
        console.error("Failed to add to wishlist:", error);
        return false;
      }
    },
    [addMutation]
  );

  const handleRemoveFromWishlist = useCallback(
    async (itemId: string) => {
      try {
        await removeMutation.mutateAsync({ id: itemId });
        return true;
      } catch (error) {
        console.error("Failed to remove from wishlist:", error);
        return false;
      }
    },
    [removeMutation]
  );

  const isInWishlist = useCallback(
    (productId: string) => {
      return wishlist?.some((item) => item.productId === productId) || false;
    },
    [wishlist]
  );

  return {
    wishlist,
    wishlistLoading,
    handleAddToWishlist,
    handleRemoveFromWishlist,
    isInWishlist,
    refetchWishlist,
  };
}
