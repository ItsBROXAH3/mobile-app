/**
 * Hook for Smart Price Drop Notifications
 * Monitors prices and sends alerts when drops are detected
 */

import { useEffect, useState, useCallback } from "react";
import * as Notifications from "expo-notifications";
import { PriceHistoryService } from "@/lib/price-history-service";

export interface PriceDropAlert {
  productName: string;
  store: string;
  previousPrice: number;
  currentPrice: number;
  dropAmount: number;
  dropPercentage: number;
  currency: string;
  timestamp: number;
}

export function usePriceNotifications() {
  const [alerts, setAlerts] = useState<PriceDropAlert[]>([]);
  const [isMonitoring, setIsMonitoring] = useState(false);

  /**
   * Check for price drops and send notifications
   */
  const checkForPriceDrops = useCallback(
    async (
      productName: string,
      store: string,
      dropThreshold: number = 10 // 10% minimum drop
    ) => {
      try {
        const priceDropInfo = await PriceHistoryService.detectPriceDrops(
          productName,
          store,
          dropThreshold
        );

        if (priceDropInfo.dropped) {
          const dropPercentage = (
            ((priceDropInfo.previousPrice - priceDropInfo.currentPrice) /
              priceDropInfo.previousPrice) *
            100
          ).toFixed(1);

          const alert: PriceDropAlert = {
            productName,
            store,
            previousPrice: priceDropInfo.previousPrice,
            currentPrice: priceDropInfo.currentPrice,
            dropAmount: priceDropInfo.dropAmount,
            dropPercentage: parseFloat(dropPercentage),
            currency: "TND", // Default, should be dynamic
            timestamp: Date.now(),
          };

          setAlerts((prev) => [alert, ...prev]);

          // Send push notification
          await sendPriceDropNotification(alert);

          return alert;
        }
      } catch (error) {
        console.error("Error checking for price drops:", error);
      }

      return null;
    },
    []
  );

  /**
   * Send push notification for price drop
   */
  const sendPriceDropNotification = useCallback(async (alert: PriceDropAlert) => {
    try {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: "💰 Price Drop Alert!",
          body: `${alert.productName} at ${alert.store} dropped by ${alert.dropPercentage}%`,
          data: {
            productName: alert.productName,
            store: alert.store,
            previousPrice: alert.previousPrice,
            currentPrice: alert.currentPrice,
          },
          sound: "default",
          badge: 1,
        },
        trigger: null, // Send immediately
      });
    } catch (error) {
      console.error("Failed to send notification:", error);
    }
  }, []);

  /**
   * Monitor multiple products for price drops
   */
  const startMonitoring = useCallback(
    async (
      products: Array<{ name: string; store: string }>,
      dropThreshold: number = 10,
      interval: number = 3600000 // 1 hour
    ) => {
      setIsMonitoring(true);

      const monitor = async () => {
        for (const product of products) {
          await checkForPriceDrops(product.name, product.store, dropThreshold);
        }
      };

      // Check immediately
      await monitor();

      // Set up interval
      const intervalId = setInterval(monitor, interval);

      return () => {
        clearInterval(intervalId);
        setIsMonitoring(false);
      };
    },
    [checkForPriceDrops]
  );

  /**
   * Get price drop statistics
   */
  const getPriceDropStats = useCallback(() => {
    const totalDrops = alerts.length;
    const totalSavings = alerts.reduce((sum, alert) => sum + alert.dropAmount, 0);
    const averageDropPercentage =
      alerts.length > 0
        ? (alerts.reduce((sum, alert) => sum + alert.dropPercentage, 0) / alerts.length).toFixed(1)
        : 0;

    return {
      totalDrops,
      totalSavings,
      averageDropPercentage,
      alerts,
    };
  }, [alerts]);

  /**
   * Clear alerts
   */
  const clearAlerts = useCallback(() => {
    setAlerts([]);
  }, []);

  return {
    alerts,
    isMonitoring,
    checkForPriceDrops,
    startMonitoring,
    getPriceDropStats,
    clearAlerts,
  };
}

/**
 * Hook for monitoring wishlist items for price drops
 */
export function useWishlistPriceMonitoring(wishlistItems: Array<{ name: string; store: string }>) {
  const { startMonitoring, alerts, getPriceDropStats } = usePriceNotifications();
  const [isActive, setIsActive] = useState(false);

  const startWishlistMonitoring = useCallback(
    (dropThreshold: number = 10) => {
      if (wishlistItems.length === 0) return;
      setIsActive(true);
      return startMonitoring(wishlistItems, dropThreshold);
    },
    [wishlistItems, startMonitoring]
  );

  const stopWishlistMonitoring = useCallback(() => {
    setIsActive(false);
  }, []);

  return {
    isActive,
    alerts,
    stats: getPriceDropStats(),
    startWishlistMonitoring,
    stopWishlistMonitoring,
  };
}
