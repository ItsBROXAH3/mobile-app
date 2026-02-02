# PriceCheck Pricing & Subscription Model

**Version**: 1.0.0  
**Effective Date**: February 2, 2026

---

## Overview

PriceCheck offers a **freemium model** with a free tier for basic price comparison and a premium subscription for advanced features. This document outlines the feature differentiation and pricing strategy.

---

## Feature Comparison: Free vs Premium

| Feature | Free | Premium |
|---------|------|---------|
| **Search & Discovery** | | |
| Universal product search | ✅ | ✅ |
| Barcode scanning (EAN/UPC) | ✅ | ✅ |
| Search history (7 days) | ✅ | ✅ Unlimited |
| Category filtering | ✅ | ✅ |
| **Price Comparison** | | |
| Local store comparison (same country) | ✅ Limited (3/day) | ✅ Unlimited |
| International comparison (2 countries) | ❌ | ✅ Unlimited |
| Currency conversion | ✅ Basic (5 currencies) | ✅ All 150+ currencies |
| Import tax calculator | ❌ | ✅ Full calculator |
| **Price Tracking** | | |
| Wishlist items | ✅ Limited (10 items) | ✅ Unlimited |
| Price history (7 days) | ✅ | ✅ 30/90/365 days |
| Price drop alerts | ✅ Limited (2 alerts) | ✅ Unlimited |
| Alert customization | Basic | Advanced |
| Weekly summary reports | ❌ | ✅ |
| **Notifications** | | |
| Push notifications | ✅ Limited (1/day) | ✅ Real-time |
| Email alerts | ❌ | ✅ |
| Custom alert thresholds | ❌ | ✅ |
| **Crowdsourcing** | | |
| Submit prices | ✅ Limited (1/day) | ✅ Unlimited |
| Photo uploads | ✅ 1 photo/submission | ✅ 5 photos/submission |
| Trust score | ✅ Basic | ✅ Advanced |
| **Analytics & Reports** | | |
| Basic stats | ✅ | ✅ |
| Price trend charts | ❌ | ✅ |
| Savings reports | ❌ | ✅ |
| Export data (CSV) | ❌ | ✅ |
| **Ad Experience** | | |
| App ads | ✅ Standard | ❌ Ad-free |
| Sponsored results | ✅ | ❌ |
| **Support** | | |
| Email support | ✅ 48h response | ✅ 24h response |
| Priority support | ❌ | ✅ |
| Feature requests | ✅ | ✅ Priority |

---

## Pricing Tiers

### Free Plan
- **Price**: $0/month
- **Target**: Casual shoppers, price-conscious users
- **Commitment**: None (can cancel anytime)
- **Trial**: N/A (always free)

### Premium Plan
- **Price**: $4.99/month or $49.99/year (save 17%)
- **Target**: Power users, frequent shoppers, international buyers
- **Commitment**: Monthly or annual subscription
- **Trial**: 7-day free trial (no credit card required)
- **Cancellation**: Anytime, no questions asked

### Regional Pricing (Optional Future Enhancement)
- **Tunisia**: 15 TND/month or 149 TND/year
- **France**: €4.49/month or €44.99/year
- **Egypt**: 99 EGP/month or 999 EGP/year
- **Morocco**: 49 MAD/month or 499 MAD/year

---

## Monetization Strategy

### Revenue Streams

1. **Premium Subscriptions** (Primary)
   - Monthly subscriptions: $4.99/month
   - Annual subscriptions: $49.99/year
   - Expected conversion rate: 2-5% of free users
   - Target: 10,000 premium users by end of Year 1

2. **In-App Advertising** (Free Tier Only)
   - Banner ads (top/bottom of screens)
   - Sponsored search results
   - Estimated CPM: $2-5
   - Expected revenue: $500-2,000/month at scale

3. **Affiliate Commissions** (Future)
   - Partner with retailers for affiliate links
   - 2-5% commission on referred purchases
   - Expected revenue: $1,000-5,000/month at scale

4. **B2B Analytics API** (Future)
   - Provide pricing data to retailers/brands
   - Tiered API pricing: $500-5,000/month
   - Expected revenue: $5,000-20,000/month at scale

---

## Implementation Timeline

### Phase 1: MVP (Current)
- ✅ Free version with basic features
- ✅ Premium version structure
- ⏳ In-app purchase integration
- ⏳ Subscription management

### Phase 2: Beta (Week 1-2)
- ⏳ TestFlight/internal testing with 20-50 beta users
- ⏳ Collect feedback on pricing and features
- ⏳ Adjust pricing if needed

### Phase 3: Launch (Week 3-4)
- ⏳ Release free version to App Store/Play Store
- ⏳ Offer 7-day free trial for premium
- ⏳ Monitor conversion rates and user feedback

### Phase 4: Optimization (Month 2-3)
- ⏳ A/B test different pricing points
- ⏳ Optimize feature placement and paywall
- ⏳ Implement analytics and tracking

---

## Paywall Strategy

### Free Tier Limitations

**Daily Limits:**
- 3 local comparisons per day
- 2 price alerts per day
- 1 price submission per day
- 1 notification per day

**Account Limits:**
- 10 wishlist items maximum
- 7-day search history
- 5 currencies supported
- Basic customer support (48h response)

**Upgrade Prompts:**
- After 3rd comparison: "Upgrade to compare unlimited products"
- After creating 2nd alert: "Premium users get unlimited alerts"
- On wishlist full: "Upgrade to save unlimited products"
- On search international: "Upgrade to compare prices internationally"

### Premium Benefits

**Unlimited Access:**
- Unlimited local and international comparisons
- Unlimited price alerts and notifications
- Unlimited wishlist items
- Unlimited price submissions
- Full 150+ currency support

**Advanced Features:**
- 30/90/365 day price history
- Price trend charts and analytics
- Savings reports and exports
- Advanced alert customization
- Email alerts
- Ad-free experience
- Priority customer support (24h response)

---

## Subscription Management

### In-App Purchase Products

**iOS (App Store Connect):**
- Product ID: `com.pricecheck.premium.monthly`
- Product Name: PriceCheck Premium - Monthly
- Price: $4.99/month
- Renewable: Yes

- Product ID: `com.pricecheck.premium.annual`
- Product Name: PriceCheck Premium - Annual
- Price: $49.99/year
- Renewable: Yes

**Android (Google Play Console):**
- Product ID: `pricecheck_premium_monthly`
- Product Name: PriceCheck Premium - Monthly
- Price: $4.99/month
- Renewable: Yes

- Product ID: `pricecheck_premium_annual`
- Product Name: PriceCheck Premium - Annual
- Price: $49.99/year
- Renewable: Yes

### Trial Period

- **Duration**: 7 days (no credit card required)
- **Conversion**: Automatically converts to paid subscription after trial
- **Cancellation**: Users can cancel anytime before trial ends
- **Frequency**: One trial per user per device

### Cancellation Policy

- Users can cancel anytime through app settings
- Refund policy: 48-hour money-back guarantee
- No questions asked cancellation
- Immediate access removal upon cancellation
- Refunds processed within 5-7 business days

---

## Financial Projections

### Year 1 Targets

| Metric | Conservative | Optimistic |
|--------|--------------|-----------|
| Downloads | 50,000 | 200,000 |
| Free Users | 48,000 | 190,000 |
| Premium Users | 1,000 | 10,000 |
| Premium Conversion Rate | 2% | 5% |
| Monthly Premium Revenue | $4,000 | $40,000 |
| Annual Premium Revenue | $48,000 | $480,000 |
| Ad Revenue (Annual) | $6,000 | $24,000 |
| Total Year 1 Revenue | $54,000 | $504,000 |

### Break-Even Analysis

- **Monthly Operating Costs**: $5,000-10,000
- **Break-Even Premium Users**: 1,000-2,000
- **Expected Break-Even**: Month 3-6
- **Profitability Timeline**: Month 6-12

---

## Competitive Analysis

| App | Model | Pricing | Features |
|-----|-------|---------|----------|
| PriceCheck | Freemium | Free / $4.99/mo | Price comparison, alerts, wishlist |
| ShopSavvy | Free + Ads | Free | Barcode scanning, local prices |
| Honey | Free + Affiliate | Free | Browser extension, cashback |
| RetailMeNot | Free + Ads | Free | Coupons, deals, reviews |
| Basket | Freemium | Free / $2.99/mo | Price tracking, alerts |

**PriceCheck Advantages:**
- More affordable than competitors
- Better feature set for free tier
- International comparison (unique)
- Import tax calculator (unique)
- Multi-language support (unique)

---

## Marketing & Growth Strategy

### User Acquisition

1. **Organic (App Store Optimization)**
   - Target: 20,000 downloads in first month
   - Keywords: price comparison, price tracker, barcode scanner
   - Reviews and ratings focus

2. **Paid Advertising**
   - Facebook/Instagram ads: $1,000/month
   - Google App Campaigns: $1,000/month
   - Target: 5,000 downloads/month

3. **Partnerships**
   - Retail partners for co-marketing
   - Influencer collaborations
   - Tech blogs and reviews

4. **Content Marketing**
   - Blog posts on price comparison tips
   - YouTube tutorials
   - Social media content

### Conversion Optimization

1. **Paywall Optimization**
   - A/B test paywall placement
   - Test different pricing points ($2.99, $4.99, $6.99)
   - Optimize trial length (3, 7, 14 days)

2. **Feature Highlighting**
   - Showcase premium features prominently
   - Use success stories and testimonials
   - Highlight savings potential

3. **Retention**
   - Push notifications for premium features
   - Weekly savings reports
   - Exclusive deals for premium users

---

## Compliance & Legal

### App Store Policies

- ✅ Compliant with Apple App Store Review Guidelines
- ✅ Compliant with Google Play Store Policies
- ✅ Clear pricing disclosure
- ✅ Easy cancellation process
- ✅ Privacy policy includes data usage
- ✅ Terms of service include subscription terms

### Tax Compliance

- ✅ Sales tax collected where required
- ✅ VAT compliance for EU users
- ✅ Tax reporting for accountant
- ✅ Payment processor handles tax remittance

---

## Future Enhancements

### Phase 2 (Month 4-6)
- Premium+ tier at $9.99/month with API access
- Family plan: $7.99/month for up to 5 users
- Corporate plan for businesses

### Phase 3 (Month 7-12)
- Affiliate program for power users
- B2B API for retailers
- White-label version for partners

---

**Last Updated**: February 2, 2026  
**Version**: 1.0
