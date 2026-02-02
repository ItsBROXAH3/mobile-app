import { ScrollView, Text, View, TouchableOpacity } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter } from "expo-router";
import { useColors } from "@/hooks/use-colors";
import { useSubscription } from "@/hooks/use-subscription";
import { useState } from "react";
import * as Haptics from "expo-haptics";

export default function SubscriptionManagementScreen() {
  const router = useRouter();
  const colors = useColors();
  const { subscriptionInfo, cancelSubscription, restorePurchases, isPremium } = useSubscription();
  const [isLoading, setIsLoading] = useState(false);

  const handleCancelSubscription = async () => {
    setIsLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      const success = await cancelSubscription();

      if (success) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        router.back();
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
    } catch (error) {
      console.error("Cancellation failed:", error);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRestorePurchases = async () => {
    setIsLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      const success = await restorePurchases();

      if (success) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      } else {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      }
    } catch (error) {
      console.error("Restore failed:", error);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (date: Date | null): string => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <ScreenContainer className="bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-6 pt-4 pb-6">
          <TouchableOpacity onPress={() => router.back()} className="mb-4 active:opacity-80">
            <Text className="text-2xl">‹</Text>
          </TouchableOpacity>

          <Text className="text-3xl font-bold text-foreground mb-2">Subscription</Text>
          <Text className="text-sm text-muted">Manage your PriceCheck subscription</Text>
        </View>

        {/* Current Status */}
        <View className="mx-6 mb-6">
          <View
            className="rounded-lg p-6 border"
            style={{
              backgroundColor: isPremium ? colors.primary + "15" : colors.surface,
              borderColor: isPremium ? colors.primary : colors.border,
            }}
          >
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-sm font-semibold text-muted">Current Plan</Text>
              {isPremium && (
                <View className="bg-primary/20 rounded-full px-3 py-1">
                  <Text className="text-xs font-bold text-primary">ACTIVE</Text>
                </View>
              )}
            </View>

            <Text className="text-3xl font-bold text-foreground mb-1">
              {subscriptionInfo?.tier === "premium" ? "Premium" : "Free"}
            </Text>

            {isPremium && subscriptionInfo?.expiryDate && (
              <Text className="text-sm text-muted">
                Renews on {formatDate(subscriptionInfo.expiryDate)}
              </Text>
            )}

            {!isPremium && (
              <Text className="text-sm text-muted">Upgrade to unlock premium features</Text>
            )}
          </View>
        </View>

        {/* Subscription Details */}
        {isPremium && (
          <View className="mx-6 mb-6">
            <Text className="text-sm font-semibold text-foreground mb-3">Subscription Details</Text>

            <View className="bg-surface rounded-lg border border-border overflow-hidden">
              <View className="flex-row items-center justify-between px-4 py-3 border-b border-border">
                <Text className="text-sm text-muted">Status</Text>
                <Text className="text-sm font-semibold text-foreground">
                  {subscriptionInfo?.isActive ? "Active" : "Inactive"}
                </Text>
              </View>

              <View className="flex-row items-center justify-between px-4 py-3 border-b border-border">
                <Text className="text-sm text-muted">Started</Text>
                <Text className="text-sm font-semibold text-foreground">
                  {formatDate(subscriptionInfo?.purchaseDate || null)}
                </Text>
              </View>

              <View className="flex-row items-center justify-between px-4 py-3">
                <Text className="text-sm text-muted">Renewal Date</Text>
                <Text className="text-sm font-semibold text-foreground">
                  {formatDate(subscriptionInfo?.expiryDate || null)}
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Features Comparison */}
        <View className="mx-6 mb-6">
          <Text className="text-sm font-semibold text-foreground mb-3">Your Benefits</Text>

          <View className="bg-surface rounded-lg border border-border overflow-hidden">
            <View className="flex-row items-center gap-3 px-4 py-3 border-b border-border">
              <Text className="text-lg">🔓</Text>
              <View className="flex-1">
                <Text className="text-sm font-semibold text-foreground">
                  {isPremium ? "Unlimited" : "3 Daily"} Comparisons
                </Text>
                <Text className="text-xs text-muted">Compare products across stores</Text>
              </View>
            </View>

            <View className="flex-row items-center gap-3 px-4 py-3 border-b border-border">
              <Text className="text-lg">🔔</Text>
              <View className="flex-1">
                <Text className="text-sm font-semibold text-foreground">
                  {isPremium ? "Unlimited" : "2 Daily"} Price Alerts
                </Text>
                <Text className="text-xs text-muted">Get notified of price drops</Text>
              </View>
            </View>

            <View className="flex-row items-center gap-3 px-4 py-3 border-b border-border">
              <Text className="text-lg">❤️</Text>
              <View className="flex-1">
                <Text className="text-sm font-semibold text-foreground">
                  {isPremium ? "Unlimited" : "10 Item"} Wishlist
                </Text>
                <Text className="text-xs text-muted">Save and track products</Text>
              </View>
            </View>

            <View className="flex-row items-center gap-3 px-4 py-3">
              <Text className="text-lg">🌍</Text>
              <View className="flex-1">
                <Text className="text-sm font-semibold text-foreground">
                  {isPremium ? "150+" : "5"} Currencies
                </Text>
                <Text className="text-xs text-muted">Currency conversion support</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View className="px-6 pb-8 gap-3">
          {!isPremium && (
            <TouchableOpacity
              onPress={() => router.push("/(tabs)/profile")}
              className="rounded-lg py-4 items-center"
              style={{ backgroundColor: colors.primary }}
            >
              <Text className="text-sm font-semibold text-background">Upgrade to Premium</Text>
            </TouchableOpacity>
          )}

          {isPremium && (
            <TouchableOpacity
              onPress={handleCancelSubscription}
              disabled={isLoading}
              className={`rounded-lg py-4 items-center border border-error/50 ${
                isLoading ? "opacity-50" : ""
              }`}
            >
              <Text className="text-sm font-semibold text-error">
                {isLoading ? "Cancelling..." : "Cancel Subscription"}
              </Text>
            </TouchableOpacity>
          )}

          <TouchableOpacity
            onPress={handleRestorePurchases}
            disabled={isLoading}
            className="bg-surface border border-border rounded-lg py-3 items-center active:opacity-80"
          >
            <Text className="text-sm font-semibold text-foreground">
              {isLoading ? "Restoring..." : "Restore Purchases"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.back()}
            className="bg-background border border-border rounded-lg py-3 items-center active:opacity-80"
          >
            <Text className="text-sm font-semibold text-foreground">Back</Text>
          </TouchableOpacity>

          {/* Legal */}
          <Text className="text-xs text-muted text-center mt-4">
            For billing support or to manage your subscription on your device, visit your device's app store settings.
          </Text>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
