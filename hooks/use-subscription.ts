import { useEffect, useState } from "react";
import { subscriptionService, SubscriptionInfo, FeatureLimits } from "@/lib/subscription-service";

export function useSubscription() {
  const [subscriptionInfo, setSubscriptionInfo] = useState<SubscriptionInfo | null>(null);
  const [featureLimits, setFeatureLimits] = useState<FeatureLimits | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    initializeSubscription();
  }, []);

  const initializeSubscription = async () => {
    try {
      setIsLoading(true);
      await subscriptionService.initialize();
      const info = subscriptionService.getSubscriptionInfo();
      const limits = subscriptionService.getFeatureLimits();
      setSubscriptionInfo(info);
      setFeatureLimits(limits);
    } catch (error) {
      console.error("Failed to initialize subscription:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const purchasePremiumMonthly = async () => {
    try {
      const success = await subscriptionService.purchasePremiumMonthly();
      if (success) {
        const info = subscriptionService.getSubscriptionInfo();
        const limits = subscriptionService.getFeatureLimits();
        setSubscriptionInfo(info);
        setFeatureLimits(limits);
      }
      return success;
    } catch (error) {
      console.error("Failed to purchase premium monthly:", error);
      return false;
    }
  };

  const purchasePremiumAnnual = async () => {
    try {
      const success = await subscriptionService.purchasePremiumAnnual();
      if (success) {
        const info = subscriptionService.getSubscriptionInfo();
        const limits = subscriptionService.getFeatureLimits();
        setSubscriptionInfo(info);
        setFeatureLimits(limits);
      }
      return success;
    } catch (error) {
      console.error("Failed to purchase premium annual:", error);
      return false;
    }
  };

  const startFreeTrial = async () => {
    try {
      const success = await subscriptionService.startFreeTrial();
      if (success) {
        await subscriptionService.markTrialAsUsed();
        const info = subscriptionService.getSubscriptionInfo();
        const limits = subscriptionService.getFeatureLimits();
        setSubscriptionInfo(info);
        setFeatureLimits(limits);
      }
      return success;
    } catch (error) {
      console.error("Failed to start free trial:", error);
      return false;
    }
  };

  const cancelSubscription = async () => {
    try {
      const success = await subscriptionService.cancelSubscription();
      if (success) {
        const info = subscriptionService.getSubscriptionInfo();
        const limits = subscriptionService.getFeatureLimits();
        setSubscriptionInfo(info);
        setFeatureLimits(limits);
      }
      return success;
    } catch (error) {
      console.error("Failed to cancel subscription:", error);
      return false;
    }
  };

  const restorePurchases = async () => {
    try {
      const success = await subscriptionService.restorePurchases();
      if (success) {
        const info = subscriptionService.getSubscriptionInfo();
        const limits = subscriptionService.getFeatureLimits();
        setSubscriptionInfo(info);
        setFeatureLimits(limits);
      }
      return success;
    } catch (error) {
      console.error("Failed to restore purchases:", error);
      return false;
    }
  };

  const isFeatureAvailable = (feature: keyof FeatureLimits): boolean => {
    return subscriptionService.isFeatureAvailable(feature);
  };

  const isPremium = (): boolean => {
    return subscriptionInfo?.tier === "premium" && subscriptionInfo?.isActive;
  };

  const getSubscriptionStatus = (): string => {
    return subscriptionService.getSubscriptionStatus();
  };

  const isTrialAvailable = async (): Promise<boolean> => {
    return subscriptionService.isTrialAvailable();
  };

  const getPricingInfo = () => {
    return subscriptionService.getPricingInfo();
  };

  return {
    subscriptionInfo,
    featureLimits,
    isLoading,
    isPremium: isPremium(),
    purchasePremiumMonthly,
    purchasePremiumAnnual,
    startFreeTrial,
    cancelSubscription,
    restorePurchases,
    isFeatureAvailable,
    getSubscriptionStatus,
    isTrialAvailable,
    getPricingInfo,
  };
}
