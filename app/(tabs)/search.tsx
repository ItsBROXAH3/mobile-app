import { ScrollView, Text, View, TouchableOpacity, TextInput, ActivityIndicator, FlatList, Modal } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useGlobalSearch } from "@/hooks/use-global-search";
import { useColors } from "@/hooks/use-colors";
import { useState } from "react";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";

export default function SearchScreen() {
  const router = useRouter();
  const colors = useColors();
  const [searchInput, setSearchInput] = useState("");
  const [sortBy, setSortBy] = useState<"price" | "store" | "country" | "rating">("price");
  const [showCountryFilter, setShowCountryFilter] = useState(false);
  
  const {
    query,
    isSearching,
    results,
    selectedCountries,
    search,
    reset,
    updateCountries,
    getAvailableCountries,
    getBestPrice,
    getPriceRange,
    getResultsByCountry,
  } = useGlobalSearch();

  const handleSearch = async () => {
    if (searchInput.length < 2) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    await search(searchInput);
  };

  const handleClear = () => {
    setSearchInput("");
    reset();
  };

  const toggleCountry = (countryCode: string) => {
    const updated = selectedCountries.includes(countryCode)
      ? selectedCountries.filter((c) => c !== countryCode)
      : [...selectedCountries, countryCode];
    updateCountries(updated);
  };

  const sortedResults = [...results].sort((a, b) => {
    if (sortBy === "price") return a.price - b.price;
    if (sortBy === "store") return a.store.localeCompare(b.store);
    if (sortBy === "country") return a.country.localeCompare(b.country);
    if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
    return 0;
  });

  const renderProductResult = ({ item }: { item: any }) => (
    <TouchableOpacity
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        router.push({
          pathname: "/product-detail",
          params: {
            productName: query,
            store: item.store,
            price: item.price,
            currency: item.currency,
            country: item.countryCode,
            url: item.url,
          },
        });
      }}
      className="bg-surface rounded-lg p-4 border border-border active:opacity-80 mb-3"
    >
      {/* Store & Country */}
      <View className="flex-row items-center justify-between mb-2">
        <View className="flex-1">
          <Text className="text-sm font-bold text-foreground">{item.store}</Text>
          <Text className="text-xs text-muted mt-1">📍 {item.country}</Text>
        </View>
        <View
          className={`px-2 py-1 rounded ${
            item.availability === "in_stock" ? "bg-success/20" : "bg-error/20"
          }`}
        >
          <Text
            className={`text-xs font-semibold ${
              item.availability === "in_stock" ? "text-success" : "text-error"
            }`}
          >
            {item.availability === "in_stock" ? "✓" : "✗"}
          </Text>
        </View>
      </View>

      {/* Price */}
      <View className="flex-row items-baseline gap-2 mb-2">
        <Text className="text-2xl font-bold text-primary">
          {item.price.toFixed(2)}
        </Text>
        <Text className="text-sm text-muted">{item.currency}</Text>
        {item.discount && (
          <View className="bg-error/20 px-2 py-1 rounded">
            <Text className="text-xs font-bold text-error">-{item.discount}%</Text>
          </View>
        )}
      </View>

      {/* Rating & Shipping */}
      <View className="flex-row items-center justify-between mb-3 pb-3 border-b border-border/50">
        {item.rating && (
          <View className="flex-row items-center gap-1">
            <Text className="text-xs">⭐ {item.rating}</Text>
            {item.reviews && <Text className="text-xs text-muted">({item.reviews})</Text>}
          </View>
        )}
        {item.shipping && (
          <Text className="text-xs text-muted">
            🚚 {item.shipping.estimatedDays} days
          </Text>
        )}
      </View>

      {/* View Store Button */}
      <TouchableOpacity>
        <Text className="text-xs text-primary font-semibold">
          View on Store →
        </Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );

  const availableCountries = getAvailableCountries();
  const priceRange = getPriceRange();
  const bestPrice = getBestPrice();

  return (
    <ScreenContainer className="bg-background">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Header */}
        <View className="px-6 pt-4 pb-4">
          <Text className="text-2xl font-bold text-foreground">Global Search</Text>
          <Text className="text-xs text-muted mt-1">Search products worldwide</Text>
        </View>

        {/* Search Input */}
        <View className="px-6 pb-4 gap-3">
          <TextInput
            placeholder="Search any product globally..."
            value={searchInput}
            onChangeText={setSearchInput}
            onSubmitEditing={handleSearch}
            className="bg-surface border border-border rounded-lg px-4 py-3 text-foreground"
            placeholderTextColor={colors.muted}
            returnKeyType="search"
          />

          {/* Country Filter Button */}
          <TouchableOpacity
            onPress={() => setShowCountryFilter(true)}
            className="bg-surface border border-border rounded-lg px-4 py-3 flex-row items-center justify-between"
          >
            <Text className="text-sm text-foreground">
              🌍 {selectedCountries.length} countries selected
            </Text>
            <Text className="text-lg">›</Text>
          </TouchableOpacity>

          {/* Search Button */}
          <TouchableOpacity
            onPress={handleSearch}
            disabled={isSearching || searchInput.length < 2}
            className={`rounded-lg py-3 items-center ${
              isSearching || searchInput.length < 2 ? "bg-primary/50" : "bg-primary"
            }`}
          >
            {isSearching ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white font-semibold">Search Worldwide</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Results */}
        {query && (
          <View className="px-6 pb-6">
            {/* Results Header */}
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-sm font-semibold text-foreground">
                Found {results.length} results for "{query}"
              </Text>
              {results.length > 0 && (
                <TouchableOpacity onPress={handleClear}>
                  <Text className="text-xs text-primary">Clear</Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Sort Options */}
            {results.length > 0 && (
              <View className="flex-row gap-2 mb-4">
                {(["price", "store", "country", "rating"] as const).map((option) => (
                  <TouchableOpacity
                    key={option}
                    onPress={() => setSortBy(option)}
                    className={`px-3 py-2 rounded-full border ${
                      sortBy === option
                        ? "bg-primary border-primary"
                        : "bg-surface border-border"
                    }`}
                  >
                    <Text
                      className={`text-xs font-semibold ${
                        sortBy === option ? "text-white" : "text-foreground"
                      }`}
                    >
                      {option === "price" ? "💰" : option === "store" ? "🏪" : option === "country" ? "🌍" : "⭐"}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}

            {/* Price Range Summary */}
            {priceRange && results.length > 0 && (
              <View className="bg-primary/10 rounded-lg p-4 mb-4 border border-primary/30">
                <Text className="text-xs font-semibold text-primary mb-2">💡 Price Range</Text>
                <View className="flex-row items-center justify-between">
                  <View>
                    <Text className="text-xs text-primary/70">Lowest</Text>
                    <Text className="text-lg font-bold text-primary">
                      {priceRange.min.toFixed(2)}
                    </Text>
                  </View>
                  <View className="items-center">
                    <Text className="text-xs text-primary/70">Average</Text>
                    <Text className="text-lg font-bold text-primary">
                      {priceRange.average.toFixed(2)}
                    </Text>
                  </View>
                  <View className="items-end">
                    <Text className="text-xs text-primary/70">Highest</Text>
                    <Text className="text-lg font-bold text-primary">
                      {priceRange.max.toFixed(2)}
                    </Text>
                  </View>
                </View>
              </View>
            )}

            {/* Results List */}
            {sortedResults.length > 0 ? (
              <View>
                <FlatList
                  data={sortedResults}
                  renderItem={renderProductResult}
                  keyExtractor={(item, index) => `${item.store}-${index}`}
                  scrollEnabled={false}
                />

                {/* Best Deal Highlight */}
                {bestPrice && (
                  <View className="bg-success/10 border border-success/30 rounded-lg p-4 mt-4">
                    <Text className="text-xs font-semibold text-success mb-2">💰 Best Deal</Text>
                    <Text className="text-sm text-foreground font-bold">
                      {bestPrice.store}
                    </Text>
                    <Text className="text-lg font-bold text-success">
                      {bestPrice.price.toFixed(2)} {bestPrice.currency}
                    </Text>
                    <Text className="text-xs text-success/80 mt-1">
                      Save {(priceRange?.max || 0) - bestPrice.price} vs most expensive
                    </Text>
                  </View>
                )}
              </View>
            ) : (
              !isSearching && (
                <View className="py-12 items-center">
                  <Text className="text-2xl mb-2">🔍</Text>
                  <Text className="text-sm text-muted">No results found</Text>
                  <Text className="text-xs text-muted/70 text-center mt-2">
                    Try a different search term or select more countries
                  </Text>
                </View>
              )
            )}
          </View>
        )}

        {/* Info Section */}
        {!query && (
          <View className="px-6 pb-6">
            <View className="bg-primary/10 rounded-lg p-4 border border-primary/30">
              <Text className="text-xs font-semibold text-primary mb-2">🌐 Global Search</Text>
              <Text className="text-xs text-primary/80 leading-relaxed">
                Search for any product across stores worldwide. Compare prices in different countries and currencies. Find the best deals globally!
              </Text>
            </View>
          </View>
        )}
      </ScrollView>

      {/* Country Filter Modal */}
      <Modal
        visible={showCountryFilter}
        animationType="slide"
        transparent
        onRequestClose={() => setShowCountryFilter(false)}
      >
        <View className="flex-1 bg-black/50">
          <View className="flex-1 bg-background mt-auto rounded-t-2xl">
            {/* Header */}
            <View className="flex-row items-center justify-between px-6 py-4 border-b border-border">
              <Text className="text-lg font-bold text-foreground">Select Countries</Text>
              <TouchableOpacity onPress={() => setShowCountryFilter(false)}>
                <Text className="text-2xl text-foreground">✕</Text>
              </TouchableOpacity>
            </View>

            {/* Country List */}
            <ScrollView className="flex-1 px-6 py-4">
              {availableCountries.map((country) => (
                <TouchableOpacity
                  key={country.code}
                  onPress={() => toggleCountry(country.code)}
                  className="flex-row items-center justify-between py-3 border-b border-border/50"
                >
                  <View className="flex-1">
                    <Text className="text-sm font-semibold text-foreground">
                      {country.name}
                    </Text>
                    <Text className="text-xs text-muted">{country.region}</Text>
                  </View>
                  <View
                    className={`w-6 h-6 rounded border-2 items-center justify-center ${
                      selectedCountries.includes(country.code)
                        ? "bg-primary border-primary"
                        : "border-border"
                    }`}
                  >
                    {selectedCountries.includes(country.code) && (
                      <Text className="text-white font-bold">✓</Text>
                    )}
                  </View>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Footer */}
            <View className="px-6 py-4 border-t border-border gap-3">
              <TouchableOpacity
                onPress={() => setShowCountryFilter(false)}
                className="bg-primary rounded-lg py-3 items-center"
              >
                <Text className="text-white font-semibold">Done</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}
