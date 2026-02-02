import { ScrollView, Text, View, TouchableOpacity, Modal, FlatList } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter } from "expo-router";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";
import * as Haptics from "expo-haptics";

// Support flexible comparison: any product + any store combination from global search
// Products and stores are now dynamically fetched from global search results

export default function CompareScreen() {
  const router = useRouter();
  const colors = useColors();
  const [productA, setProductA] = useState<any>(null);
  const [productB, setProductB] = useState<any>(null);
  const [storeA, setStoreA] = useState<any>(null);
  const [storeB, setStoreB] = useState<any>(null);
  const [showProductModal, setShowProductModal] = useState<"a" | "b" | null>(null);
  const [showStoreModal, setShowStoreModal] = useState<"a" | "b" | null>(null);

  const handleProductSelect = (product: any, side: "a" | "b") => {
    if (side === "a") {
      setProductA(product);
    } else {
      setProductB(product);
    }
    setShowProductModal(null);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleStoreSelect = (store: any, side: "a" | "b") => {
    if (side === "a") {
      setStoreA(store);
    } else {
      setStoreB(store);
    }
    setShowStoreModal(null);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const isComparisonReady = productA && productB && storeA && storeB;

  // Mock comparison calculation
  const getComparisonResult = () => {
    if (!isComparisonReady) return null;

    const priceA = productA.price;
    const priceB = productB.price;
    const difference = Math.abs(priceA - priceB);
    const cheaper = priceA < priceB ? "A" : "B";

    return {
      priceA,
      priceB,
      difference,
      cheaper,
      savingsPercent: ((difference / Math.max(priceA, priceB)) * 100).toFixed(1),
    };
  };

  const comparison = getComparisonResult();

  return (
    <ScreenContainer className="bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-6 pt-4 pb-4">
          <Text className="text-2xl font-bold text-foreground">Compare Products</Text>
          <Text className="text-sm text-muted mt-1">Select products and stores to compare</Text>
        </View>

        {/* Product A Section */}
        <View className="px-6 pb-4">
          <Text className="text-sm font-semibold text-foreground mb-3">Product A</Text>
          <TouchableOpacity
            onPress={() => setShowProductModal("a")}
            className="bg-surface rounded-lg p-4 border border-border mb-3 active:opacity-80"
          >
            {productA ? (
              <View>
                <Text className="text-sm font-semibold text-foreground">{productA.name}</Text>
                <Text className="text-xs text-muted mt-1">{productA.brand}</Text>
                <Text className="text-lg font-bold text-primary mt-2">{productA.price} TND</Text>
              </View>
            ) : (
              <View className="items-center py-4">
                <Text className="text-2xl mb-2">🔍</Text>
                <Text className="text-sm text-muted">Select a product</Text>
              </View>
            )}
          </TouchableOpacity>

          <Text className="text-sm font-semibold text-foreground mb-3">Store A</Text>
          <TouchableOpacity
            onPress={() => setShowStoreModal("a")}
            className="bg-surface rounded-lg p-4 border border-border active:opacity-80"
          >
            {storeA ? (
              <View>
                <Text className="text-sm font-semibold text-foreground">{storeA.name}</Text>
                <Text className="text-xs text-muted mt-1">{storeA.country}</Text>
              </View>
            ) : (
              <View className="items-center py-4">
                <Text className="text-2xl mb-2">🏪</Text>
                <Text className="text-sm text-muted">Select a store</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* VS Divider */}
        <View className="px-6 py-4">
          <View className="flex-row items-center gap-3">
            <View className="flex-1 h-px bg-border" />
            <Text className="text-lg font-bold text-primary">VS</Text>
            <View className="flex-1 h-px bg-border" />
          </View>
        </View>

        {/* Product B Section */}
        <View className="px-6 pb-6">
          <Text className="text-sm font-semibold text-foreground mb-3">Product B</Text>
          <TouchableOpacity
            onPress={() => setShowProductModal("b")}
            className="bg-surface rounded-lg p-4 border border-border mb-3 active:opacity-80"
          >
            {productB ? (
              <View>
                <Text className="text-sm font-semibold text-foreground">{productB.name}</Text>
                <Text className="text-xs text-muted mt-1">{productB.brand}</Text>
                <Text className="text-lg font-bold text-primary mt-2">{productB.price} TND</Text>
              </View>
            ) : (
              <View className="items-center py-4">
                <Text className="text-2xl mb-2">🔍</Text>
                <Text className="text-sm text-muted">Select a product</Text>
              </View>
            )}
          </TouchableOpacity>

          <Text className="text-sm font-semibold text-foreground mb-3">Store B</Text>
          <TouchableOpacity
            onPress={() => setShowStoreModal("b")}
            className="bg-surface rounded-lg p-4 border border-border active:opacity-80"
          >
            {storeB ? (
              <View>
                <Text className="text-sm font-semibold text-foreground">{storeB.name}</Text>
                <Text className="text-xs text-muted mt-1">{storeB.country}</Text>
              </View>
            ) : (
              <View className="items-center py-4">
                <Text className="text-2xl mb-2">🏪</Text>
                <Text className="text-sm text-muted">Select a store</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Comparison Results */}
        {isComparisonReady && comparison && (
          <View className="px-6 pb-8">
            <View className="bg-primary/10 rounded-lg p-6 border border-primary/20">
              <Text className="text-sm font-semibold text-primary mb-4 text-center">Comparison Results</Text>

              <View className="flex-row gap-3 mb-4">
                <View className="flex-1 bg-background rounded-lg p-4 items-center">
                  <Text className="text-xs text-muted mb-2">Product A</Text>
                  <Text className="text-lg font-bold text-foreground">{comparison.priceA} TND</Text>
                </View>
                <View className="flex-1 bg-background rounded-lg p-4 items-center">
                  <Text className="text-xs text-muted mb-2">Product B</Text>
                  <Text className="text-lg font-bold text-foreground">{comparison.priceB} TND</Text>
                </View>
              </View>

              <View className="bg-background rounded-lg p-4 mb-4">
                <View className="flex-row items-center justify-between mb-2">
                  <Text className="text-sm text-muted">Price Difference</Text>
                  <Text className="text-lg font-bold text-success">{comparison.difference} TND</Text>
                </View>
                <View className="flex-row items-center justify-between">
                  <Text className="text-sm text-muted">Savings</Text>
                  <Text className="text-lg font-bold text-success">{comparison.savingsPercent}%</Text>
                </View>
              </View>

              <View className="bg-success/10 rounded-lg p-3 mb-4">
                <Text className="text-sm font-semibold text-success text-center">
                  Product {comparison.cheaper} is cheaper! 🎉
                </Text>
              </View>

              <View className="flex-row gap-2">
                <TouchableOpacity className="flex-1 bg-primary rounded-lg py-3 items-center active:opacity-80">
                  <Text className="text-sm font-semibold text-background">Save Comparison</Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-1 bg-surface border border-border rounded-lg py-3 items-center active:opacity-80">
                  <Text className="text-sm font-semibold text-foreground">Share</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        {!isComparisonReady && (
          <View className="px-6 pb-8">
            <View className="bg-surface rounded-lg p-6 border border-border items-center">
              <Text className="text-2xl mb-2">📊</Text>
              <Text className="text-sm text-muted text-center">Select products and stores to see comparison results</Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Product Selection Modal */}
      <Modal
        visible={showProductModal !== null}
        transparent
        animationType="slide"
        onRequestClose={() => setShowProductModal(null)}
      >
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-background rounded-t-2xl p-6 max-h-96">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-lg font-bold text-foreground">Select Product</Text>
              <TouchableOpacity onPress={() => setShowProductModal(null)}>
                <Text className="text-xl text-muted">✕</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={MOCK_PRODUCTS}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleProductSelect(item, showProductModal!)}
                  className="bg-surface rounded-lg p-4 mb-2 border border-border active:opacity-80"
                >
                  <Text className="text-sm font-semibold text-foreground">{item.name}</Text>
                  <Text className="text-xs text-muted mt-1">{item.brand}</Text>
                  <Text className="text-sm font-bold text-primary mt-2">{item.price} TND</Text>
                </TouchableOpacity>
              )}
              scrollEnabled
            />
          </View>
        </View>
      </Modal>

      {/* Store Selection Modal */}
      <Modal
        visible={showStoreModal !== null}
        transparent
        animationType="slide"
        onRequestClose={() => setShowStoreModal(null)}
      >
        <View className="flex-1 bg-black/50 justify-end">
          <View className="bg-background rounded-t-2xl p-6 max-h-96">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-lg font-bold text-foreground">Select Store</Text>
              <TouchableOpacity onPress={() => setShowStoreModal(null)}>
                <Text className="text-xl text-muted">✕</Text>
              </TouchableOpacity>
            </View>

            <FlatList
              data={MOCK_STORES}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => handleStoreSelect(item, showStoreModal!)}
                  className="bg-surface rounded-lg p-4 mb-2 border border-border active:opacity-80"
                >
                  <Text className="text-sm font-semibold text-foreground">{item.name}</Text>
                  <Text className="text-xs text-muted mt-1">{item.country} • {item.type}</Text>
                </TouchableOpacity>
              )}
              scrollEnabled
            />
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}
