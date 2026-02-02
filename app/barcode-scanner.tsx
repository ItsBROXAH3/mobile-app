import { View, Text, TouchableOpacity } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter } from "expo-router";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";
import * as Haptics from "expo-haptics";

export default function BarcodeScannerScreen() {
  const router = useRouter();
  const colors = useColors();
  const [torchEnabled, setTorchEnabled] = useState(false);
  const [scannedCode, setScannedCode] = useState<string | null>(null);

  const handleToggleTorch = () => {
    setTorchEnabled(!torchEnabled);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  };

  const handleCancel = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.back();
  };

  const handleScanSuccess = (code: string) => {
    setScannedCode(code);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    // Simulate search after scan
    setTimeout(() => {
      router.push("/(tabs)/search");
    }, 1500);
  };

  // Simulate barcode detection
  const simulateScan = () => {
    handleScanSuccess("5901234123457");
  };

  return (
    <ScreenContainer className="bg-black">
      <View className="flex-1 justify-center items-center">
        {/* Camera Viewfinder Placeholder */}
        <View className="w-64 h-64 border-2 border-primary rounded-lg mb-8 items-center justify-center bg-black/50">
          {scannedCode ? (
            <View className="items-center">
              <Text className="text-3xl mb-4">✓</Text>
              <Text className="text-sm text-primary text-center">Barcode Scanned!</Text>
              <Text className="text-xs text-muted mt-2 font-mono">{scannedCode}</Text>
            </View>
          ) : (
            <View className="items-center">
              <Text className="text-4xl mb-4">📱</Text>
              <Text className="text-sm text-muted text-center">Point camera at barcode</Text>
            </View>
          )}
        </View>

        {/* Scanning Indicator */}
        {!scannedCode && (
          <View className="mb-8">
            <Text className="text-sm text-muted text-center">Scanning...</Text>
          </View>
        )}

        {/* Torch Button */}
        <TouchableOpacity
          onPress={handleToggleTorch}
          className="absolute top-8 right-6 w-12 h-12 rounded-full bg-white/10 items-center justify-center active:opacity-80"
        >
          <Text className="text-2xl">{torchEnabled ? "💡" : "🔦"}</Text>
        </TouchableOpacity>

        {/* Cancel Button */}
        <TouchableOpacity
          onPress={handleCancel}
          className="absolute top-8 left-6 w-12 h-12 rounded-full bg-white/10 items-center justify-center active:opacity-80"
        >
          <Text className="text-2xl">✕</Text>
        </TouchableOpacity>

        {/* Simulate Scan Button (for demo) */}
        <TouchableOpacity
          onPress={simulateScan}
          className="absolute bottom-8 bg-primary rounded-full px-6 py-3 active:opacity-80"
        >
          <Text className="text-sm font-semibold text-background">Simulate Scan</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}
