import { ScrollView, Text, View, TouchableOpacity, Switch } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter } from "expo-router";
import { useColors } from "@/hooks/use-colors";
import { useSubscription } from "@/hooks/use-subscription";
import { useState } from "react";
import * as Haptics from "expo-haptics";
import { useTranslation } from "react-i18next";

export default function PremiumPaywallScreen() {
  const router = useRouter();
  const colors = useColors();
  const { t } = useTranslation();
  const { purchasePremiumMonthly, purchasePremiumAnnual, startFreeTrial, isTrialAvailable } =
    useSubscription();
  const [isLoading, setIsLoading] = useState(false);
  const [billingPeriod, setBillingPeriod] = useState<"monthly" | "annual">("annual");
  const [hasTrialAvailable, setHasTrialAvailable] = useState(true);

  const handlePurchase = async (type: "monthly" | "annual") => {
    setIsLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      const success = type === "monthly" ? await purchasePremiumMonthly() : await purchasePremiumAnnual();

      if (success) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.back();
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
    } catch (error) {
      console.error("Purchase failed:", error);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStartTrial = async () => {
    setIsLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      const success = await startFreeTrial();

      if (success) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        setHasTrialAvailable(false);
        router.back();
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
    } catch (error) {
      console.error("Trial start failed:", error);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setIsLoading(false);
    }
  };

  const premiumFeatures = [
    { icon: "🔓", title: "Unlimited Comparisons", desc: "Compare unlimited products" },
    { icon: "🌍", title: "International Prices", desc: "Compare across 2+ countries" },
    { icon: "🔔", title: "Unlimited Alerts", desc: "Never miss a price drop" },
    { icon: "❤️", title: "Unlimited Wishlist", desc: "Save unlimited products" },
    { icon: "📊", title: "Advanced Analytics", desc: "Price trends and reports" },
    { icon: "📧", title: "Email Alerts", desc: "Get alerts via email too" },
    { icon: "💰", title: "150+ Currencies", desc: "Full currency support" },
    { icon: "✉️", title: "Priority Support", desc: "24-hour response time" },
    { icon: "🚫", title: "Ad-Free", desc: "No ads, pure experience" },
  ];

  return (
    <ScreenContainer className="bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-6 pt-4 pb-6">
          <TouchableOpacity onPress={() => router.back()} className="mb-4 active:opacity-80">
            <Text className="text-2xl">‹</Text>
          </TouchableOpacity>

          <Text className="text-3xl font-bold text-foreground mb-2">Upgrade to Premium</Text>
          <Text className="text-sm text-muted">Unlock unlimited features and save more</Text>
        </View>

        {/* Free Trial Banner */}
        {hasTrialAvailable && (
          <View className="mx-6 mb-6 bg-primary/10 rounded-lg border border-primary/30 p-4">
            <Text className="text-sm font-semibold text-primary mb-1">🎉 Try Free for 7 Days</Text>
            <Text className="text-xs text-primary/80">
              No credit card required. Cancel anytime. Full access to all premium features.
            </Text>
          </View>
        )}

        {/* Billing Period Toggle */}
        <View className="mx-6 mb-6 bg-surface rounded-lg p-4 border border-border">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-sm font-semibold text-foreground">Billing Period</Text>
            <View className="bg-primary/20 rounded-full px-3 py-1">
              <Text className="text-xs font-bold text-primary">Save 17%</Text>
            </View>
          </View>

          <View className="flex-row gap-3">
            <TouchableOpacity
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setBillingPeriod("monthly");
              }}
              className={`flex-1 rounded-lg py-3 items-center border ${
                billingPeriod === "monthly"
                  ? "bg-primary border-primary"
                  : "bg-background border-border"
              } active:opacity-80`}
            >
              <Text
                className={`text-sm font-semibold ${
                  billingPeriod === "monthly" ? "text-background" : "text-foreground"
                }`}
              >
                Monthly
              </Text>
              <Text
                className={`text-xs ${
                  billingPeriod === "monthly" ? "text-background/80" : "text-muted"
                }`}
              >
                $4.99/mo
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setBillingPeriod("annual");
              }}
              className={`flex-1 rounded-lg py-3 items-center border ${
                billingPeriod === "annual"
                  ? "bg-primary border-primary"
                  : "bg-background border-border"
              } active:opacity-80`}
            >
              <Text
                className={`text-sm font-semibold ${
                  billingPeriod === "annual" ? "text-background" : "text-foreground"
                }`}
              >
                Annual
              </Text>
              <Text
                className={`text-xs ${
                  billingPeriod === "annual" ? "text-background/80" : "text-muted"
                }`}
              >
                $49.99/yr
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Premium Features */}
        <View className="mx-6 mb-6">
          <Text className="text-sm font-semibold text-foreground mb-3">Premium Features</Text>

          <View className="bg-surface rounded-lg border border-border overflow-hidden">
            {premiumFeatures.map((feature, index) => (
              <View
                key={index}
                className={`flex-row items-start gap-3 px-4 py-3 ${
                  index < premiumFeatures.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <Text className="text-lg mt-0.5">{feature.icon}</Text>
                <View className="flex-1">
                  <Text className="text-sm font-semibold text-foreground">{feature.title}</Text>
                  <Text className="text-xs text-muted mt-0.5">{feature.desc}</Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Pricing Info */}
        <View className="mx-6 mb-6 bg-background rounded-lg border border-border p-4">
          <Text className="text-xs text-muted mb-2">💳 Pricing Details</Text>
          <Text className="text-sm text-foreground font-semibold">
            {billingPeriod === "monthly" ? "$4.99" : "$49.99"}
            <Text className="font-normal text-muted">
              {billingPeriod === "monthly" ? "/month" : "/year"}
            </Text>
          </Text>
          <Text className="text-xs text-muted mt-2">
            {billingPeriod === "annual"
              ? "Billed once per year. Save $9.89 compared to monthly."
              : "Billed monthly. Cancel anytime."}
          </Text>
        </View>

        {/* Action Buttons */}
        <View className="px-6 pb-8 gap-3">
          {hasTrialAvailable && (
            <TouchableOpacity
              onPress={handleStartTrial}
              disabled={isLoading}
              className={`rounded-lg py-4 items-center border-2 border-primary ${
                isLoading ? "opacity-50" : ""
              }`}
            >
              <Text className="text-sm font-semibold text-primary">
                {isLoading ? "Starting Trial..." : "Start 7-Day Free Trial"}
              </Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            onPress={() => handlePurchase(billingPeriod)}
            disabled={isLoading}
            className={`rounded-lg py-4 items-center ${isLoading ? "opacity-50" : ""}`}
            style={{ backgroundColor: colors.primary }}
          >
            <Text className="text-sm font-semibold text-background">
              {isLoading
                ? "Processing..."
                : `Subscribe ${billingPeriod === "monthly" ? "Monthly" : "Annually"}`}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.back()}
            className="bg-surface border border-border rounded-lg py-3 items-center active:opacity-80"
          >
            <Text className="text-sm font-semibold text-foreground">Maybe Later</Text>
          </TouchableOpacity>

          {/* Legal */}
          <Text className="text-xs text-muted text-center mt-2">
            By subscribing, you agree to our Terms of Service and Privacy Policy. Subscription renews automatically
            unless cancelled 24 hours before renewal.
          </Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
