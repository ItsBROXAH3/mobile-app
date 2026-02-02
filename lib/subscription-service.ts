import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

export type SubscriptionTier = "free" | "premium";

export interface SubscriptionInfo {
  tier: SubscriptionTier;
  isActive: boolean;
  expiryDate: Date | null;
  autoRenew: boolean;
  purchaseDate: Date | null;
  transactionId: string | null;
}

export interface FeatureLimits {
  dailyComparisons: number;
  dailyAlerts: number;
  dailySubmissions: number;
  dailyNotifications: number;
  maxWishlistItems: number;
  searchHistoryDays: number;
  supportedCurrencies: number;
  priceHistoryDays: number;
  adFree: boolean;
  emailAlerts: boolean;
  advancedAnalytics: boolean;
  exportData: boolean;
}

class SubscriptionService {
  private subscriptionInfo: SubscriptionInfo | null = null;

  /**
   * Initialize subscription service
   */
  async initialize(): Promise<void> {
    try {
      const stored = await AsyncStorage.getItem("subscriptionInfo");
      if (stored) {
        const parsed = JSON.parse(stored);
        this.subscriptionInfo = {
          ...parsed,
          expiryDate: parsed.expiryDate ? new Date(parsed.expiryDate) : null,
          purchaseDate: parsed.purchaseDate ? new Date(parsed.purchaseDate) : null,
        };

        // Check if subscription expired
        if (
          this.subscriptionInfo &&
          this.subscriptionInfo.expiryDate &&
          this.subscriptionInfo.expiryDate < new Date()
        ) {
          this.subscriptionInfo.isActive = false;
          await this.saveSubscriptionInfo();
        }
      } else {
        this.subscriptionInfo = this.getDefaultSubscription();
      }
    } catch (error) {
      console.error("Failed to initialize subscription service:", error);
      this.subscriptionInfo = this.getDefaultSubscription();
    }
  }

  /**
   * Get current subscription info
   */
  getSubscriptionInfo(): SubscriptionInfo {
    if (!this.subscriptionInfo) {
      this.subscriptionInfo = this.getDefaultSubscription();
    }
    return this.subscriptionInfo as SubscriptionInfo;
  }

  /**
   * Get feature limits based on subscription tier
   */
  getFeatureLimits(): FeatureLimits {
    const tier = this.getSubscriptionInfo().tier;

    if (tier === "premium") {
      return {
        dailyComparisons: 999,
        dailyAlerts: 999,
        dailySubmissions: 999,
        dailyNotifications: 999,
        maxWishlistItems: 999,
        searchHistoryDays: 365,
        supportedCurrencies: 150,
        priceHistoryDays: 365,
        adFree: true,
        emailAlerts: true,
        advancedAnalytics: true,
        exportData: true,
      };
    }

    // Free tier limits
    return {
      dailyComparisons: 3,
      dailyAlerts: 2,
      dailySubmissions: 1,
      dailyNotifications: 1,
      maxWishlistItems: 10,
      searchHistoryDays: 7,
      supportedCurrencies: 5,
      priceHistoryDays: 7,
      adFree: false,
      emailAlerts: false,
      advancedAnalytics: false,
      exportData: false,
    };
  }

  /**
   * Check if feature is available
   */
  isFeatureAvailable(feature: keyof FeatureLimits): boolean {
    const limits = this.getFeatureLimits();
    const value = limits[feature];

    if (typeof value === "boolean") {
      return value;
    }

    return value > 0;
  }

  /**
   * Purchase premium subscription (monthly)
   */
  async purchasePremiumMonthly(): Promise<boolean> {
    try {
      // In production, this would call react-native-iap
      // For now, we'll simulate a successful purchase
      const expiryDate = new Date();
      expiryDate.setMonth(expiryDate.getMonth() + 1);

      this.subscriptionInfo = {
        tier: "premium",
        isActive: true,
        expiryDate: expiryDate,
        autoRenew: true,
        purchaseDate: new Date(),
        transactionId: `txn_${Date.now()}`,
      };

      await this.saveSubscriptionInfo();
      return true;
    } catch (error) {
      console.error("Failed to purchase premium monthly:", error);
      return false;
    }
  }

  /**
   * Purchase premium subscription (annual)
   */
  async purchasePremiumAnnual(): Promise<boolean> {
    try {
      const expiryDate = new Date();
      expiryDate.setFullYear(expiryDate.getFullYear() + 1);

      this.subscriptionInfo = {
        tier: "premium",
        isActive: true,
        expiryDate: expiryDate,
        autoRenew: true,
        purchaseDate: new Date(),
        transactionId: `txn_${Date.now()}`,
      };

      await this.saveSubscriptionInfo();
      return true;
    } catch (error) {
      console.error("Failed to purchase premium annual:", error);
      return false;
    }
  }

  /**
   * Start free trial
   */
  async startFreeTrial(): Promise<boolean> {
    try {
      const expiryDate = new Date();
      expiryDate.setDate(expiryDate.getDate() + 7); // 7-day trial

      this.subscriptionInfo = {
        tier: "premium",
        isActive: true,
        expiryDate: expiryDate,
        autoRenew: false,
        purchaseDate: new Date(),
        transactionId: `trial_${Date.now()}`,
      };

      await this.saveSubscriptionInfo();
      return true;
    } catch (error) {
      console.error("Failed to start free trial:", error);
      return false;
    }
  }

  /**
   * Cancel subscription
   */
  async cancelSubscription(): Promise<boolean> {
    try {
      this.subscriptionInfo = {
        tier: "free",
        isActive: false,
        expiryDate: null,
        autoRenew: false,
        purchaseDate: null,
        transactionId: null,
      };

      await this.saveSubscriptionInfo();
      return true;
    } catch (error) {
      console.error("Failed to cancel subscription:", error);
      return false;
    }
  }

  /**
   * Restore purchases (for app reinstall)
   */
  async restorePurchases(): Promise<boolean> {
    try {
      // In production, this would call react-native-iap to restore purchases
      // For now, we'll just reload from storage
      await this.initialize();
      return true;
    } catch (error) {
      console.error("Failed to restore purchases:", error);
      return false;
    }
  }

  /**
   * Get subscription status string
   */
  getSubscriptionStatus(): string {
    const info = this.getSubscriptionInfo();

    if (info.tier === "premium" && info.isActive) {
      if (info.expiryDate) {
        const daysLeft = Math.ceil(
          (info.expiryDate.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24),
        );
        return `Premium - ${daysLeft} days remaining`;
      }
      return "Premium - Active";
    }

    return "Free";
  }

  /**
   * Check if trial is available
   */
  async isTrialAvailable(): Promise<boolean> {
    try {
      const hasTrialed = await AsyncStorage.getItem("hasUsedFreeTrial");
      return !hasTrialed;
    } catch (error) {
      console.error("Failed to check trial availability:", error);
      return false;
    }
  }

  /**
   * Mark trial as used
   */
  async markTrialAsUsed(): Promise<void> {
    try {
      await AsyncStorage.setItem("hasUsedFreeTrial", "true");
    } catch (error) {
      console.error("Failed to mark trial as used:", error);
    }
  }

  /**
   * Get pricing information
   */
  getPricingInfo() {
    return {
      monthly: {
        price: "$4.99",
        period: "month",
        productId: Platform.OS === "ios" ? "com.pricecheck.premium.monthly" : "pricecheck_premium_monthly",
      },
      annual: {
        price: "$49.99",
        period: "year",
        savings: "$9.89",
        savingsPercent: "17%",
        productId: Platform.OS === "ios" ? "com.pricecheck.premium.annual" : "pricecheck_premium_annual",
      },
      trial: {
        duration: 7,
        price: "Free",
      },
    };
  }

  /**
   * Private methods
   */

  private getDefaultSubscription(): SubscriptionInfo {
    return {
      tier: "free",
      isActive: false,
      expiryDate: null,
      autoRenew: false,
      purchaseDate: null,
      transactionId: null,
    };
  }

  private async saveSubscriptionInfo(): Promise<void> {
    try {
      if (this.subscriptionInfo) {
        await AsyncStorage.setItem("subscriptionInfo", JSON.stringify(this.subscriptionInfo));
      }
    } catch (error) {
      console.error("Failed to save subscription info:", error);
    }
  }
}

export const subscriptionService = new SubscriptionService();
