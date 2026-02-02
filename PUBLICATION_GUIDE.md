# PriceCheck - App Store & Play Store Publication Guide

**Version**: 1.0.0  
**Last Updated**: February 2, 2026  
**Author**: Manus AI

---

## Table of Contents

1. [Pre-Publication Checklist](#pre-publication-checklist)
2. [iOS App Store Submission](#ios-app-store-submission)
3. [Android Play Store Submission](#android-play-store-submission)
4. [Build & Signing Configuration](#build--signing-configuration)
5. [App Store Assets & Metadata](#app-store-assets--metadata)
6. [Legal Documents](#legal-documents)
7. [Troubleshooting & Common Issues](#troubleshooting--common-issues)

---

## Pre-Publication Checklist

Before submitting to either app store, ensure the following are complete:

| Item | Status | Notes |
|------|--------|-------|
| App version bumped to 1.0.0 | ⏳ | Update in `app.config.ts` |
| All tests passing (55+) | ✅ | Run `pnpm test` |
| TypeScript compilation successful | ✅ | Run `pnpm check` |
| App icon (1024x1024) | ✅ | Located at `assets/images/icon.png` |
| Splash screen (1242x2688) | ✅ | Located at `assets/images/splash-icon.png` |
| Privacy policy drafted | ⏳ | Required for both stores |
| Terms of service drafted | ⏳ | Required for both stores |
| App description (500 chars max) | ⏳ | Compelling, SEO-optimized |
| Screenshots (5-6 per store) | ⏳ | Showcase key features |
| Promotional graphics | ⏳ | Feature graphic, promo images |
| iOS certificates & provisioning | ⏳ | Apple Developer account required |
| Android keystore | ⏳ | For signing APK |
| TestFlight beta testers invited | ⏳ | Minimum 10-20 testers |
| Google Play internal testing | ⏳ | Minimum 5-10 testers |

---

## iOS App Store Submission

### Step 1: Set Up Apple Developer Account

1. Visit [developer.apple.com](https://developer.apple.com)
2. Enroll in Apple Developer Program ($99/year)
3. Verify your identity and payment method
4. Accept the latest agreements

### Step 2: Create App ID & Certificates

**Create App ID:**
```bash
# In Apple Developer Portal:
# 1. Go to Certificates, Identifiers & Profiles
# 2. Click "Identifiers" → "App IDs"
# 3. Click "+" to create new App ID
# 4. Select "App"
# 5. Enter:
#    - App Name: PriceCheck
#    - Bundle ID: space.manus.pricecheck.t20260202
#    - Capabilities: Push Notifications, Background Modes
```

**Create Certificate:**
```bash
# 1. Go to Certificates, Identifiers & Profiles
# 2. Click "Certificates" → "+" to create new certificate
# 3. Select "Apple Distribution" (for App Store)
# 4. Upload CSR (Certificate Signing Request)
# 5. Download the certificate
# 6. Double-click to install in Keychain
```

### Step 3: Create Provisioning Profile

```bash
# 1. Go to Certificates, Identifiers & Profiles
# 2. Click "Profiles" → "+" to create new profile
# 3. Select "App Store"
# 4. Select your App ID
# 5. Select your distribution certificate
# 6. Name it: "PriceCheck App Store"
# 7. Download and install
```

### Step 4: Build for iOS

```bash
# Update app.config.ts with certificate info
# Then build:
cd /home/ubuntu/pricecheck-app

# Build for iOS
eas build --platform ios --auto-submit

# Or build locally (requires macOS):
eas build --platform ios
```

### Step 5: Create App Store Listing

1. Visit [appstoreconnect.apple.com](https://appstoreconnect.apple.com)
2. Click "My Apps" → "+" → "New App"
3. Fill in:
   - **App Name**: PriceCheck
   - **Bundle ID**: space.manus.pricecheck.t20260202
   - **SKU**: pricecheck-tn-fr (unique identifier)
   - **User Type**: Paid or Free (select Free)

### Step 6: Fill App Information

**App Information Tab:**
- **Primary Language**: English
- **Category**: Shopping
- **Subcategory**: Price Comparison

**Pricing & Availability:**
- **Pricing Tier**: Free
- **Availability**: Select countries (Tunisia, France, etc.)

**App Privacy:**
- Upload Privacy Policy (see Legal Documents section)
- Declare data collection practices

### Step 7: Add App Preview & Screenshots

**App Preview (15-30 seconds video):**
- Show key features: search, comparison, alerts, wishlist
- Use device frame, add text overlays
- Upload in 1242×2208 resolution

**Screenshots (5-6 per language):**
1. Home screen with quick actions
2. Product search results
3. Price comparison view
4. Wishlist with price tracking
5. Notification preferences
6. Profile settings

### Step 8: Add App Description & Keywords

**Description (4000 chars max):**
```
PriceCheck helps you find the best prices worldwide. Compare products across stores in Tunisia, France, and beyond. Track price drops with real-time alerts, build your wishlist, and save money on every purchase.

Key Features:
• Universal product search with barcode scanning
• Real-time price comparison across stores
• Automatic price drop alerts and notifications
• Currency conversion (TND, EUR, USD)
• Import tax calculator for cross-border shopping
• Community-driven price submissions
• Wishlist with price tracking
• Multi-language support (English, French, Arabic)

Download PriceCheck today and start saving!
```

**Keywords (100 chars max):**
```
price comparison, shopping, deals, price tracker, barcode scanner
```

**Support URL:**
```
https://help.pricecheck.app/support
```

**Privacy Policy URL:**
```
https://pricecheck.app/privacy
```

### Step 9: Version Release

1. Click "Prepare for Submission"
2. Review all information
3. Add build version (select from TestFlight builds)
4. Click "Submit for Review"

**Review typically takes 24-48 hours**

---

## Android Play Store Submission

### Step 1: Set Up Google Play Developer Account

1. Visit [play.google.com/console](https://play.google.com/console)
2. Create a Google Play Developer account ($25 one-time fee)
3. Accept the Developer Program Policies
4. Set up payment method

### Step 2: Create Keystore for Signing

```bash
# Generate keystore (one-time, keep it safe!)
keytool -genkey -v -keystore pricecheck-release.keystore \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias pricecheck-key

# When prompted, enter:
# - Keystore password: [strong password]
# - Key password: [same or different]
# - First and last name: PriceCheck
# - Organizational unit: Mobile
# - Organization: PriceCheck
# - City: Tunis
# - State: Tunis
# - Country code: TN

# Store the keystore file safely (backup to secure location)
# Store passwords in password manager
```

### Step 3: Configure app.config.ts for Android

```typescript
// app.config.ts
export default {
  // ... existing config
  android: {
    package: "space.manus.pricecheck",
    versionCode: 1,
    permissions: [
      "POST_NOTIFICATIONS",
      "CAMERA",
      "READ_EXTERNAL_STORAGE",
      "WRITE_EXTERNAL_STORAGE",
    ],
    adaptiveIcon: {
      backgroundColor: "#E6F4FE",
      foregroundImage: "./assets/images/android-icon-foreground.png",
      backgroundImage: "./assets/images/android-icon-background.png",
      monochromeImage: "./assets/images/android-icon-monochrome.png",
    },
  },
};
```

### Step 4: Build APK for Android

```bash
cd /home/ubuntu/pricecheck-app

# Build for Android
eas build --platform android --auto-submit

# Or build locally:
eas build --platform android
```

### Step 5: Create Play Store Listing

1. Go to Google Play Console
2. Click "Create app"
3. Fill in:
   - **App name**: PriceCheck
   - **Default language**: English
   - **App or game**: App
   - **Free or paid**: Free

### Step 6: Fill App Details

**Store Listing Tab:**

- **Short description (80 chars):**
  ```
  Find the best prices worldwide with real-time alerts
  ```

- **Full description (4000 chars):**
  ```
  PriceCheck helps you find the best prices worldwide. Compare products across stores in Tunisia, France, and beyond. Track price drops with real-time alerts, build your wishlist, and save money on every purchase.

  Key Features:
  • Universal product search with barcode scanning
  • Real-time price comparison across stores
  • Automatic price drop alerts and notifications
  • Currency conversion (TND, EUR, USD)
  • Import tax calculator for cross-border shopping
  • Community-driven price submissions
  • Wishlist with price tracking
  • Multi-language support (English, French, Arabic)

  Download PriceCheck today and start saving!
  ```

- **App category**: Shopping
- **Content rating**: Everyone

### Step 7: Add Graphics & Screenshots

**App Icon (512x512):**
- Use the same icon from `assets/images/icon.png`

**Feature Graphic (1024x500):**
- Showcase app's main value proposition
- Include app name and tagline
- Use brand colors (teal/blue)

**Screenshots (5-6, 1080x1920 each):**
1. Home screen with quick actions
2. Product search results
3. Price comparison view
4. Wishlist with price tracking
5. Notification preferences
6. Profile settings

**Promo Graphic (180x120):**
- Small promotional image for store

### Step 8: Add Privacy Policy & Permissions

**Privacy Policy URL:**
```
https://pricecheck.app/privacy
```

**Permissions Justification:**
- **Camera**: For barcode scanning
- **Storage**: For photo uploads in price submissions
- **Notifications**: For price drop alerts

### Step 9: Content Rating Questionnaire

1. Go to "Content rating"
2. Complete the IARC questionnaire
3. Select appropriate ratings for each category
4. Submit for rating

### Step 10: Release Management

1. Go to "Release" → "Production"
2. Click "Create new release"
3. Upload APK/AAB file
4. Add release notes:
   ```
   Version 1.0.0 - Initial Release
   
   Features:
   - Universal product search with barcode scanning
   - Real-time price comparison
   - Price drop alerts and notifications
   - Wishlist with price tracking
   - Multi-language support (EN, FR, AR)
   - Community price submissions
   ```
5. Review and submit for review

**Review typically takes 2-4 hours**

---

## Build & Signing Configuration

### Expo Application Services (EAS) Setup

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure project
eas build:configure

# Create eas.json in project root
```

**eas.json Configuration:**
```json
{
  "build": {
    "preview": {
      "android": {
        "buildType": "apk"
      },
      "ios": {
        "buildType": "simulator"
      }
    },
    "preview2": {
      "android": {
        "buildType": "apk"
      },
      "ios": {
        "buildType": "simulator"
      }
    },
    "preview3": {
      "android": {
        "buildType": "apk"
      },
      "ios": {
        "buildType": "simulator"
      }
    },
    "production": {
      "android": {
        "buildType": "aab"
      },
      "ios": {
        "buildType": "archive"
      }
    }
  },
  "submit": {
    "production": {
      "ios": {
        "autoSubmit": true
      },
      "android": {
        "autoSubmit": true
      }
    }
  }
}
```

### Production Build Commands

```bash
# Build for both platforms
eas build --platform all --auto-submit

# Build iOS only
eas build --platform ios --auto-submit

# Build Android only
eas build --platform android --auto-submit

# Build without auto-submit
eas build --platform all

# Submit after building
eas submit --platform ios
eas submit --platform android
```

---

## App Store Assets & Metadata

### Asset Specifications

| Asset | Size | Format | Location |
|-------|------|--------|----------|
| App Icon | 1024×1024 | PNG | `assets/images/icon.png` |
| Splash Screen | 1242×2688 | PNG | `assets/images/splash-icon.png` |
| Android Foreground | 1080×1080 | PNG | `assets/images/android-icon-foreground.png` |
| Android Background | 1080×1080 | PNG | `assets/images/android-icon-background.png` |
| Feature Graphic (Play Store) | 1024×500 | PNG | `assets/images/feature-graphic.png` |
| Promo Graphic (Play Store) | 180×120 | PNG | `assets/images/promo-graphic.png` |
| Screenshots | 1080×1920 | PNG | `assets/images/screenshots/` |

### Metadata Files

Create these files in project root:

**app-store-description.txt:**
```
PriceCheck helps you find the best prices worldwide. Compare products across stores in Tunisia, France, and beyond. Track price drops with real-time alerts, build your wishlist, and save money on every purchase.

Key Features:
• Universal product search with barcode scanning
• Real-time price comparison across stores
• Automatic price drop alerts and notifications
• Currency conversion (TND, EUR, USD)
• Import tax calculator for cross-border shopping
• Community-driven price submissions
• Wishlist with price tracking
• Multi-language support (English, French, Arabic)

Download PriceCheck today and start saving!
```

**app-store-keywords.txt:**
```
price comparison, shopping, deals, price tracker, barcode scanner, currency converter, wishlist
```

**app-store-support-url.txt:**
```
https://help.pricecheck.app/support
```

---

## Legal Documents

### Privacy Policy Template

Create `PRIVACY_POLICY.md`:

```markdown
# Privacy Policy for PriceCheck

**Effective Date**: February 2, 2026

## Introduction

PriceCheck ("we," "us," "our," or "Company") operates the PriceCheck mobile application (the "Service"). This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.

## Information Collection and Use

### Types of Data Collected

**Personal Data:**
- Email address (for account creation)
- Name (optional profile information)
- Device identifier (for push notifications)
- Location data (for local store searches)

**Usage Data:**
- Search queries
- Product comparisons
- Price alerts created
- Wishlist items
- App interactions and features used

**Device Information:**
- Device type and model
- Operating system version
- Mobile network information
- Device identifiers

### Use of Data

We use the collected data for various purposes:
- To provide and maintain the Service
- To notify you about changes to the Service
- To allow you to participate in interactive features
- To provide customer support
- To gather analysis or valuable information to improve the Service
- To monitor the usage of the Service
- To detect, prevent, and address technical and security issues

## Data Security

The security of your data is important to us but remember that no method of transmission over the Internet or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.

## Changes to This Privacy Policy

We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Effective Date" at the top of this Privacy Policy.

## Contact Us

If you have any questions about this Privacy Policy, please contact us at:
- Email: privacy@pricecheck.app
- Address: Tunis, Tunisia

---
```

### Terms of Service Template

Create `TERMS_OF_SERVICE.md`:

```markdown
# Terms of Service for PriceCheck

**Effective Date**: February 2, 2026

## 1. Agreement to Terms

By accessing and using the PriceCheck application ("Service"), you accept and agree to be bound by the terms and provision of this agreement.

## 2. Use License

Permission is granted to temporarily download one copy of the materials (information or software) on PriceCheck's Service for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:

- Modifying or copying the materials
- Using the materials for any commercial purpose or for any public display
- Attempting to decompile or reverse engineer any software contained on the Service
- Removing any copyright or other proprietary notations from the materials
- Transferring the materials to another person or "mirroring" the materials on any other server

## 3. Disclaimer

The materials on PriceCheck's Service are provided on an 'as is' basis. PriceCheck makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.

## 4. Limitations

In no event shall PriceCheck or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on PriceCheck's Service.

## 5. Accuracy of Materials

The materials appearing on PriceCheck's Service could include technical, typographical, or photographic errors. PriceCheck does not warrant that any of the materials on the Service are accurate, complete, or current. PriceCheck may make changes to the materials contained on the Service at any time without notice.

## 6. Links

PriceCheck has not reviewed all of the sites linked to its Service and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by PriceCheck of the site. Use of any such linked website is at the user's own risk.

## 7. Modifications

PriceCheck may revise these terms of service for the Service at any time without notice. By using this Service, you are agreeing to be bound by the then current version of these terms of service.

## 8. Governing Law

These terms and conditions are governed by and construed in accordance with the laws of Tunisia, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.

## 9. Contact Information

If you have any questions about these Terms of Service, please contact us at:
- Email: legal@pricecheck.app
- Address: Tunis, Tunisia

---
```

---

## Troubleshooting & Common Issues

### iOS Build Failures

**Issue**: "Certificate not found"
- **Solution**: Ensure certificate is installed in Keychain. Run `security find-certificate -c "Apple Distribution"` to verify.

**Issue**: "Provisioning profile not found"
- **Solution**: Download profile from Apple Developer Portal and install locally.

**Issue**: "Build rejected for policy violation"
- **Solution**: Ensure app complies with App Store Review Guidelines. Common issues: excessive ads, misleading content, privacy violations.

### Android Build Failures

**Issue**: "Keystore not found"
- **Solution**: Ensure keystore file path is correct in build configuration.

**Issue**: "APK signature invalid"
- **Solution**: Verify keystore password and alias are correct.

**Issue**: "App rejected for policy violation"
- **Solution**: Check Google Play policies. Common issues: permission misuse, deceptive practices, intellectual property violations.

### Common App Store Rejections

| Reason | Solution |
|--------|----------|
| Privacy policy missing | Add privacy policy URL to app listing |
| Unclear app purpose | Write clear, concise app description |
| Excessive permissions | Only request necessary permissions |
| Misleading screenshots | Use actual app screenshots, not mockups |
| Broken links | Test all links in app description |
| Outdated version | Update app version and build number |
| Crash on launch | Thoroughly test on physical devices |
| Incomplete information | Fill all required fields in app listing |

### TestFlight & Internal Testing

**Invite Beta Testers (iOS):**
```bash
# 1. In App Store Connect, go to TestFlight
# 2. Click "Testers and Groups"
# 3. Create group "Beta Testers"
# 4. Add tester emails
# 5. Testers receive email invite
# 6. They download TestFlight app and accept invite
```

**Invite Beta Testers (Android):**
```bash
# 1. In Google Play Console, go to Testing → Internal testing
# 2. Click "Create new release"
# 3. Add testers' Google accounts
# 4. Testers get access via Google Play Store
```

---

## Next Steps After Approval

1. **Monitor App Performance**: Track crash reports, user reviews, and ratings
2. **Respond to Reviews**: Engage with users, address concerns
3. **Plan Updates**: Prepare v1.1 with bug fixes and new features
4. **Marketing**: Promote app on social media, press releases
5. **Analytics**: Set up Firebase or Mixpanel for user tracking

---

**Good luck with your PriceCheck launch! 🚀**
