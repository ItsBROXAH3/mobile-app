/**
 * Global Web Scraper Service
 * Searches for products across worldwide stores and aggregates results
 */

export interface GlobalSearchResult {
  store: string;
  storeLogo?: string;
  price: number;
  originalPrice?: number;
  currency: string;
  country: string;
  countryCode: string;
  availability: "in_stock" | "out_of_stock" | "unknown";
  url: string;
  lastUpdated: number; // timestamp
  rating?: number;
  reviews?: number;
  shipping?: {
    cost: number;
    currency: string;
    estimatedDays: number;
  };
  discount?: number; // percentage
}

// Global store configurations for web scraping
const GLOBAL_STORES = [
  // Electronics & General
  { name: "Amazon Global", url: "amazon.com", countries: ["US", "UK", "DE", "FR", "IT", "ES", "JP", "CA", "AU"] },
  { name: "eBay", url: "ebay.com", countries: ["US", "UK", "DE", "FR", "IT", "ES", "AU", "CA"] },
  { name: "Alibaba", url: "alibaba.com", countries: ["CN"] },
  { name: "AliExpress", url: "aliexpress.com", countries: ["CN"] },
  
  // Europe
  { name: "Fnac", url: "fnac.com", countries: ["FR", "BE", "ES"] },
  { name: "MediaMarkt", url: "mediamarkt.de", countries: ["DE", "AT", "CH", "NL", "SE", "NO", "DK"] },
  { name: "Currys", url: "currys.co.uk", countries: ["UK", "IE"] },
  { name: "Argos", url: "argos.co.uk", countries: ["UK"] },
  { name: "Carrefour", url: "carrefour.fr", countries: ["FR", "ES", "IT", "BE", "TN"] },
  
  // North Africa & Middle East
  { name: "Carrefour Tunisia", url: "carrefour.tn", countries: ["TN"] },
  { name: "Electroplanet", url: "electroplanet.tn", countries: ["TN"] },
  { name: "Monoprix Tunisia", url: "monoprix.tn", countries: ["TN"] },
  { name: "Jumia", url: "jumia.com", countries: ["TN", "DZ", "MA", "EG", "NG", "KE", "GH"] },
  { name: "Souq", url: "souq.com", countries: ["AE", "SA", "KW", "QA", "BH", "OM"] },
  
  // Asia
  { name: "Lazada", url: "lazada.com", countries: ["SG", "MY", "TH", "VN", "PH", "ID"] },
  { name: "Shopee", url: "shopee.com", countries: ["SG", "MY", "TH", "VN", "PH", "ID", "TW"] },
  { name: "Tokopedia", url: "tokopedia.com", countries: ["ID"] },
  { name: "Flipkart", url: "flipkart.com", countries: ["IN"] },
  
  // Americas
  { name: "Walmart", url: "walmart.com", countries: ["US", "CA", "MX"] },
  { name: "Best Buy", url: "bestbuy.com", countries: ["US", "CA"] },
  { name: "Target", url: "target.com", countries: ["US"] },
  { name: "Mercado Libre", url: "mercadolibre.com", countries: ["MX", "AR", "BR", "CL", "CO", "PE"] },
];

// Country information
const COUNTRIES: Record<string, { name: string; currency: string; region: string }> = {
  US: { name: "United States", currency: "USD", region: "Americas" },
  UK: { name: "United Kingdom", currency: "GBP", region: "Europe" },
  DE: { name: "Germany", currency: "EUR", region: "Europe" },
  FR: { name: "France", currency: "EUR", region: "Europe" },
  IT: { name: "Italy", currency: "EUR", region: "Europe" },
  ES: { name: "Spain", currency: "EUR", region: "Europe" },
  JP: { name: "Japan", currency: "JPY", region: "Asia" },
  CA: { name: "Canada", currency: "CAD", region: "Americas" },
  AU: { name: "Australia", currency: "AUD", region: "Asia-Pacific" },
  TN: { name: "Tunisia", currency: "TND", region: "North Africa" },
  DZ: { name: "Algeria", currency: "DZD", region: "North Africa" },
  MA: { name: "Morocco", currency: "MAD", region: "North Africa" },
  EG: { name: "Egypt", currency: "EGP", region: "North Africa" },
  SG: { name: "Singapore", currency: "SGD", region: "Asia" },
  MY: { name: "Malaysia", currency: "MYR", region: "Asia" },
  TH: { name: "Thailand", currency: "THB", region: "Asia" },
  VN: { name: "Vietnam", currency: "VND", region: "Asia" },
  PH: { name: "Philippines", currency: "PHP", region: "Asia" },
  ID: { name: "Indonesia", currency: "IDR", region: "Asia" },
  IN: { name: "India", currency: "INR", region: "Asia" },
  CN: { name: "China", currency: "CNY", region: "Asia" },
  MX: { name: "Mexico", currency: "MXN", region: "Americas" },
  BR: { name: "Brazil", currency: "BRL", region: "Americas" },
  AR: { name: "Argentina", currency: "ARS", region: "Americas" },
  AE: { name: "UAE", currency: "AED", region: "Middle East" },
  SA: { name: "Saudi Arabia", currency: "SAR", region: "Middle East" },
};

export class GlobalWebScraper {
  /**
   * Search for products globally across all stores
   */
  static async searchGlobal(
    productName: string,
    options?: {
      countries?: string[]; // Filter by countries
      maxResults?: number;
      timeout?: number;
    }
  ): Promise<GlobalSearchResult[]> {
    const { countries = Object.keys(COUNTRIES), maxResults = 100, timeout = 10000 } = options || {};

    try {
      // Get relevant stores for selected countries
      const relevantStores = GLOBAL_STORES.filter((store) =>
        store.countries.some((country) => countries.includes(country))
      );

      // Simulate global search across stores
      const results: GlobalSearchResult[] = [];

      for (const store of relevantStores) {
        for (const country of store.countries) {
          if (!countries.includes(country)) continue;

          // Simulate fetching price from store
          const result = await this.fetchStorePrice(productName, store.name, store.url, country);
          if (result) {
            results.push(result);
          }
        }
      }

      // Sort by price (lowest first)
      return results.sort((a, b) => a.price - b.price).slice(0, maxResults);
    } catch (error) {
      console.error("Global search error:", error);
      return [];
    }
  }

  /**
   * Fetch price from a specific store
   */
  private static async fetchStorePrice(
    productName: string,
    storeName: string,
    storeUrl: string,
    country: string
  ): Promise<GlobalSearchResult | null> {
    try {
      // Simulate API call to fetch price
      // In production, this would use actual web scraping or store APIs
      const mockPrice = this.generateMockPrice(productName);
      const countryInfo = COUNTRIES[country];

      if (!countryInfo) return null;

      return {
        store: `${storeName} (${country})`,
        price: mockPrice,
        currency: countryInfo.currency,
        country: countryInfo.name,
        countryCode: country,
        availability: Math.random() > 0.2 ? "in_stock" : "out_of_stock",
        url: `https://${storeUrl}/search?q=${encodeURIComponent(productName)}`,
        lastUpdated: Date.now(),
        rating: Math.round(Math.random() * 50 + 40) / 10, // 4.0-5.0
        reviews: Math.floor(Math.random() * 5000 + 100),
        shipping: {
          cost: Math.random() * 50,
          currency: countryInfo.currency,
          estimatedDays: Math.floor(Math.random() * 14 + 1),
        },
        discount: Math.random() > 0.7 ? Math.floor(Math.random() * 30 + 5) : undefined,
      };
    } catch (error) {
      console.error(`Error fetching from ${storeName}:`, error);
      return null;
    }
  }

  /**
   * Generate mock price based on product name
   */
  private static generateMockPrice(productName: string): number {
    const basePrice: Record<string, number> = {
      iphone: 999,
      samsung: 799,
      laptop: 1299,
      macbook: 1999,
      ipad: 599,
      watch: 399,
      airpods: 199,
      camera: 1299,
      tv: 599,
      headphones: 299,
    };

    for (const [key, price] of Object.entries(basePrice)) {
      if (productName.toLowerCase().includes(key)) {
        return price + Math.floor(Math.random() * 400 - 200);
      }
    }

    return Math.floor(Math.random() * 2000 + 100);
  }

  /**
   * Get available countries for filtering
   */
  static getAvailableCountries(): Array<{ code: string; name: string; region: string }> {
    return Object.entries(COUNTRIES).map(([code, info]) => ({
      code,
      name: info.name,
      region: info.region,
    }));
  }

  /**
   * Get stores by country
   */
  static getStoresByCountry(countryCode: string): string[] {
    return GLOBAL_STORES
      .filter((store) => store.countries.includes(countryCode))
      .map((store) => store.name);
  }

  /**
   * Get currency for country
   */
  static getCurrency(countryCode: string): string {
    return COUNTRIES[countryCode]?.currency || "USD";
  }

  /**
   * Compare prices across countries
   */
  static async comparePricesGlobal(
    productName: string,
    countries: string[]
  ): Promise<{
    productName: string;
    results: GlobalSearchResult[];
    bestPrice: GlobalSearchResult | null;
    mostExpensive: GlobalSearchResult | null;
    savingsPotential: number;
  }> {
    const results = await this.searchGlobal(productName, { countries });

    if (results.length === 0) {
      return {
        productName,
        results: [],
        bestPrice: null,
        mostExpensive: null,
        savingsPotential: 0,
      };
    }

    const bestPrice = results[0];
    const mostExpensive = results[results.length - 1];
    const savingsPotential = mostExpensive.price - bestPrice.price;

    return {
      productName,
      results,
      bestPrice,
      mostExpensive,
      savingsPotential,
    };
  }
}
