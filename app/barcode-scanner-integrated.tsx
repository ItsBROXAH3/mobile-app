import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter } from "expo-router";
import { useColors } from "@/hooks/use-colors";
import { useState, useEffect } from "react";
import * as Haptics from "expo-haptics";
import { trpc } from "@/lib/trpc";

export default function BarcodeScanner() {
  const router = useRouter();
  const colors = useColors();
  const [scannedBarcode, setScannedBarcode] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(true);

  // Query product by barcode
  const { data: product, isLoading, error } = trpc.products.getByBarcode.useQuery(
    { barcode: scannedBarcode || "" },
    { enabled: !!scannedBarcode }
  );

  useEffect(() => {
    if (product) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      // Navigate to product detail with the found product
      router.push({
        pathname: "/product-detail",
        params: { productId: product.id },
      });
    }
  }, [product]);

  const handleManualInput = (barcode: string) => {
    if (barcode.length >= 8) {
      setScannedBarcode(barcode);
      setIsScanning(false);
    }
  };

  const handleRetry = () => {
    setScannedBarcode(null);
    setIsScanning(true);
  };

  return (
    <ScreenContainer className="bg-background">
      <View className="flex-1 items-center justify-center px-6">
        {isScanning ? (
          <>
            {/* Scanner Placeholder */}
            <View className="w-64 h-64 rounded-2xl border-4 border-primary border-dashed items-center justify-center mb-8 bg-primary/5">
              <Text className="text-6xl mb-4">📱</Text>
              <Text className="text-sm text-muted text-center">Position barcode in frame</Text>
            </View>

            <Text className="text-2xl font-bold text-foreground mb-2">Scan Barcode</Text>
            <Text className="text-sm text-muted text-center mb-8">
              Point your camera at a product barcode to scan it instantly
            </Text>

            {/* Manual Input Option */}
            <View className="w-full bg-surface rounded-lg p-4 border border-border">
              <Text className="text-xs font-semibold text-foreground mb-2">Or enter barcode manually:</Text>
              <View className="flex-row gap-2">
                <TouchableOpacity
                  onPress={() => handleManualInput("194252065926")}
                  className="flex-1 bg-primary/10 rounded-lg p-3 border border-primary/30 active:opacity-80"
                >
                  <Text className="text-xs text-primary font-semibold text-center">iPhone 15 Pro</Text>
                  <Text className="text-xs text-primary/70 text-center">194252065926</Text>
                </TouchableOpacity>
              </View>
            </View>
          </>
        ) : isLoading ? (
          <>
            <ActivityIndicator size="large" color={colors.primary} />
            <Text className="text-sm text-muted mt-4">Searching for product...</Text>
          </>
        ) : error ? (
          <>
            <Text className="text-4xl mb-4">❌</Text>
            <Text className="text-lg font-bold text-error mb-2">Product Not Found</Text>
            <Text className="text-sm text-muted text-center mb-6">
              The barcode "{scannedBarcode}" was not found in our database
            </Text>
            <TouchableOpacity
              onPress={handleRetry}
              className="bg-primary rounded-lg px-6 py-3 active:opacity-80"
            >
              <Text className="text-white font-semibold">Try Again</Text>
            </TouchableOpacity>
          </>
        ) : null}

        {/* Close Button */}
        <TouchableOpacity
          onPress={() => router.back()}
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-surface border border-border items-center justify-center active:opacity-80"
        >
          <Text className="text-lg">✕</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}
