# PriceCheck - Mobile App Design

## Design Philosophy
- **Platform**: iOS-first design following Apple Human Interface Guidelines (HIG)
- **Orientation**: Portrait (9:16) with one-handed usage priority
- **Interaction**: Gesture-driven, minimal cognitive load, fast task completion
- **Accessibility**: WCAG 2.1 AA compliance, dynamic type support, VoiceOver labels

---

## Screen Architecture

### 1. **Onboarding & Auth**
- **Onboarding Screen**: Welcome, feature highlights, permissions request
- **Login Screen**: Email/password or OAuth (Apple/Google)
- **Signup Screen**: Registration form with email verification
- **Permissions Screen**: Camera (barcode), location, notifications

### 2. **Core Navigation (Tab Bar)**
Five main tabs at bottom:
1. **Home** - Quick access, recent comparisons, trending products
2. **Search** - Universal product search + barcode scanner
3. **Compare** - Active comparison tool (Product + Store A/B selector)
4. **Wishlist** - Saved products with price tracking
5. **Profile** - User settings, alerts, preferences

---

## Screen Details

### **Tab 1: Home Screen**
**Purpose**: Dashboard, quick actions, recent activity

**Content**:
- Header: "PriceCheck" logo + location selector (Country/City)
- Hero section: "Find the Best Price" with search bar
- Quick action buttons:
  - "Scan Barcode" (camera icon)
  - "Compare Now" (compare icon)
  - "View Alerts" (bell icon)
- Recent comparisons (horizontal scroll)
- Trending products (vertical list)
- Price alerts summary

**Functionality**:
- Tap search bar → Search screen
- Tap barcode → Camera scanner
- Tap recent comparison → Comparison detail
- Swipe location selector → Country/City picker modal

---

### **Tab 2: Search Screen**
**Purpose**: Find products by text or barcode

**Content**:
- Search bar with category filter dropdown
- Barcode scanner button (prominent)
- Search history (recent searches)
- Category chips (Groceries, Electronics, Cosmetics, etc.)
- Search results (infinite scroll list)
  - Product card: Image, name, brand, category, best price, store count

**Functionality**:
- Type to search → Typeahead suggestions
- Tap barcode button → Camera scanner
- Scan barcode → Auto-search product
- Tap product → Product detail screen
- Filter by category → Filtered results

---

### **Tab 3: Compare Screen**
**Purpose**: Two-product comparison with store/country selection

**Content**:
- Header: "Compare Products"
- Section A: "Product A"
  - Product selector (tap to choose)
  - Selected product card
  - Store selector dropdown (Country A)
  - Price display
- Divider with "VS" text
- Section B: "Product B"
  - Same layout as Section A
- Comparison results (if both selected):
  - Price comparison (normalized)
  - Currency conversion (if cross-country)
  - Import costs breakdown (if applicable)
  - Difference highlight (cheaper option)
  - "View Details" button → Full comparison detail

**Functionality**:
- Tap "Product A" → Search modal
- Tap store dropdown → Store/Country picker
- Auto-calculate on selection
- Swipe to clear and start new comparison

---

### **Tab 4: Wishlist Screen**
**Purpose**: Track saved products and price alerts

**Content**:
- Header: "Wishlist" with sort options (Price, Date Added, Discount %)
- Wishlist items (vertical list):
  - Product image, name, brand
  - Best price, store, country
  - Price trend indicator (↑↓)
  - "Remove" button (swipe left)
  - "Set Alert" button
- Empty state: "No saved products" with CTA to search

**Functionality**:
- Tap product → Product detail
- Swipe left → Delete option
- Tap "Set Alert" → Alert creation modal
- Sort dropdown → Reorder list
- Pull-to-refresh → Update prices

---

### **Tab 5: Profile Screen**
**Purpose**: User settings, alerts, preferences

**Content**:
- User section:
  - Avatar, name, email
  - "Edit Profile" button
- Settings sections:
  - **Preferences**:
    - Preferred country/currency
    - Default store
    - Locale (EN/FR/AR)
  - **Alerts**:
    - Active alerts list (count badge)
    - "Manage Alerts" button
    - Notification preferences (push, email)
  - **Account**:
    - "Change Password"
    - "Delete Account"
    - "Logout"
  - **About**:
    - "App Version"
    - "Privacy Policy"
    - "Terms of Service"
    - "Contact Support"

**Functionality**:
- Tap "Edit Profile" → Profile edit modal
- Tap "Manage Alerts" → Alerts management screen
- Toggle notification preferences
- Tap logout → Confirmation → Login screen

---

## Modal & Detail Screens

### **Product Detail Screen**
**Content**:
- Product image (carousel if multiple)
- Product name, brand, model
- Category, barcode
- Origin metadata (if available):
  - Chipset origin
  - Manufacturing country
  - Assembly country
- Specifications (JSON rendered as list)
- Price history chart (7/30/90/365 days)
- Current prices across stores:
  - Store name, country, price, currency
  - In-stock indicator
  - "Compare" button
- "Add to Wishlist" button
- "Set Price Alert" button

**Functionality**:
- Swipe image carousel
- Tap store price → Comparison screen (pre-filled)
- Tap "Set Alert" → Alert modal
- Tap "Add to Wishlist" → Toast confirmation

---

### **Comparison Detail Screen**
**Content**:
- Product A vs Product B (side-by-side cards)
- Price comparison:
  - Base price (currency A)
  - Base price (currency B)
  - Converted price (if cross-country)
  - Normalized price (+ delivery fees)
- Import costs (if cross-country):
  - Duty %
  - VAT %
  - Shipping fee
  - Handling fee
  - **Total landed cost**
- Price difference highlight
- "Save Comparison" button
- "Share Comparison" button (system share sheet)

**Functionality**:
- Tap store name → Store detail/website
- Tap "Save" → Add to wishlist
- Tap "Share" → System share sheet
- Swipe back → Compare screen

---

### **Barcode Scanner Screen**
**Content**:
- Camera viewfinder (full screen)
- Scanning indicator (animated)
- "Torch" button (top-right)
- "Cancel" button (top-left)
- Scanned result notification

**Functionality**:
- Auto-detect barcode (EAN/UPC)
- Tap torch → Toggle flashlight
- Scan success → Auto-search product
- Tap cancel → Back to previous screen

---

### **Alert Creation Modal**
**Content**:
- Product name (pre-filled if from product detail)
- Target price input
- Countries selector (multi-select)
- Stores selector (multi-select)
- "Create Alert" button
- "Cancel" button

**Functionality**:
- Input target price
- Select countries/stores
- Tap "Create" → Confirmation toast
- Tap "Cancel" → Close modal

---

### **Store/Country Picker Modal**
**Content**:
- Search bar (filter stores/countries)
- Country tabs (TN, FR, etc.)
- Store list (per country):
  - Store name, type (online/retail/marketplace)
  - Distance (if location enabled)
  - "Select" button

**Functionality**:
- Tap country tab → Filter stores
- Search stores → Filtered results
- Tap store → Selection confirmed, modal closes

---

## User Flows (Key Journeys)

### **Flow 1: Quick Local Comparison**
1. User opens app → Home screen
2. Tap "Compare Now" → Compare screen
3. Search Product A → Select store (TN/Carrefour)
4. Search Product B → Select store (TN/Monoprix)
5. View comparison → Price difference highlighted
6. Tap "Save" → Added to wishlist

**Time**: ~30 seconds

---

### **Flow 2: Cross-Country Comparison**
1. User opens app → Home screen
2. Tap search bar → Search screen
3. Search "iPhone 15" → Select product
4. Tap "Compare" → Compare screen (pre-filled)
5. Change Store A to FR/Amazon
6. View comparison → Shows currency conversion + import costs
7. Tap "Share" → Send to friend

**Time**: ~1 minute

---

### **Flow 3: Barcode Scanning**
1. User opens app → Search screen
2. Tap barcode icon → Camera scanner
3. Scan product barcode → Auto-search
4. View product detail → Price history
5. Tap "Set Alert" → Alert modal
6. Set target price → Alert created
7. Receive notification when price drops

**Time**: ~45 seconds

---

### **Flow 4: Price Tracking via Wishlist**
1. User opens app → Search screen
2. Search product → Product detail
3. Tap "Add to Wishlist" → Added
4. Go to Wishlist tab → View saved products
5. Pull-to-refresh → Update prices
6. See price drop indicator → Tap to compare

**Time**: Ongoing (passive tracking)

---

## Color Palette & Branding

### **Primary Colors**
- **Primary Tint**: `#0a7ea4` (Teal/Blue - trust, commerce)
- **Background**: `#ffffff` (light), `#151718` (dark)
- **Surface**: `#f5f5f5` (light), `#1e2022` (dark)
- **Foreground**: `#11181C` (light), `#ECEDEE` (dark)
- **Muted**: `#687076` (light), `#9BA1A6` (dark)

### **Semantic Colors**
- **Success**: `#22C55E` (Green - price drop, alert triggered)
- **Warning**: `#F59E0B` (Orange - out of stock, high import costs)
- **Error**: `#EF4444` (Red - failed comparison, error states)

### **Typography**
- **Headlines**: System font (SF Pro Display on iOS)
- **Body**: System font (SF Pro Text on iOS)
- **Monospace**: For prices, codes

---

## Localization

### **Supported Languages**
- English (EN)
- French (FR)
- Arabic (AR) - RTL layout

### **Locale-Specific Formatting**
- Currency symbols: TND, EUR, etc.
- Number formatting: 1,234.56 (EN), 1.234,56 (FR)
- Date format: MM/DD/YYYY (EN), DD/MM/YYYY (FR)
- RTL support for Arabic UI

---

## Accessibility

### **WCAG 2.1 AA Compliance**
- Color contrast ≥ 4.5:1 for text
- Dynamic type support (SF Dynamic Type)
- VoiceOver labels on all interactive elements
- Haptic feedback for confirmations
- Keyboard navigation support

### **Specific Implementations**
- Buttons: Minimum 44×44 pt touch target
- Text: Scalable with system font size
- Icons: Always paired with labels
- Forms: Clear error messages, input hints

---

## Performance & Constraints

### **Data Loading**
- Search results: Lazy load (infinite scroll)
- Images: Cached, placeholder while loading
- Price history: Fetch on demand (not on app launch)

### **Offline Support**
- Last known prices cached locally
- Search history available offline
- Comparison results cached for 1 hour

### **Network Optimization**
- Minimize API calls (batch requests where possible)
- Compress images before upload
- Use CDN for static assets

---

## Future Enhancements (Phase 2+)

- **Advanced Filters**: Brand, model, specs, rating
- **Price Alerts**: SMS, email, in-app notifications
- **B2B Analytics**: Export price history, trend reports
- **Checkout Integration**: Direct purchase links
- **Social Features**: Share comparisons, user reviews
- **AR Product View**: Visualize products in-store
- **Loyalty Integration**: Store rewards tracking

