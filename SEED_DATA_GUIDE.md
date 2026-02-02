# Database Seed Data Guide

This guide explains how to populate your PriceCheck database with real product and store data.

---

## Overview

The database includes the following tables that need to be populated:

| Table | Purpose | Records |
|-------|---------|---------|
| `countries` | Store countries (Tunisia, France) | 2 |
| `stores` | Physical and online stores | 10+ |
| `products` | Product catalog | 100+ |
| `priceEntries` | Price history per store | 500+ |
| `currencyRates` | FX rates for conversions | Updated daily |

---

## Sample Data

### Countries

```sql
INSERT INTO countries (code, name, currency) VALUES
('TN', 'Tunisia', 'TND'),
('FR', 'France', 'EUR');
```

### Stores (Tunisian)

```sql
INSERT INTO stores (name, countryCode, city, address, phone) VALUES
('Carrefour Tunisia', 'TN', 'Tunis', 'Centre Commercial Tunis City', '+216 71 123 456'),
('Monoprix Tunisia', 'TN', 'Tunis', 'Avenue Habib Bourguiba', '+216 71 234 567'),
('Géant Casino Tunisia', 'TN', 'Sfax', 'Centre Commercial Sfax', '+216 74 345 678'),
('Azaizia Tunisia', 'TN', 'Tunis', 'Rue de la Kasbah', '+216 71 456 789'),
('Electroplanet Tunisia', 'TN', 'Tunis', 'Avenue Mohamed V', '+216 71 567 890');
```

### Stores (French)

```sql
INSERT INTO stores (name, countryCode, city, address, phone) VALUES
('Carrefour France', 'FR', 'Paris', '15 Rue de Rivoli', '+33 1 42 60 82 00'),
('Monoprix France', 'FR', 'Paris', '52 Rue de Rivoli', '+33 1 42 60 82 01'),
('Fnac France', 'FR', 'Paris', '74 Avenue des Champs-Élysées', '+33 1 53 53 64 64'),
('Darty France', 'FR', 'Paris', '18 Rue de Turenne', '+33 1 42 71 22 22'),
('Amazon France', 'FR', 'Paris', 'Online Store', '+33 970 44 55 44');
```

### Products (Electronics)

```sql
INSERT INTO products (name, brand, category, barcode, description, specs) VALUES
('iPhone 15 Pro', 'Apple', 'Electronics', '194252065926', 'Latest Apple smartphone', '{"storage":"256GB","color":"Space Black"}'),
('Samsung Galaxy S24', 'Samsung', 'Electronics', '887276369788', 'Premium Android smartphone', '{"storage":"256GB","color":"Phantom Black"}'),
('MacBook Air M3', 'Apple', 'Electronics', '194252068123', 'Thin and light laptop', '{"storage":"512GB","ram":"8GB"}');
```

### Products (Groceries)

```sql
INSERT INTO products (name, brand, category, barcode, description, specs) VALUES
('Olive Oil Extra Virgin', 'Tunisian Gold', 'Groceries', '6123456789012', 'Premium olive oil', '{"volume":"500ml","origin":"Tunisia"}'),
('Harissa Paste', 'Mina', 'Groceries', '6234567890123', 'Tunisian spice paste', '{"weight":"200g","type":"Organic"}'),
('Brie Cheese', 'Président', 'Groceries', '3123456789012', 'French soft cheese', '{"weight":"200g","type":"Soft"}');
```

### Products (Cosmetics)

```sql
INSERT INTO products (name, brand, category, barcode, description, specs) VALUES
('Chanel No. 5', 'Chanel', 'Cosmetics', '3145891260000', 'Iconic French perfume', '{"volume":"50ml","type":"Eau de Parfum"}'),
('Dior Lipstick', 'Dior', 'Cosmetics', '3348901419604', 'Luxury lipstick', '{"shade":"Red","type":"Matte"}');
```

### Price Entries

```sql
INSERT INTO priceEntries (productBarcode, storeId, price, currency, recordedAt) VALUES
-- iPhone 15 Pro in Tunisia
('194252065926', 1, 3499, 'TND', NOW()),
('194252065926', 2, 3299, 'TND', NOW()),
('194252065926', 5, 3399, 'TND', NOW()),
-- iPhone 15 Pro in France
('194252065926', 6, 1099, 'EUR', NOW()),
('194252065926', 7, 1089, 'EUR', NOW()),
('194252065926', 8, 1099, 'EUR', NOW()),
-- Samsung Galaxy S24
('887276369788', 1, 2999, 'TND', NOW()),
('887276369788', 3, 2899, 'TND', NOW()),
('887276369788', 6, 899, 'EUR', NOW()),
-- Olive Oil
('6123456789012', 1, 45, 'TND', NOW()),
('6123456789012', 2, 42, 'TND', NOW()),
('6123456789012', 6, 12, 'EUR', NOW());
```

---

## How to Populate Your Database

### Option 1: Using Management UI (Easiest)

1. Go to **Management UI** → **Database** tab
2. Click **"Execute SQL"** button
3. Paste the SQL statements above
4. Click **"Run"**

### Option 2: Using Backend API

Create a tRPC mutation to seed data:

```typescript
// server/routers.ts
export const adminRouter = router({
  seedDatabase: publicProcedure.mutation(async () => {
    // Insert countries
    // Insert stores
    // Insert products
    // Insert prices
    return { success: true, message: "Database seeded" };
  }),
});
```

### Option 3: Import from CSV

1. Prepare CSV files for each table
2. Use database import tool
3. Map columns correctly
4. Execute import

---

## Recommended Data Sources

### For Tunisian Stores

- **Carrefour Tunisia**: https://www.carrefour.tn
- **Monoprix**: https://www.monoprix.tn
- **Electroplanet**: https://www.electroplanet.tn
- **Local retailers**: Manual data entry

### For French Stores

- **Carrefour France**: https://www.carrefour.fr
- **Fnac**: https://www.fnac.com
- **Darty**: https://www.darty.com
- **Amazon France**: https://www.amazon.fr

### For Product Data

- **EAN/Barcode Database**: https://www.ean-search.org
- **Product APIs**: Use store APIs if available
- **Web Scraping**: Automated data collection (with permission)

---

## Crowdsourcing Data

Users can submit product and price data through the app:

1. **Submit Price** screen allows users to add/update prices
2. **Anti-fraud system** validates submissions
3. **Trust scoring** rewards reliable users
4. **Admin moderation** reviews submissions before publishing

---

## Currency Rates

Update currency rates daily:

```sql
INSERT INTO currencyRates (fromCurrency, toCurrency, rate, updatedAt) VALUES
('TND', 'EUR', 0.315, NOW()),
('EUR', 'TND', 3.175, NOW()),
('TND', 'USD', 0.32, NOW()),
('USD', 'TND', 3.125, NOW());
```

### Automated Updates

Use a scheduled job to update rates from:
- **OpenExchangeRates**: https://openexchangerates.org
- **Wise API**: https://wise.com/api
- **ECB**: https://www.ecb.europa.eu

---

## Maintenance

### Regular Updates

- **Daily**: Update currency rates
- **Weekly**: Update product prices from stores
- **Monthly**: Add new products and stores
- **Quarterly**: Clean up old price history

### Data Quality

- Remove duplicate products
- Validate barcode formats
- Check price ranges for outliers
- Verify store information

---

## Next Steps

1. **Populate initial data** using SQL statements above
2. **Test search functionality** with real products
3. **Verify barcode scanner** works with real barcodes
4. **Check store locator** displays correct stores
5. **Monitor data quality** and update regularly

---

**Questions?** Check the PUBLICATION_GUIDE.md or STEP_BY_STEP_LAUNCH_GUIDE.md for more details.
