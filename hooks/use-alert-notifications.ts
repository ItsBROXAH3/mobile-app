import { useMutation, useQuery } from "@tanstack/react-query";
import { trpc } from "@/lib/trpc";
import { notificationsService } from "@/lib/notifications-service";
import { useState, useEffect } from "react";

export interface CreateAlertInput {
  productId: string;
  targetPrice: number;
  countries: string[];
  stores?: string[];
}

export function useAlertNotifications() {
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const initNotifications = async () => {
      try {
        await notificationsService.initialize();
        setIsInitialized(true);
      } catch (error) {
        console.error("Failed to initialize notifications:", error);
      }
    };

    initNotifications();
  }, []);

  const alertsQuery = trpc.alerts.list.useQuery(undefined, {
    enabled: isInitialized,
  });

  const createAlertMutation = useMutation({
    mutationFn: async (input: CreateAlertInput) => {
      const result = trpc.alerts.create.useMutation();
      return result;
    },
    onSuccess: async () => {
      alertsQuery.refetch();
    },
  });

  const deleteAlertMutation = useMutation({
    mutationFn: async (alertId: string) => {
      const result = trpc.alerts.delete.useMutation();
      return result;
    },
    onSuccess: () => {
      alertsQuery.refetch();
    },
  });

  const checkPriceDrops = async (
    productId: string,
    currentPrice: number,
    currency: string,
    productName: string,
  ) => {
    if (!alertsQuery.data) return;

    const prefs = await notificationsService.getPreferences();

    for (const alert of alertsQuery.data) {
      if (alert.productId !== productId) continue;

      const shouldTrigger = notificationsService.shouldTriggerAlert(
        alert.targetPrice,
        currentPrice,
        prefs.minPriceDrop,
      );

      if (shouldTrigger) {
        const savings = alert.targetPrice - currentPrice;

        await notificationsService.sendPriceDropNotification({
          productId: alert.productId,
          productName: productName,
          oldPrice: alert.targetPrice,
          newPrice: currentPrice,
          currency: currency,
          storeName: "Best Store",
          savings: savings,
        });
      }
    }
  };

  return {
    isInitialized,
    alerts: alertsQuery.data || [],
    isLoadingAlerts: alertsQuery.isLoading,
    createAlert: createAlertMutation.mutate,
    isCreatingAlert: createAlertMutation.isPending,
    deleteAlert: deleteAlertMutation.mutate,
    isDeletingAlert: deleteAlertMutation.isPending,
    checkPriceDrops,
  };
}
