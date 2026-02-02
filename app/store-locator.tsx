import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator, Linking } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useRouter, useLocalSearchParams } from "expo-router";
import { useColors } from "@/hooks/use-colors";
import { useState, useEffect } from "react";
import * as Location from "expo-location";
import * as Haptics from "expo-haptics";
import { trpc } from "@/lib/trpc";

interface Store {
  id: number;
  name: string;
  city: string;
  address: string;
  phone: string;
  countryCode: string;
  distance?: number;
}

export default function StoreLocator() {
  const router = useRouter();
  const colors = useColors();
  const { productId } = useLocalSearchParams<{ productId: string }>();

  const [userLocation, setUserLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [stores, setStores] = useState<Store[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedStore, setSelectedStore] = useState<number | null>(null);

  // Get user's current location
  useEffect(() => {
    requestLocationPermission();
  }, []);

  const requestLocationPermission = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status === "granted") {
        const location = await Location.getCurrentPositionAsync({});
        setUserLocation({
          latitude: location.coords.latitude,
          longitude: location.coords.longitude,
        });
      }
      // Load stores even if location permission denied
      loadStores();
    } catch (error) {
      console.error("Location error:", error);
      loadStores();
    }
  };

  const loadStores = async () => {
    try {
      setIsLoading(true);
      // Mock store data - in production, query from your database
      const mockStores: Store[] = [
        {
          id: 1,
          name: "Carrefour Tunisia",
          city: "Tunis",
          address: "Centre Commercial Tunis City",
          phone: "+216 71 123 456",
          countryCode: "TN",
        },
        {
          id: 2,
          name: "Monoprix Tunisia",
          city: "Tunis",
          address: "Avenue Habib Bourguiba",
          phone: "+216 71 234 567",
          countryCode: "TN",
        },
        {
          id: 3,
          name: "Géant Casino Tunisia",
          city: "Sfax",
          address: "Centre Commercial Sfax",
          phone: "+216 74 345 678",
          countryCode: "TN",
        },
        {
          id: 6,
          name: "Carrefour France",
          city: "Paris",
          address: "15 Rue de Rivoli",
          phone: "+33 1 42 60 82 00",
          countryCode: "FR",
        },
        {
          id: 8,
          name: "Fnac France",
          city: "Paris",
          address: "74 Avenue des Champs-Élysées",
          phone: "+33 1 53 53 64 64",
          countryCode: "FR",
        },
      ];

      // Calculate distance if user location available
      if (userLocation) {
        mockStores.forEach((store) => {
          // Simple distance calculation (in production, use real coordinates)
          store.distance = Math.floor(Math.random() * 50) + 1; // 1-50 km
        });
        mockStores.sort((a, b) => (a.distance || 0) - (b.distance || 0));
      }

      setStores(mockStores);
    } catch (error) {
      console.error("Failed to load stores:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCallStore = (phone: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Linking.openURL(`tel:${phone}`);
  };

  const handleGetDirections = (address: string, city: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const query = encodeURIComponent(`${address}, ${city}`);
    Linking.openURL(`https://maps.google.com/?q=${query}`);
  };

  return (
    <ScreenContainer className="bg-background">
      <View className="flex-1">
        {/* Header */}
        <View className="px-6 pt-4 pb-4 flex-row items-center justify-between">
          <View>
            <Text className="text-2xl font-bold text-foreground">Store Locator</Text>
            <Text className="text-xs text-muted mt-1">Find nearby stores</Text>
          </View>
          <TouchableOpacity
            onPress={() => router.back()}
            className="w-10 h-10 rounded-full bg-surface border border-border items-center justify-center active:opacity-80"
          >
            <Text className="text-lg">✕</Text>
          </TouchableOpacity>
        </View>

        {isLoading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color={colors.primary} />
            <Text className="text-sm text-muted mt-4">Loading nearby stores...</Text>
          </View>
        ) : (
          <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
            <View className="px-6 pb-6">
              {/* Location Info */}
              {userLocation && (
                <View className="bg-primary/10 rounded-lg p-4 border border-primary/30 mb-6">
                  <Text className="text-xs font-semibold text-primary mb-1">📍 Your Location</Text>
                  <Text className="text-xs text-primary/80">
                    Lat: {userLocation.latitude.toFixed(4)}, Lon: {userLocation.longitude.toFixed(4)}
                  </Text>
                </View>
              )}

              {/* Stores List */}
              <View className="gap-3">
                {stores.map((store) => (
                  <TouchableOpacity
                    key={store.id}
                    onPress={() => setSelectedStore(selectedStore === store.id ? null : store.id)}
                    className={`rounded-lg border p-4 active:opacity-80 ${
                      selectedStore === store.id ? "bg-primary/10 border-primary" : "bg-surface border-border"
                    }`}
                  >
                    {/* Store Header */}
                    <View className="flex-row items-start justify-between mb-3">
                      <View className="flex-1">
                        <Text className="text-sm font-bold text-foreground">{store.name}</Text>
                        <Text className="text-xs text-muted mt-1">
                          {store.city}, {store.countryCode}
                        </Text>
                      </View>
                      {store.distance && (
                        <View className="bg-primary/20 rounded-full px-3 py-1">
                          <Text className="text-xs font-semibold text-primary">{store.distance} km</Text>
                        </View>
                      )}
                    </View>

                    {/* Store Details (Expanded) */}
                    {selectedStore === store.id && (
                      <View className="border-t border-border pt-3 gap-3">
                        {/* Address */}
                        <View className="flex-row gap-2">
                          <Text className="text-lg">📍</Text>
                          <View className="flex-1">
                            <Text className="text-xs text-muted">Address</Text>
                            <Text className="text-sm text-foreground">{store.address}</Text>
                          </View>
                        </View>

                        {/* Phone */}
                        <View className="flex-row gap-2">
                          <Text className="text-lg">📞</Text>
                          <View className="flex-1">
                            <Text className="text-xs text-muted">Phone</Text>
                            <Text className="text-sm text-foreground">{store.phone}</Text>
                          </View>
                        </View>

                        {/* Action Buttons */}
                        <View className="flex-row gap-2 mt-2">
                          <TouchableOpacity
                            onPress={() => handleCallStore(store.phone)}
                            className="flex-1 bg-primary rounded-lg py-2 items-center active:opacity-80"
                          >
                            <Text className="text-white text-xs font-semibold">Call Store</Text>
                          </TouchableOpacity>
                          <TouchableOpacity
                            onPress={() => handleGetDirections(store.address, store.city)}
                            className="flex-1 bg-primary/20 rounded-lg py-2 items-center border border-primary/30 active:opacity-80"
                          >
                            <Text className="text-primary text-xs font-semibold">Get Directions</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    )}
                  </TouchableOpacity>
                ))}
              </View>

              {/* Empty State */}
              {stores.length === 0 && (
                <View className="py-12 items-center">
                  <Text className="text-2xl mb-2">🏪</Text>
                  <Text className="text-sm font-semibold text-foreground">No stores found</Text>
                  <Text className="text-xs text-muted text-center mt-2">
                    This product is not available in nearby stores
                  </Text>
                </View>
              )}
            </View>
          </ScrollView>
        )}
      </View>
    </ScreenContainer>
  );
}
