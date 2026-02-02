import { ScrollView, Text, View, TouchableOpacity, Dimensions } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useColors } from "@/hooks/use-colors";
import * as Haptics from "expo-haptics";

const MOCK_PRODUCT = {
  id: "1",
  name: "iPhone 15 Pro",
  brand: "Apple",
  category: "Electronics",
  barcode: "194253321234",
  price: 2499,
  image: "📱",
  specs: {
    "Display": "6.1-inch Super Retina XDR",
    "Processor": "A17 Pro",
    "Storage": "256GB",
    "Camera": "48MP Main",
    "Battery": "3200 mAh",
  },
  origin: {
    "Chipset Origin": "Taiwan",
    "Manufacturing Country": "China",
    "Assembly Country": "China",
  },
  priceHistory: [
    { date: "7 days ago", price: 2599 },
    { date: "14 days ago", price: 2499 },
    { date: "30 days ago", price: 2699 },
  ],
  stores: [
    { name: "Carrefour", country: "Tunisia", price: 2499, inStock: true },
    { name: "Mytek", country: "Tunisia", price: 2549, inStock: true },
    { name: "Amazon FR", country: "France", price: 999, inStock: true },
  ],
};

export default function ProductDetailScreen() {
  const router = useRouter();
  const colors = useColors();
  const params = useLocalSearchParams();

  const handleAddToWishlist = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  };

  const handleSetAlert = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleCompare = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push("/(tabs)/compare");
  };

  return (
    <ScreenContainer className="bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header with Back Button */}
        <View className="px-6 pt-4 pb-4 flex-row items-center justify-between">
          <TouchableOpacity onPress={() => router.back()} className="active:opacity-80">
            <Text className="text-2xl">‹</Text>
          </TouchableOpacity>
          <Text className="text-lg font-semibold text-foreground flex-1 text-center">Product Details</Text>
          <TouchableOpacity className="w-6 active:opacity-80">
            <Text className="text-lg">⋯</Text>
          </TouchableOpacity>
        </View>

        {/* Product Image */}
        <View className="px-6 pb-6">
          <View className="bg-surface rounded-lg p-12 items-center justify-center border border-border">
            <Text className="text-6xl">{MOCK_PRODUCT.image}</Text>
          </View>
        </View>

        {/* Product Info */}
        <View className="px-6 pb-6">
          <Text className="text-xs text-muted uppercase tracking-wider mb-2">{MOCK_PRODUCT.category}</Text>
          <Text className="text-2xl font-bold text-foreground mb-1">{MOCK_PRODUCT.name}</Text>
          <Text className="text-sm text-muted mb-4">{MOCK_PRODUCT.brand}</Text>

          {/* Price */}
          <View className="bg-primary/10 rounded-lg p-4 mb-4">
            <Text className="text-xs text-muted mb-1">Best Price</Text>
            <Text className="text-3xl font-bold text-primary">{MOCK_PRODUCT.price} TND</Text>
            <Text className="text-xs text-muted mt-2">Available at {MOCK_PRODUCT.stores.length} stores</Text>
          </View>

          {/* Barcode */}
          <View className="bg-surface rounded-lg p-3 border border-border mb-4">
            <Text className="text-xs text-muted mb-1">Barcode (EAN)</Text>
            <Text className="text-sm font-mono text-foreground">{MOCK_PRODUCT.barcode}</Text>
          </View>
        </View>

        {/* Specifications */}
        <View className="px-6 pb-6">
          <Text className="text-sm font-bold text-foreground mb-3">Specifications</Text>
          <View className="bg-surface rounded-lg border border-border overflow-hidden">
            {Object.entries(MOCK_PRODUCT.specs).map(([key, value], index) => (
              <View
                key={key}
                className={`flex-row items-center justify-between p-4 ${
                  index !== Object.entries(MOCK_PRODUCT.specs).length - 1 ? "border-b border-border" : ""
                }`}
              >
                <Text className="text-sm text-muted">{key}</Text>
                <Text className="text-sm font-semibold text-foreground">{value}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Origin Information */}
        <View className="px-6 pb-6">
          <Text className="text-sm font-bold text-foreground mb-3">Origin Information</Text>
          <View className="bg-surface rounded-lg border border-border overflow-hidden">
            {Object.entries(MOCK_PRODUCT.origin).map(([key, value], index) => (
              <View
                key={key}
                className={`flex-row items-center justify-between p-4 ${
                  index !== Object.entries(MOCK_PRODUCT.origin).length - 1 ? "border-b border-border" : ""
                }`}
              >
                <Text className="text-sm text-muted">{key}</Text>
                <Text className="text-sm font-semibold text-foreground">{value}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Price History */}
        <View className="px-6 pb-6">
          <Text className="text-sm font-bold text-foreground mb-3">Price History</Text>
          <View className="bg-surface rounded-lg border border-border overflow-hidden">
            {MOCK_PRODUCT.priceHistory.map((item, index) => (
              <View
                key={index}
                className={`flex-row items-center justify-between p-4 ${
                  index !== MOCK_PRODUCT.priceHistory.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <Text className="text-sm text-muted">{item.date}</Text>
                <Text className="text-sm font-semibold text-foreground">{item.price} TND</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Available at Stores */}
        <View className="px-6 pb-6">
          <Text className="text-sm font-bold text-foreground mb-3">Available at Stores</Text>
          <View className="gap-2">
            {MOCK_PRODUCT.stores.map((store, index) => (
              <TouchableOpacity
                key={index}
                className="bg-surface rounded-lg p-4 border border-border flex-row items-center justify-between active:opacity-80"
              >
                <View>
                  <Text className="text-sm font-semibold text-foreground">{store.name}</Text>
                  <Text className="text-xs text-muted mt-1">{store.country}</Text>
                </View>
                <View className="items-end">
                  <Text className="text-sm font-bold text-primary">{store.price} TND</Text>
                  <Text className="text-xs text-success mt-1">{store.inStock ? "In Stock" : "Out of Stock"}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Action Buttons */}
        <View className="px-6 pb-8 gap-3">
          <TouchableOpacity
            onPress={handleCompare}
            className="bg-primary rounded-lg py-4 items-center active:opacity-80"
          >
            <Text className="text-sm font-semibold text-background">Compare with Another Product</Text>
          </TouchableOpacity>

          <View className="flex-row gap-2">
            <TouchableOpacity
              onPress={handleAddToWishlist}
              className="flex-1 bg-surface border border-border rounded-lg py-3 items-center active:opacity-80"
            >
              <Text className="text-lg">❤️</Text>
              <Text className="text-xs font-semibold text-foreground mt-1">Wishlist</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={handleSetAlert}
              className="flex-1 bg-surface border border-border rounded-lg py-3 items-center active:opacity-80"
            >
              <Text className="text-lg">🔔</Text>
              <Text className="text-xs font-semibold text-foreground mt-1">Alert</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
