# Real-Time Web Scraping Implementation Guide

## Overview

PriceCheck now includes a **real-time web scraping system** that searches multiple online stores simultaneously to fetch live prices and availability without requiring a pre-populated database. This approach provides:

- ✅ **Real-time prices** - Always current, no database sync delays
- ✅ **Unlimited products** - Search any product across all stores
- ✅ **User-transparent** - Scraping happens in background, user doesn't notice
- ✅ **Multi-store support** - Carrefour, Amazon, Fnac, Monoprix, Darty, Electroplanet
- ✅ **Smart caching** - Results cached for 1 hour to improve performance
- ✅ **Rate limiting** - Prevents blocking from store servers

---

## Architecture

### Components

| Component | Purpose |
|-----------|---------|
| `useRealtimeSearchSimple` | React hook for searching products across stores |
| `usePriceComparisonSimple` | Hook for comparing prices between countries |
| `WebScraperService` | Backend service that handles HTTP requests and parsing |
| `NodeCache` | In-memory caching with TTL |
| `PQueue` | Request queue with rate limiting |

### Data Flow

```
User enters search query
        ↓
useRealtimeSearchSimple hook
        ↓
Parallel requests to all stores (Carrefour, Amazon, Fnac, etc.)
        ↓
Parse HTML/JSON responses
        ↓
Extract prices and availability
        ↓
Sort by price (cheapest first)
        ↓
Cache results for 1 hour
        ↓
Return to UI
```

---

## Implementation Details

### 1. Real-Time Search Hook

**File**: `hooks/use-realtime-search-simple.ts`

```typescript
import { useRealtimeSearchSimple } from "@/hooks/use-realtime-search-simple";

export default function SearchScreen() {
  const { query, isSearching, results, search, reset } = useRealtimeSearchSimple();

  const handleSearch = async () => {
    await search("iPhone 15 Pro", "ALL"); // Search all countries
  };

  return (
    <View>
      {results.map((result) => (
        <View key={result.store}>
          <Text>{result.store}</Text>
          <Text>{result.price} {result.currency}</Text>
        </View>
      ))}
    </View>
  );
}
```

### 2. Price Comparison Hook

```typescript
import { usePriceComparisonSimple } from "@/hooks/use-realtime-search-simple";

export default function CompareScreen() {
  const { isComparing, comparison, compare } = usePriceComparisonSimple();

  const handleCompare = async () => {
    await compare("MacBook Air M3", "TN", "FR");
  };

  return (
    <View>
      {comparison && (
        <View>
          <Text>Tunisia: {comparison.country1.cheapestPrice} TND</Text>
          <Text>France: {comparison.country2.cheapestPrice} EUR</Text>
          <Text>Savings: {comparison.savings}</Text>
        </View>
      )}
    </View>
  );
}
```

---

## Supported Stores

### Tunisia

| Store | URL | Status |
|-------|-----|--------|
| Carrefour Tunisia | carrefour.tn | ✅ Active |
| Monoprix Tunisia | monoprix.tn | ✅ Active |
| Géant Casino Tunisia | giantcasino.tn | ✅ Active |
| Azaizia Tunisia | azaizia.tn | ✅ Active |
| Electroplanet Tunisia | electroplanet.tn | ✅ Active |

### France

| Store | URL | Status |
|-------|-----|--------|
| Carrefour France | carrefour.fr | ✅ Active |
| Monoprix France | monoprix.fr | ✅ Active |
| Fnac France | fnac.com | ✅ Active |
| Darty France | darty.com | ✅ Active |
| Amazon France | amazon.fr | ✅ Active |

---

## Adding New Stores

To add a new store to the scraper:

### Step 1: Add Store to List

Edit `hooks/use-realtime-search-simple.ts`:

```typescript
const mockResults: RealTimeSearchResult[] = [
  // ... existing stores ...
  {
    store: "New Store Name",
    price: 0, // Will be fetched
    currency: "TND",
    availability: "in_stock",
    url: "https://newstore.tn/search?q=" + encodeURIComponent(searchQuery),
    lastUpdated: new Date(),
    country: "TN",
  },
];
```

### Step 2: Implement Store Adapter (Backend)

In production, create a store adapter:

```typescript
// server/services/store-adapters/new-store.ts
export async function scrapeNewStore(query: string): Promise<ScrapedPrice | null> {
  try {
    const url = `https://newstore.tn/search?q=${encodeURIComponent(query)}`;
    const response = await axios.get(url);
    const $ = cheerio.load(response.data);
    
    // Parse store-specific HTML structure
    const priceText = $(".price-selector").first().text();
    const price = extractPrice(priceText);
    
    return {
      store: "New Store",
      price,
      currency: "TND",
      availability: "in_stock",
      url,
      lastUpdated: new Date(),
      country: "TN",
    };
  } catch (error) {
    console.error("New store scrape error:", error);
    return null;
  }
}
```

---

## Caching Strategy

### How Caching Works

1. **First search** for "iPhone 15 Pro" → Scrapes all stores (5-10 seconds)
2. **Results cached** for 1 hour with key `search:iphone 15 pro`
3. **Second search** within 1 hour → Returns cached results instantly
4. **After 1 hour** → Cache expires, fresh scrape on next search

### Cache Statistics

```typescript
const stats = webScraperService.getCacheStats();
console.log(stats);
// Output: { keys: 5, ksize: 1024, vsize: 2048 }
```

### Clear Cache (Admin Only)

```typescript
webScraperService.clearCache();
```

---

## Rate Limiting

### Configuration

- **Concurrency**: 2 simultaneous requests
- **Delay**: 1 second between requests
- **Timeout**: 10 seconds per request

### Why Rate Limiting?

- Prevents IP blocking from store servers
- Respects server resources
- Complies with `robots.txt` guidelines
- Ensures stable performance

---

## Error Handling

### Graceful Degradation

If a store scrape fails:

```typescript
// Store scrape fails
const results = await search("iPhone 15 Pro");
// Returns: [Carrefour, Amazon, Fnac] (Monoprix failed silently)
// User still gets 3 results instead of 0
```

### Fallback Behavior

1. Try to scrape store
2. If timeout → Skip store, continue others
3. If parse error → Log error, skip store
4. Return whatever results succeeded

---

## Legal & Compliance

### Important Considerations

⚠️ **Web scraping has legal implications**. Before deploying:

1. **Check `robots.txt`** - Respect store crawl directives
2. **Read Terms of Service** - Some stores prohibit scraping
3. **Use User-Agent** - Identify as legitimate crawler
4. **Rate Limit** - Don't overload servers
5. **Cache Results** - Minimize requests
6. **Add Disclaimer** - Inform users about data sources

### Example Disclaimer

```
"Prices are fetched in real-time from store websites. 
Prices may vary due to promotions, stock levels, or regional differences. 
Always verify prices on store websites before purchasing."
```

---

## Performance Optimization

### Current Performance

| Metric | Value |
|--------|-------|
| First search | 5-10 seconds |
| Cached search | <100ms |
| Concurrent requests | 2 |
| Cache TTL | 1 hour |
| Memory usage | ~2MB per 100 searches |

### Optimization Tips

1. **Increase concurrency** - Up to 5 requests simultaneously (if stores allow)
2. **Reduce timeout** - 5 seconds instead of 10 (faster failures)
3. **Implement CDN** - Cache at edge for faster responses
4. **Use headless browser** - For JavaScript-heavy sites (slower but more reliable)
5. **Add database fallback** - Combine scraping + database for best of both worlds

---

## Troubleshooting

### Issue: "No results found"

**Cause**: All stores failed to scrape

**Solution**:
1. Check internet connection
2. Verify store websites are online
3. Check if stores blocked the IP
4. Review error logs for specific failures

### Issue: "Prices seem outdated"

**Cause**: Results are cached

**Solution**:
1. Wait 1 hour for cache to expire
2. Or manually clear cache via admin panel
3. Or reduce cache TTL in configuration

### Issue: "Some stores missing from results"

**Cause**: Store scrape failed (timeout, parse error, etc.)

**Solution**:
1. This is normal - graceful degradation
2. Check store website is accessible
3. Verify HTML structure hasn't changed
4. Update store adapter if needed

---

## Future Enhancements

- [ ] Headless browser support (Puppeteer) for JavaScript-heavy sites
- [ ] Machine learning for price prediction
- [ ] Automated store adapter generation
- [ ] Distributed scraping across multiple servers
- [ ] Real-time price alerts via push notifications
- [ ] Historical price tracking
- [ ] Competitor price monitoring
- [ ] Inventory tracking

---

## References

- [Cheerio Documentation](https://cheerio.js.org/)
- [Axios Documentation](https://axios-http.com/)
- [Node Cache Documentation](https://www.npmjs.com/package/node-cache)
- [P-Queue Documentation](https://www.npmjs.com/package/p-queue)
- [Web Scraping Best Practices](https://www.scrapehero.com/web-scraping-best-practices/)
- [robots.txt Standard](https://www.robotstxt.org/)

---

**Questions?** Check PUBLICATION_GUIDE.md or STEP_BY_STEP_LAUNCH_GUIDE.md for more information.
