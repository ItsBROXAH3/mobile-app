import { ScrollView, Text, View, TouchableOpacity, FlatList, Animated } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter } from "expo-router";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";
import * as Haptics from "expo-haptics";

const MOCK_WISHLIST = [
  {
    id: "1",
    name: "iPhone 15 Pro",
    brand: "Apple",
    bestPrice: 2499,
    previousPrice: 2699,
    stores: 12,
    priceChange: "down",
  },
  {
    id: "2",
    name: "MacBook Air M3",
    brand: "Apple",
    bestPrice: 3999,
    previousPrice: 3999,
    stores: 8,
    priceChange: "stable",
  },
  {
    id: "3",
    name: "Samsung Galaxy S24",
    brand: "Samsung",
    bestPrice: 2199,
    previousPrice: 2099,
    stores: 10,
    priceChange: "up",
  },
];

export default function WishlistScreen() {
  const router = useRouter();
  const colors = useColors();
  const [wishlist, setWishlist] = useState(MOCK_WISHLIST);
  const [sortBy, setSortBy] = useState<"price" | "date" | "discount">("price");

  const handleRemoveItem = (id: string) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setWishlist(wishlist.filter((item) => item.id !== id));
  };

  const handleSetAlert = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    // Navigate to alert creation modal
  };

  const handleRefresh = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    // Simulate refresh
  };

  const getPriceChangeIndicator = (change: string) => {
    switch (change) {
      case "down":
        return { icon: "📉", color: "text-success", label: "Price dropped" };
      case "up":
        return { icon: "📈", color: "text-error", label: "Price increased" };
      default:
        return { icon: "➡️", color: "text-muted", label: "Price stable" };
    }
  };

  const sortedWishlist = [...wishlist].sort((a, b) => {
    if (sortBy === "price") {
      return a.bestPrice - b.bestPrice;
    } else if (sortBy === "discount") {
      const discountA = a.previousPrice - a.bestPrice;
      const discountB = b.previousPrice - b.bestPrice;
      return discountB - discountA;
    }
    return 0;
  });

  return (
    <ScreenContainer className="bg-background">
      <View className="flex-1">
        {/* Header */}
        <View className="px-6 pt-4 pb-4">
          <View className="flex-row items-center justify-between mb-2">
            <Text className="text-2xl font-bold text-foreground">Wishlist</Text>
            <TouchableOpacity
              onPress={handleRefresh}
              className="w-10 h-10 rounded-full bg-surface items-center justify-center active:opacity-80"
            >
              <Text className="text-lg">🔄</Text>
            </TouchableOpacity>
          </View>
          <Text className="text-sm text-muted">{wishlist.length} saved products</Text>
        </View>

        {/* Sort Options */}
        <View className="px-6 pb-4">
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="gap-2">
            {(["price", "date", "discount"] as const).map((option) => (
              <TouchableOpacity
                key={option}
                onPress={() => setSortBy(option)}
                className={`px-4 py-2 rounded-full border ${
                  sortBy === option ? "bg-primary border-primary" : "bg-surface border-border"
                } active:opacity-80`}
              >
                <Text
                  className={`text-sm font-semibold capitalize ${
                    sortBy === option ? "text-background" : "text-foreground"
                  }`}
                >
                  {option === "discount" ? "Discount" : option === "date" ? "Recent" : "Price"}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Wishlist Items */}
        {wishlist.length > 0 ? (
          <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
            <View className="px-6 pb-8">
              <View className="gap-3">
                {sortedWishlist.map((item) => {
                  const priceIndicator = getPriceChangeIndicator(item.priceChange);
                  const discount = item.previousPrice - item.bestPrice;
                  const discountPercent = ((discount / item.previousPrice) * 100).toFixed(0);

                  return (
                    <View
                      key={item.id}
                      className="bg-surface rounded-lg p-4 border border-border overflow-hidden"
                    >
                      <View className="flex-row items-start justify-between mb-3">
                        <View className="flex-1">
                          <Text className="text-sm font-semibold text-foreground">{item.name}</Text>
                          <Text className="text-xs text-muted mt-1">{item.brand}</Text>
                        </View>
                        <TouchableOpacity
                          onPress={() => handleRemoveItem(item.id)}
                          className="ml-2 active:opacity-80"
                        >
                          <Text className="text-lg">✕</Text>
                        </TouchableOpacity>
                      </View>

                      {/* Price Info */}
                      <View className="bg-background rounded-lg p-3 mb-3">
                        <View className="flex-row items-baseline justify-between mb-2">
                          <Text className="text-lg font-bold text-primary">{item.bestPrice} TND</Text>
                          {discount > 0 && (
                            <Text className="text-xs bg-success/10 text-success px-2 py-1 rounded">
                              Save {discountPercent}%
                            </Text>
                          )}
                        </View>
                        {item.previousPrice !== item.bestPrice && (
                          <Text className="text-xs text-muted line-through">
                            Previous: {item.previousPrice} TND
                          </Text>
                        )}
                      </View>

                      {/* Price Change Indicator */}
                      <View className="flex-row items-center justify-between mb-3">
                        <View className="flex-row items-center gap-2">
                          <Text className="text-lg">{priceIndicator.icon}</Text>
                          <Text className={`text-xs font-semibold ${priceIndicator.color}`}>
                            {priceIndicator.label}
                          </Text>
                        </View>
                        <Text className="text-xs text-muted">{item.stores} stores</Text>
                      </View>

                      {/* Actions */}
                      <View className="flex-row gap-2">
                        <TouchableOpacity className="flex-1 bg-primary rounded-lg py-2 items-center active:opacity-80">
                          <Text className="text-xs font-semibold text-background">Compare</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                          onPress={() => handleSetAlert(item.id)}
                          className="flex-1 bg-surface border border-border rounded-lg py-2 items-center active:opacity-80"
                        >
                          <Text className="text-xs font-semibold text-foreground">Set Alert</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  );
                })}
              </View>
            </View>
          </ScrollView>
        ) : (
          <View className="flex-1 items-center justify-center px-6">
            <Text className="text-4xl mb-4">❤️</Text>
            <Text className="text-lg font-semibold text-foreground mb-2">No saved products</Text>
            <Text className="text-sm text-muted text-center mb-6">
              Start adding products to your wishlist to track prices
            </Text>
            <TouchableOpacity className="bg-primary rounded-lg px-6 py-3 active:opacity-80">
              <Text className="text-sm font-semibold text-background">Browse Products</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </ScreenContainer>
  );
}
