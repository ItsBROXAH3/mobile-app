import { ScrollView, Text, View, TouchableOpacity, FlatList } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter } from "expo-router";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";

// Mock data for recent comparisons and trending products
const RECENT_COMPARISONS = [
  { id: "1", product: "iPhone 15", stores: "Carrefour TN vs Amazon FR", price: "2,499 TND" },
  { id: "2", product: "Samsung TV 55\"", stores: "Mytek vs Fnac", price: "1,899 TND" },
];

const TRENDING_PRODUCTS = [
  { id: "1", name: "iPhone 15 Pro", category: "Electronics", bestPrice: "2,499 TND", stores: 12 },
  { id: "2", name: "MacBook Air M3", category: "Electronics", bestPrice: "3,999 TND", stores: 8 },
  { id: "3", name: "AirPods Pro", category: "Electronics", bestPrice: "599 TND", stores: 15 },
  { id: "4", name: "Samsung Galaxy S24", category: "Electronics", bestPrice: "2,199 TND", stores: 10 },
];

export default function HomeScreen() {
  const router = useRouter();
  const colors = useColors();

  const handleQuickAction = (action: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    switch (action) {
      case "scan":
        router.push("/barcode-scanner");
        break;
      case "compare":
        router.push("/(tabs)/compare");
        break;
      case "search":
        router.push("/(tabs)/search");
        break;
      default:
        break;
    }
  };

  return (
    <ScreenContainer className="bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-6 pt-6 pb-4">
          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-3xl font-bold text-foreground">PriceCheck</Text>
            <TouchableOpacity
              onPress={() => router.push("/(tabs)/profile")}
              className="w-10 h-10 rounded-full bg-surface items-center justify-center"
            >
              <Text className="text-lg">👤</Text>
            </TouchableOpacity>
          </View>
          <Text className="text-sm text-muted">Find the best prices worldwide</Text>
        </View>

        {/* Location & Currency Selector */}
        <View className="px-6 pb-4">
          <TouchableOpacity className="flex-row items-center justify-between bg-surface rounded-lg p-3 border border-border">
            <View className="flex-row items-center gap-2">
              <Text className="text-lg">📍</Text>
              <View>
                <Text className="text-xs text-muted">Location</Text>
                <Text className="text-sm font-semibold text-foreground">Tunisia</Text>
              </View>
            </View>
            <Text className="text-lg">›</Text>
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className="px-6 pb-6">
          <TouchableOpacity
            onPress={() => handleQuickAction("search")}
            className="flex-row items-center bg-surface rounded-full px-4 py-3 border border-border gap-3"
          >
            <Text className="text-lg">🔍</Text>
            <Text className="text-sm text-muted flex-1">Search products...</Text>
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View className="px-6 pb-6">
          <View className="flex-row gap-3">
            <TouchableOpacity
              onPress={() => handleQuickAction("scan")}
              className="flex-1 bg-primary rounded-lg p-4 items-center justify-center active:opacity-80"
            >
              <Text className="text-2xl mb-2">📱</Text>
              <Text className="text-xs font-semibold text-background text-center">Scan Barcode</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleQuickAction("compare")}
              className="flex-1 bg-primary rounded-lg p-4 items-center justify-center active:opacity-80"
            >
              <Text className="text-2xl mb-2">⚖️</Text>
              <Text className="text-xs font-semibold text-background text-center">Compare</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => router.push("/(tabs)/wishlist")}
              className="flex-1 bg-primary rounded-lg p-4 items-center justify-center active:opacity-80"
            >
              <Text className="text-2xl mb-2">❤️</Text>
              <Text className="text-xs font-semibold text-background text-center">Wishlist</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Recent Comparisons Section */}
        <View className="px-6 pb-6">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-lg font-bold text-foreground">Recent Comparisons</Text>
            <TouchableOpacity onPress={() => router.push("/(tabs)/compare")}>
              <Text className="text-sm text-primary font-semibold">View All</Text>
            </TouchableOpacity>
          </View>

          {RECENT_COMPARISONS.length > 0 ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false} className="gap-3">
              {RECENT_COMPARISONS.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  className="bg-surface rounded-lg p-4 border border-border min-w-72 active:opacity-80"
                >
                  <Text className="text-sm font-semibold text-foreground mb-1">{item.product}</Text>
                  <Text className="text-xs text-muted mb-2">{item.stores}</Text>
                  <View className="flex-row items-center justify-between">
                    <Text className="text-lg font-bold text-primary">{item.price}</Text>
                    <Text className="text-xs text-muted">›</Text>
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>
          ) : (
            <View className="bg-surface rounded-lg p-4 border border-border items-center">
              <Text className="text-sm text-muted">No comparisons yet</Text>
              <TouchableOpacity onPress={() => handleQuickAction("compare")} className="mt-2">
                <Text className="text-sm text-primary font-semibold">Create your first comparison</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Trending Products Section */}
        <View className="px-6 pb-6">
          <View className="flex-row items-center justify-between mb-3">
            <Text className="text-lg font-bold text-foreground">Trending Products</Text>
            <TouchableOpacity onPress={() => router.push("/(tabs)/search")}>
              <Text className="text-sm text-primary font-semibold">View All</Text>
            </TouchableOpacity>
          </View>

          <View className="gap-2">
            {TRENDING_PRODUCTS.map((product) => (
              <TouchableOpacity
                key={product.id}
                className="flex-row items-center justify-between bg-surface rounded-lg p-4 border border-border active:opacity-80"
              >
                <View className="flex-1">
                  <Text className="text-sm font-semibold text-foreground">{product.name}</Text>
                  <Text className="text-xs text-muted mt-1">{product.category}</Text>
                </View>
                <View className="items-end">
                  <Text className="text-sm font-bold text-primary">{product.bestPrice}</Text>
                  <Text className="text-xs text-muted mt-1">{product.stores} stores</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Alerts Summary */}
        <View className="px-6 pb-8">
          <TouchableOpacity className="bg-gradient-to-r from-primary to-primary/80 rounded-lg p-4 flex-row items-center justify-between active:opacity-80">
            <View>
              <Text className="text-sm font-semibold text-background">Price Alerts</Text>
              <Text className="text-xs text-background/80 mt-1">3 active alerts</Text>
            </View>
            <Text className="text-2xl">🔔</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
