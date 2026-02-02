import { ScrollView, Text, View, TouchableOpacity, Switch } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter } from "expo-router";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";
import * as Haptics from "expo-haptics";

export default function ProfileScreen() {
  const router = useRouter();
  const colors = useColors();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailAlertsEnabled, setEmailAlertsEnabled] = useState(false);

  const handleLogout = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    // Navigate to login
  };

  const handleToggleNotifications = () => {
    setNotificationsEnabled(!notificationsEnabled);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleToggleEmailAlerts = () => {
    setEmailAlertsEnabled(!emailAlertsEnabled);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  return (
    <ScreenContainer className="bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* User Profile Section */}
        <View className="px-6 pt-6 pb-6">
          <View className="flex-row items-center gap-4">
            <View className="w-16 h-16 rounded-full bg-primary/20 items-center justify-center">
              <Text className="text-3xl">👤</Text>
            </View>
            <View className="flex-1">
              <Text className="text-lg font-bold text-foreground">Mohamed Amine</Text>
              <Text className="text-sm text-muted mt-1">amine@example.com</Text>
            </View>
          </View>
          <TouchableOpacity className="mt-4 bg-surface rounded-lg p-3 items-center border border-border active:opacity-80">
            <Text className="text-sm font-semibold text-foreground">Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* Preferences Section */}
        <View className="px-6 pb-6">
          <Text className="text-sm font-bold text-foreground mb-3">PREFERENCES</Text>
          <View className="bg-surface rounded-lg border border-border overflow-hidden">
            <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-border active:opacity-80">
              <View>
                <Text className="text-sm font-semibold text-foreground">Preferred Country</Text>
                <Text className="text-xs text-muted mt-1">Tunisia</Text>
              </View>
              <Text className="text-lg text-muted">›</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-border active:opacity-80">
              <View>
                <Text className="text-sm font-semibold text-foreground">Currency</Text>
                <Text className="text-xs text-muted mt-1">TND (Tunisian Dinar)</Text>
              </View>
              <Text className="text-lg text-muted">›</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center justify-between p-4 active:opacity-80">
              <View>
                <Text className="text-sm font-semibold text-foreground">Language</Text>
                <Text className="text-xs text-muted mt-1">English</Text>
              </View>
              <Text className="text-lg text-muted">›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Alerts Section */}
        <View className="px-6 pb-6">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-sm font-bold text-foreground">ALERTS</Text>
            <TouchableOpacity className="bg-primary/10 rounded-full px-3 py-1">
              <Text className="text-xs font-semibold text-primary">3 Active</Text>
            </TouchableOpacity>
          </View>
          <TouchableOpacity className="bg-surface rounded-lg p-4 border border-border active:opacity-80">
            <View className="flex-row items-center justify-between">
              <Text className="text-sm font-semibold text-foreground">Manage Alerts</Text>
              <Text className="text-lg text-muted">›</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Notifications Section */}
        <View className="px-6 pb-6">
          <Text className="text-sm font-bold text-foreground mb-3">NOTIFICATIONS</Text>
          <View className="bg-surface rounded-lg border border-border overflow-hidden">
            <View className="flex-row items-center justify-between p-4 border-b border-border">
              <View>
                <Text className="text-sm font-semibold text-foreground">Push Notifications</Text>
                <Text className="text-xs text-muted mt-1">Price drop alerts</Text>
              </View>
              <Switch
                value={notificationsEnabled}
                onValueChange={handleToggleNotifications}
                trackColor={{ false: colors.border, true: colors.primary }}
              />
            </View>

            <View className="flex-row items-center justify-between p-4">
              <View>
                <Text className="text-sm font-semibold text-foreground">Email Alerts</Text>
                <Text className="text-xs text-muted mt-1">Weekly summaries</Text>
              </View>
              <Switch
                value={emailAlertsEnabled}
                onValueChange={handleToggleEmailAlerts}
                trackColor={{ false: colors.border, true: colors.primary }}
              />
            </View>
          </View>
        </View>

        {/* Account Section */}
        <View className="px-6 pb-6">
          <Text className="text-sm font-bold text-foreground mb-3">ACCOUNT</Text>
          <View className="bg-surface rounded-lg border border-border overflow-hidden">
            <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-border active:opacity-80">
              <Text className="text-sm font-semibold text-foreground">Change Password</Text>
              <Text className="text-lg text-muted">›</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center justify-between p-4 active:opacity-80">
              <Text className="text-sm font-semibold text-error">Delete Account</Text>
              <Text className="text-lg text-muted">›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* About Section */}
        <View className="px-6 pb-6">
          <Text className="text-sm font-bold text-foreground mb-3">ABOUT</Text>
          <View className="bg-surface rounded-lg border border-border overflow-hidden">
            <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-border active:opacity-80">
              <Text className="text-sm font-semibold text-foreground">App Version</Text>
              <Text className="text-sm text-muted">1.0.0</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-border active:opacity-80">
              <Text className="text-sm font-semibold text-foreground">Privacy Policy</Text>
              <Text className="text-lg text-muted">›</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center justify-between p-4 border-b border-border active:opacity-80">
              <Text className="text-sm font-semibold text-foreground">Terms of Service</Text>
              <Text className="text-lg text-muted">›</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-row items-center justify-between p-4 active:opacity-80">
              <Text className="text-sm font-semibold text-foreground">Contact Support</Text>
              <Text className="text-lg text-muted">›</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Logout Button */}
        <View className="px-6 pb-8">
          <TouchableOpacity
            onPress={handleLogout}
            className="bg-error/10 rounded-lg p-4 items-center border border-error/20 active:opacity-80"
          >
            <Text className="text-sm font-semibold text-error">Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
