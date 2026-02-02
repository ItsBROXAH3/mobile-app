import { ScrollView, Text, View, TouchableOpacity, TextInput, Image } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter } from "expo-router";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";

export default function SubmitPriceScreen() {
  const router = useRouter();
  const colors = useColors();
  const [productName, setProductName] = useState("");
  const [storeName, setStoreName] = useState("");
  const [price, setPrice] = useState("");
  const [currency, setCurrency] = useState("TND");
  const [inStock, setInStock] = useState(true);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [notes, setNotes] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePickImage = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled) {
        setPhotoUri(result.assets[0].uri);
      }
    } catch (error) {
      console.error("Image picker error:", error);
    }
  };

  const handleTakePhoto = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    try {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled) {
        setPhotoUri(result.assets[0].uri);
      }
    } catch (error) {
      console.error("Camera error:", error);
    }
  };

  const handleSubmit = async () => {
    if (!productName || !storeName || !price) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    setIsSubmitting(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      // Simulate submission
      await new Promise((resolve) => setTimeout(resolve, 1500));

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.back();
    } catch (error) {
      console.error("Submission error:", error);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCancel = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.back();
  };

  return (
    <ScreenContainer className="bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="px-6 pt-4 pb-4 flex-row items-center justify-between">
          <TouchableOpacity onPress={handleCancel} className="active:opacity-80">
            <Text className="text-2xl">‹</Text>
          </TouchableOpacity>
          <Text className="text-lg font-semibold text-foreground flex-1 text-center">Submit Price</Text>
          <View className="w-6" />
        </View>

        {/* Info Banner */}
        <View className="px-6 pb-4">
          <View className="bg-primary/10 rounded-lg p-3 border border-primary/20">
            <Text className="text-xs text-primary font-semibold">💡 Help the Community</Text>
            <Text className="text-xs text-primary/80 mt-1">
              Share accurate prices to help others find the best deals
            </Text>
          </View>
        </View>

        {/* Form */}
        <View className="px-6 pb-6 gap-4">
          {/* Product Name */}
          <View>
            <Text className="text-sm font-semibold text-foreground mb-2">Product Name *</Text>
            <TextInput
              placeholder="e.g., iPhone 15 Pro"
              value={productName}
              onChangeText={setProductName}
              placeholderTextColor={colors.muted}
              className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
            />
          </View>

          {/* Store Name */}
          <View>
            <Text className="text-sm font-semibold text-foreground mb-2">Store Name *</Text>
            <TextInput
              placeholder="e.g., Carrefour Tunisia"
              value={storeName}
              onChangeText={setStoreName}
              placeholderTextColor={colors.muted}
              className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
            />
          </View>

          {/* Price */}
          <View className="flex-row gap-2">
            <View className="flex-1">
              <Text className="text-sm font-semibold text-foreground mb-2">Price *</Text>
              <TextInput
                placeholder="0.00"
                value={price}
                onChangeText={setPrice}
                keyboardType="decimal-pad"
                placeholderTextColor={colors.muted}
                className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
              />
            </View>
            <View className="w-24">
              <Text className="text-sm font-semibold text-foreground mb-2">Currency</Text>
              <TouchableOpacity className="bg-surface border border-border rounded-lg px-4 py-3 items-center justify-center">
                <Text className="text-sm font-semibold text-foreground">{currency}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Stock Status */}
          <View>
            <Text className="text-sm font-semibold text-foreground mb-2">Stock Status</Text>
            <View className="flex-row gap-2">
              <TouchableOpacity
                onPress={() => setInStock(true)}
                className={`flex-1 rounded-lg py-3 items-center border ${
                  inStock ? "bg-primary border-primary" : "bg-surface border-border"
                } active:opacity-80`}
              >
                <Text className={`text-sm font-semibold ${inStock ? "text-background" : "text-foreground"}`}>
                  In Stock
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setInStock(false)}
                className={`flex-1 rounded-lg py-3 items-center border ${
                  !inStock ? "bg-primary border-primary" : "bg-surface border-border"
                } active:opacity-80`}
              >
                <Text className={`text-sm font-semibold ${!inStock ? "text-background" : "text-foreground"}`}>
                  Out of Stock
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Photo Upload */}
          <View>
            <Text className="text-sm font-semibold text-foreground mb-2">Receipt/Photo (Optional)</Text>
            {photoUri ? (
              <View className="relative">
                <Image source={{ uri: photoUri }} className="w-full h-40 rounded-lg bg-surface" />
                <TouchableOpacity
                  onPress={() => setPhotoUri(null)}
                  className="absolute top-2 right-2 bg-error rounded-full w-8 h-8 items-center justify-center"
                >
                  <Text className="text-white font-bold">✕</Text>
                </TouchableOpacity>
              </View>
            ) : (
              <View className="gap-2">
                <TouchableOpacity
                  onPress={handleTakePhoto}
                  className="bg-surface border border-dashed border-border rounded-lg py-6 items-center active:opacity-80"
                >
                  <Text className="text-2xl mb-2">📷</Text>
                  <Text className="text-sm font-semibold text-foreground">Take Photo</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={handlePickImage}
                  className="bg-surface border border-dashed border-border rounded-lg py-6 items-center active:opacity-80"
                >
                  <Text className="text-2xl mb-2">🖼️</Text>
                  <Text className="text-sm font-semibold text-foreground">Choose from Gallery</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* Notes */}
          <View>
            <Text className="text-sm font-semibold text-foreground mb-2">Additional Notes</Text>
            <TextInput
              placeholder="Any special conditions? (e.g., promotion, warranty)"
              value={notes}
              onChangeText={setNotes}
              multiline
              numberOfLines={3}
              placeholderTextColor={colors.muted}
              className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
            />
          </View>

          {/* Trust Score Info */}
          <View className="bg-surface rounded-lg p-3 border border-border">
            <Text className="text-xs font-semibold text-foreground mb-1">🏆 Trust Score</Text>
            <Text className="text-xs text-muted">
              Accurate submissions increase your trust score and help you earn rewards
            </Text>
          </View>
        </View>

        {/* Action Buttons */}
        <View className="px-6 pb-8 gap-3">
          <TouchableOpacity
            onPress={handleSubmit}
            disabled={isSubmitting}
            className={`rounded-lg py-4 items-center ${isSubmitting ? "opacity-50" : ""}`}
            style={{ backgroundColor: colors.primary }}
          >
            <Text className="text-sm font-semibold text-background">
              {isSubmitting ? "Submitting..." : "Submit Price"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleCancel}
            className="bg-surface border border-border rounded-lg py-3 items-center active:opacity-80"
          >
            <Text className="text-sm font-semibold text-foreground">Cancel</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
