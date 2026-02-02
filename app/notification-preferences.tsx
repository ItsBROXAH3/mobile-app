import { ScrollView, Text, View, TouchableOpacity, Switch } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter } from "expo-router";
import { useColors } from "@/hooks/use-colors";
import { useState, useEffect } from "react";
import * as Haptics from "expo-haptics";
import { notificationsService, NotificationPreferences } from "@/lib/notifications-service";

export default function NotificationPreferencesScreen() {
  const router = useRouter();
  const colors = useColors();
  const [preferences, setPreferences] = useState<NotificationPreferences | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadPreferences();
  }, []);

  const loadPreferences = async () => {
    const prefs = await notificationsService.getPreferences();
    setPreferences(prefs);
  };

  const handleToggle = (key: keyof NotificationPreferences) => {
    if (!preferences) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setPreferences({
      ...preferences,
      [key]: !preferences[key],
    });
  };

  const handleSave = async () => {
    if (!preferences) return;
    setIsSaving(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      await notificationsService.updatePreferences(preferences);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.back();
    } catch (error) {
      console.error("Failed to save preferences:", error);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setIsSaving(false);
    }
  };

  if (!preferences) {
    return (
      <ScreenContainer className="items-center justify-center">
        <Text className="text-foreground">Loading...</Text>
      </ScreenContainer>
    );
  }

  return (
    <ScreenContainer className="bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-6 pt-4 pb-4 flex-row items-center justify-between">
          <TouchableOpacity onPress={() => router.back()} className="active:opacity-80">
            <Text className="text-2xl">‹</Text>
          </TouchableOpacity>
          <Text className="text-lg font-semibold text-foreground flex-1 text-center">
            Notification Settings
          </Text>
          <View className="w-6" />
        </View>

        {/* Notification Sections */}
        <View className="px-6 pb-6 gap-6">
          {/* General Notifications */}
          <View>
            <Text className="text-sm font-semibold text-foreground mb-3">General</Text>
            <View className="bg-surface rounded-lg border border-border overflow-hidden">
              <View className="flex-row items-center justify-between px-4 py-3 border-b border-border">
                <View className="flex-1">
                  <Text className="text-sm font-semibold text-foreground">Push Notifications</Text>
                  <Text className="text-xs text-muted mt-1">Receive notifications on your device</Text>
                </View>
                <Switch
                  value={preferences.pushNotifications}
                  onValueChange={() => handleToggle("pushNotifications")}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={preferences.pushNotifications ? colors.primary : colors.muted}
                />
              </View>

              <View className="flex-row items-center justify-between px-4 py-3">
                <View className="flex-1">
                  <Text className="text-sm font-semibold text-foreground">Email Alerts</Text>
                  <Text className="text-xs text-muted mt-1">Receive email notifications</Text>
                </View>
                <Switch
                  value={preferences.emailAlerts}
                  onValueChange={() => handleToggle("emailAlerts")}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={preferences.emailAlerts ? colors.primary : colors.muted}
                />
              </View>
            </View>
          </View>

          {/* Alert Types */}
          <View>
            <Text className="text-sm font-semibold text-foreground mb-3">Alert Types</Text>
            <View className="bg-surface rounded-lg border border-border overflow-hidden">
              <View className="flex-row items-center justify-between px-4 py-3 border-b border-border">
                <View className="flex-1">
                  <Text className="text-sm font-semibold text-foreground">Price Drop Alerts</Text>
                  <Text className="text-xs text-muted mt-1">When prices fall below your targets</Text>
                </View>
                <Switch
                  value={preferences.priceDropAlerts}
                  onValueChange={() => handleToggle("priceDropAlerts")}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={preferences.priceDropAlerts ? colors.primary : colors.muted}
                />
              </View>

              <View className="flex-row items-center justify-between px-4 py-3">
                <View className="flex-1">
                  <Text className="text-sm font-semibold text-foreground">Weekly Summaries</Text>
                  <Text className="text-xs text-muted mt-1">Get weekly savings recap</Text>
                </View>
                <Switch
                  value={preferences.weeklySummaries}
                  onValueChange={() => handleToggle("weeklySummaries")}
                  trackColor={{ false: colors.border, true: colors.primary }}
                  thumbColor={preferences.weeklySummaries ? colors.primary : colors.muted}
                />
              </View>
            </View>
          </View>

          {/* Alert Threshold */}
          <View>
            <Text className="text-sm font-semibold text-foreground mb-3">Alert Threshold</Text>
            <View className="bg-surface rounded-lg border border-border p-4">
              <View className="flex-row items-center justify-between mb-3">
                <Text className="text-sm font-semibold text-foreground">Minimum Price Drop</Text>
                <Text className="text-lg font-bold text-primary">{preferences.minPriceDrop}%</Text>
              </View>
              <Text className="text-xs text-muted">
                Only alert when prices drop by at least {preferences.minPriceDrop}%
              </Text>

              {/* Slider buttons */}
              <View className="flex-row gap-2 mt-4">
                {[1, 5, 10, 15, 20].map((percent) => (
                  <TouchableOpacity
                    key={percent}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      setPreferences({ ...preferences, minPriceDrop: percent });
                    }}
                    className={`flex-1 rounded-lg py-2 items-center border ${
                      preferences.minPriceDrop === percent
                        ? "bg-primary border-primary"
                        : "bg-background border-border"
                    } active:opacity-80`}
                  >
                    <Text
                      className={`text-xs font-semibold ${
                        preferences.minPriceDrop === percent ? "text-background" : "text-foreground"
                      }`}
                    >
                      {percent}%
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>

          {/* Info */}
          <View className="bg-primary/10 rounded-lg p-3 border border-primary/20">
            <Text className="text-xs font-semibold text-primary mb-1">💡 Tip</Text>
            <Text className="text-xs text-primary/80">
              Adjust these settings to control how often you receive notifications and stay in control of your alerts
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View className="px-6 pb-8 gap-3">
          <TouchableOpacity
            onPress={handleSave}
            disabled={isSaving}
            className={`rounded-lg py-4 items-center ${isSaving ? "opacity-50" : ""}`}
            style={{ backgroundColor: colors.primary }}
          >
            <Text className="text-sm font-semibold text-background">
              {isSaving ? "Saving..." : "Save Preferences"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.back()}
            className="bg-surface border border-border rounded-lg py-3 items-center active:opacity-80"
          >
            <Text className="text-sm font-semibold text-foreground">Cancel</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
