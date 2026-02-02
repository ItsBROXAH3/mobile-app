import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import Constants from "expo-constants";
import AsyncStorage from "@react-native-async-storage/async-storage";

// Set notification handler
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export interface PriceDropNotification {
  productId: string;
  productName: string;
  oldPrice: number;
  newPrice: number;
  currency: string;
  storeName: string;
  savings: number;
}

export interface NotificationPreferences {
  pushNotifications: boolean;
  emailAlerts: boolean;
  priceDropAlerts: boolean;
  weeklySummaries: boolean;
  minPriceDrop: number; // Percentage
}

const DEFAULT_PREFERENCES: NotificationPreferences = {
  pushNotifications: true,
  emailAlerts: false,
  priceDropAlerts: true,
  weeklySummaries: false,
  minPriceDrop: 5, // Only alert if price drops 5% or more
};

class NotificationsService {
  private expoPushToken: string | null = null;

  /**
   * Initialize notifications and request permissions
   */
  async initialize(): Promise<void> {
    try {
      // Request permissions
      const { status } = await Notifications.requestPermissionsAsync();
      if (status !== "granted") {
        console.warn("Notification permissions not granted");
        return;
      }

      // Get push token
      if (Device.isDevice) {
        const token = await Notifications.getExpoPushTokenAsync({
          projectId: Constants.expoConfig?.extra?.eas?.projectId,
        });
        this.expoPushToken = token.data;
        console.log("Expo push token:", this.expoPushToken);

        // Store token for backend
        await AsyncStorage.setItem("expoPushToken", this.expoPushToken);
      } else {
        console.warn("Push notifications only work on physical devices");
      }
    } catch (error) {
      console.error("Failed to initialize notifications:", error);
    }
  }

  /**
   * Get current push token
   */
  async getPushToken(): Promise<string | null> {
    if (this.expoPushToken) {
      return this.expoPushToken;
    }

    const stored = await AsyncStorage.getItem("expoPushToken");
    if (stored) {
      this.expoPushToken = stored;
    }
    return this.expoPushToken;
  }

  /**
   * Send local price drop notification
   */
  async sendPriceDropNotification(data: PriceDropNotification): Promise<void> {
    try {
      const prefs = await this.getPreferences();
      if (!prefs.pushNotifications || !prefs.priceDropAlerts) {
        return;
      }

      const savingsPercent = ((data.savings / data.oldPrice) * 100).toFixed(1);

      await Notifications.scheduleNotificationAsync({
        content: {
          title: "💰 Price Drop Alert!",
          body: `${data.productName} dropped to ${data.currency} ${data.newPrice.toFixed(2)} (Save ${savingsPercent}%)`,
          data: {
            productId: data.productId,
            storeName: data.storeName,
            newPrice: data.newPrice,
            currency: data.currency,
          },
          sound: "default",
          badge: 1,
        },
        trigger: null,
      });
    } catch (error) {
      console.error("Failed to send price drop notification:", error);
    }
  }

  /**
   * Send weekly summary notification
   */
  async sendWeeklySummaryNotification(
    savings: number,
    alertsTriggered: number,
  ): Promise<void> {
    try {
      const prefs = await this.getPreferences();
      if (!prefs.pushNotifications || !prefs.weeklySummaries) {
        return;
      }

      await Notifications.scheduleNotificationAsync({
        content: {
          title: "📊 Weekly Summary",
          body: `You saved ${savings.toFixed(2)} across ${alertsTriggered} price drops this week!`,
          data: {
            type: "weekly_summary",
          },
          sound: "default",
        },
        trigger: null,
      });
    } catch (error) {
      console.error("Failed to send weekly summary notification:", error);
    }
  }

  /**
   * Get notification preferences
   */
  async getPreferences(): Promise<NotificationPreferences> {
    try {
      const stored = await AsyncStorage.getItem("notificationPreferences");
      if (stored) {
        return JSON.parse(stored);
      }
      return DEFAULT_PREFERENCES;
    } catch (error) {
      console.error("Failed to get notification preferences:", error);
      return DEFAULT_PREFERENCES;
    }
  }

  /**
   * Update notification preferences
   */
  async updatePreferences(
    preferences: Partial<NotificationPreferences>,
  ): Promise<void> {
    try {
      const current = await this.getPreferences();
      const updated = { ...current, ...preferences };
      await AsyncStorage.setItem("notificationPreferences", JSON.stringify(updated));
    } catch (error) {
      console.error("Failed to update notification preferences:", error);
    }
  }

  /**
   * Subscribe to notification events
   */
  subscribeToNotifications(
    callback: (notification: Notifications.Notification) => void,
  ): () => void {
    const subscription = Notifications.addNotificationResponseReceivedListener((response) => {
      callback(response.notification);
    });

    return () => subscription.remove();
  }

  /**
   * Clear all notifications
   */
  async clearAllNotifications(): Promise<void> {
    try {
      await Notifications.dismissAllNotificationsAsync();
    } catch (error) {
      console.error("Failed to clear notifications:", error);
    }
  }

  /**
   * Check if price drop meets alert threshold
   */
  shouldTriggerAlert(oldPrice: number, newPrice: number, minDropPercent: number): boolean {
    const dropPercent = ((oldPrice - newPrice) / oldPrice) * 100;
    return dropPercent >= minDropPercent;
  }
}

export const notificationsService = new NotificationsService();
