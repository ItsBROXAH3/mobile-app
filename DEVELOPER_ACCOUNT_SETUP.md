# Developer Account Setup Guide for PriceCheck

**Version**: 1.0.0  
**Last Updated**: February 2, 2026

This guide covers the complete setup process for iOS App Store and Android Play Store developer accounts, including certificates, signing, and initial configuration.

---

## Part 1: iOS App Store Setup

### Step 1: Enroll in Apple Developer Program

1. **Visit Apple Developer Program**
   - Go to https://developer.apple.com/programs/
   - Click "Enroll"
   - Sign in with your Apple ID (create one if needed)

2. **Complete Enrollment**
   - Choose "Individual" or "Organization" account type
   - Provide legal entity information
   - Accept Apple Developer Program License Agreement
   - Pay $99 USD annual fee
   - Verify your email address

3. **Enrollment Approval**
   - Apple reviews your application (usually 24-48 hours)
   - You'll receive confirmation email
   - Access Apple Developer Portal at https://developer.apple.com/account

### Step 2: Create App ID

1. **Access Apple Developer Portal**
   - Go to https://developer.apple.com/account
   - Sign in with your Apple ID
   - Click "Certificates, IDs & Profiles"

2. **Register App ID**
   - Click "Identifiers" → "App IDs"
   - Click "+" to create new App ID
   - Select "App IDs" as identifier type
   - Choose "App" as app type
   - Enter description: "PriceCheck"
   - Enter Bundle ID: `space.manus.pricecheck.t20260202`
   - Select capabilities (Push Notifications, HomeKit, etc.)
   - Click "Continue" → "Register"

3. **Enable Required Capabilities**
   - Push Notifications (for price alerts)
   - HomeKit (optional, for smart home integration)
   - HealthKit (optional, for fitness tracking)
   - Click "Save"

### Step 3: Create Distribution Certificate

1. **Create Certificate**
   - In Developer Portal, click "Certificates"
   - Click "+" to create new certificate
   - Select "App Store and Ad Hoc" under Production
   - Click "Continue"

2. **Generate Certificate Signing Request (CSR)**
   - On your Mac, open Keychain Access
   - Go to Keychain Access → Certificate Assistant → Request a Certificate from a Certificate Authority
   - Enter email address: your-email@example.com
   - Enter common name: "PriceCheck Distribution"
   - Select "Saved to disk"
   - Click "Continue" and save CSR file

3. **Upload CSR**
   - In Developer Portal, click "Choose File"
   - Select your CSR file
   - Click "Continue"
   - Click "Download" to save certificate
   - Double-click certificate to install in Keychain

### Step 4: Create Provisioning Profile

1. **Create Profile**
   - In Developer Portal, click "Provisioning Profiles"
   - Click "+" to create new profile
   - Select "App Store" under Distribution
   - Click "Continue"

2. **Configure Profile**
   - Select App ID: "space.manus.pricecheck.t20260202"
   - Click "Continue"
   - Select certificate you created above
   - Click "Continue"

3. **Name and Download**
   - Enter profile name: "PriceCheck App Store"
   - Click "Generate"
   - Click "Download" to save profile
   - Double-click to install in Xcode

### Step 5: Create App Store Connect Record

1. **Access App Store Connect**
   - Go to https://appstoreconnect.apple.com
   - Sign in with your Apple ID
   - Click "My Apps"

2. **Create New App**
   - Click "+"
   - Select "New App"
   - Choose platform: iOS
   - Enter app name: "PriceCheck"
   - Select primary language: English
   - Select bundle ID: "space.manus.pricecheck.t20260202"
   - Enter SKU: "pricecheck-tn-fr-2026"
   - Click "Create"

3. **Fill App Information**
   - Privacy Policy URL: https://pricecheck.app/privacy
   - Support URL: https://help.pricecheck.app/support
   - Category: Shopping
   - Content Rating: Completed (see APP_STORE_METADATA.md)
   - Pricing: Free
   - Availability: Select countries

---

## Part 2: Android Play Store Setup

### Step 1: Create Google Play Developer Account

1. **Visit Google Play Console**
   - Go to https://play.google.com/console
   - Click "Create account"
   - Sign in with your Google account (create one if needed)

2. **Complete Registration**
   - Accept Google Play Developer Program Policies
   - Pay $25 USD one-time registration fee
   - Provide developer information (name, email, address)
   - Verify payment method

3. **Account Activation**
   - Google reviews your application (usually 24-48 hours)
   - You'll receive confirmation email
   - Access Google Play Console at https://play.google.com/console

### Step 2: Generate Android Keystore

1. **Create Keystore on Your Machine**
   ```bash
   keytool -genkey -v -keystore pricecheck-release.keystore \
     -keyalg RSA -keysize 2048 -validity 10000 \
     -alias pricecheck-key
   ```

2. **Answer Keystore Questions**
   - Keystore password: [Create strong password, save it]
   - Key password: [Same as keystore password]
   - First and last name: Your Name
   - Organizational unit: PriceCheck
   - Organization: Your Company
   - City: Your City
   - State: Your State
   - Country: Your Country (2-letter code)

3. **Secure Keystore**
   - Save `pricecheck-release.keystore` in secure location
   - **IMPORTANT**: Back up this file - you cannot regenerate it
   - Store password in secure password manager
   - Never commit to version control

### Step 3: Create Play Store App

1. **Access Google Play Console**
   - Go to https://play.google.com/console
   - Click "Create app"
   - Enter app name: "PriceCheck"
   - Select default language: English
   - Select app category: Shopping
   - Select app type: Free
   - Click "Create app"

2. **Fill App Details**
   - Short description: "Find the best prices worldwide"
   - Full description: (see APP_STORE_METADATA.md)
   - Privacy policy: https://pricecheck.app/privacy
   - Support email: support@pricecheck.app
   - Website: https://pricecheck.app

### Step 4: Configure App Signing

1. **Enable Google Play App Signing**
   - In Google Play Console, go to "Release" → "Setup" → "App signing"
   - Google will generate signing key (recommended)
   - Or upload your keystore (advanced)

2. **Configure Build Signing in app.config.ts**
   ```typescript
   android: {
     buildType: "aab",
     gradleCommand: ":app:bundleRelease",
     keystore: {
       keystorePath: "./pricecheck-release.keystore",
       keystorePassword: process.env.KEYSTORE_PASSWORD,
       keyAlias: "pricecheck-key",
       keyPassword: process.env.KEY_PASSWORD,
     },
   }
   ```

3. **Set Environment Variables**
   ```bash
   export KEYSTORE_PASSWORD="your-keystore-password"
   export KEY_PASSWORD="your-key-password"
   ```

### Step 5: Create App Bundle

1. **Build App Bundle**
   ```bash
   cd /home/ubuntu/pricecheck-app
   eas build --platform android --profile production
   ```

2. **Monitor Build**
   - EAS will build your app bundle (AAB format)
   - Takes 5-15 minutes
   - Download APK/AAB when ready

---

## Part 3: Prepare for First Build

### Update app.config.ts

```typescript
const env = {
  appName: "PriceCheck",
  appSlug: "pricecheck",
  logoUrl: "https://s3.amazonaws.com/...icon.png", // S3 URL
  scheme: "manus20260202",
  iosBundleId: "space.manus.pricecheck.t20260202",
  androidPackage: "space.manus.pricecheck",
};
```

### Install EAS CLI

```bash
npm install -g eas-cli
```

### Configure EAS

```bash
cd /home/ubuntu/pricecheck-app
eas login
```

### Create eas.json (Already Created)

See `eas.json` in project root for build configuration.

---

## Part 4: Build and Test

### Build for TestFlight (iOS)

```bash
eas build --platform ios --profile production
```

**Steps**:
1. EAS builds your app for iOS
2. Download IPA file
3. Upload to TestFlight
4. Invite 10-20 beta testers
5. Collect feedback
6. Fix any issues
7. Submit to App Store

### Build for Google Play Internal Testing (Android)

```bash
eas build --platform android --profile production
```

**Steps**:
1. EAS builds your app bundle
2. Upload to Google Play Console
3. Create internal testing track
4. Invite 5-10 beta testers
5. Collect feedback
6. Fix any issues
7. Submit to Play Store

---

## Part 5: Submit to App Stores

### iOS App Store Submission

1. **Prepare Screenshots**
   - 5-6 screenshots per device (iPhone 6.7", iPhone 5.5")
   - 1242x2688 pixels (portrait)
   - Show key features

2. **Add Screenshots to App Store Connect**
   - Click "Screenshots" in App Store Connect
   - Upload for each device size
   - Add captions for each screenshot

3. **Complete App Information**
   - Version number: 1.0.0
   - Build: Select from TestFlight
   - Rating: Complete content rating questionnaire
   - Review information: Contact email, demo account (if needed)

4. **Submit for Review**
   - Click "Submit for Review"
   - Apple reviews (typically 24-48 hours)
   - Check email for approval/rejection

5. **Release to App Store**
   - Once approved, click "Release"
   - App appears in App Store within hours

### Android Play Store Submission

1. **Prepare Graphics**
   - Feature graphic: 1024x500 pixels
   - App icon: 512x512 pixels
   - Screenshots: 1080x1920 pixels (5-6 screenshots)

2. **Add Graphics to Play Store**
   - Go to "Store listing"
   - Upload feature graphic
   - Upload app icon
   - Upload screenshots

3. **Complete Store Listing**
   - Short description: 80 characters max
   - Full description: 4000 characters max
   - Category: Shopping
   - Content rating: Complete questionnaire

4. **Configure Release**
   - Go to "Release" → "Production"
   - Click "Create new release"
   - Upload AAB file
   - Add release notes
   - Review permissions

5. **Submit for Review**
   - Click "Review and roll out"
   - Google reviews (typically 24-48 hours)
   - Check email for approval/rejection

6. **Release to Play Store**
   - Once approved, click "Roll out to production"
   - App appears in Play Store within hours

---

## Part 6: Post-Launch Monitoring

### Monitor App Performance

**iOS App Store Connect**:
- Crashes and Hangs
- Performance metrics
- User reviews and ratings
- Download trends

**Android Play Store Console**:
- Crashes and ANRs
- Performance metrics
- User reviews and ratings
- Download trends

### Respond to Reviews

- Check reviews regularly
- Respond to negative reviews professionally
- Thank users for positive feedback
- Fix issues reported by users

### Plan Updates

- Monitor crash reports
- Collect user feedback
- Plan v1.1 features
- Release updates regularly (monthly)

---

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Build fails with signing error | Verify keystore path and passwords are correct |
| App rejected by Apple | Review rejection reason, fix issues, resubmit |
| App rejected by Google | Review rejection reason, fix issues, resubmit |
| Low download rate | Optimize app store listing, keywords, screenshots |
| High crash rate | Monitor crash reports, fix bugs, release update |
| Low conversion to premium | A/B test paywall, optimize pricing, improve features |

---

## Security Best Practices

1. **Keystore Security**
   - Never commit keystore to version control
   - Store password in secure password manager
   - Back up keystore in secure location
   - Use different keystores for development and production

2. **API Keys**
   - Never commit API keys to version control
   - Use environment variables
   - Rotate keys regularly
   - Use separate keys for development and production

3. **Certificates**
   - Renew certificates before expiration
   - Keep backup of certificates
   - Use strong passwords
   - Monitor certificate usage

4. **Account Security**
   - Use strong passwords
   - Enable two-factor authentication
   - Review account activity regularly
   - Limit team member access

---

## Useful Resources

- **Apple Developer**: https://developer.apple.com
- **App Store Connect**: https://appstoreconnect.apple.com
- **Google Play Console**: https://play.google.com/console
- **EAS Documentation**: https://docs.expo.dev/eas/
- **Expo Router**: https://docs.expo.dev/router/introduction/
- **React Native**: https://reactnative.dev

---

**Last Updated**: February 2, 2026  
**Version**: 1.0
