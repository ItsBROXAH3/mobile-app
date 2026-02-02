# Complete Step-by-Step Guide: From Development to App Store Launch

**For First-Time App Developers**  
**Version**: 1.0.0  
**Last Updated**: February 2, 2026

This guide walks you through every single step needed to launch PriceCheck on iOS App Store and Android Play Store. Follow each step carefully—this is your complete roadmap to publication.

---

## 📋 Overview: What You'll Do

| Phase | Time | What You'll Do |
|-------|------|---------------|
| **Phase 1** | 1-2 hours | Create Apple Developer account |
| **Phase 2** | 1-2 hours | Create Google Play Developer account |
| **Phase 3** | 30 minutes | Generate iOS signing certificates |
| **Phase 4** | 30 minutes | Generate Android signing keystore |
| **Phase 5** | 2-3 hours | Build production versions (iOS & Android) |
| **Phase 6** | 1-2 hours | Set up TestFlight and Google Play testing |
| **Phase 7** | 1-2 hours | Submit to App Stores |
| **Total Time** | ~10-15 hours | Complete from start to finish |

---

# PHASE 1: Create Apple Developer Account (1-2 hours)

## Step 1.1: Prepare Your Information

Before you start, gather these items:

- **Apple ID** (create at https://appleid.apple.com if you don't have one)
- **Credit card** (for $99 annual fee)
- **Legal entity information**:
  - Full legal name (if individual) or company name
  - Address
  - Phone number
  - Tax ID (if applicable)

## Step 1.2: Visit Apple Developer Program

1. Open your web browser
2. Go to: https://developer.apple.com/programs/
3. Click the blue **"Enroll"** button in the top right

## Step 1.3: Sign In with Your Apple ID

1. You'll see a login page
2. Enter your **Apple ID** email address
3. Enter your **password**
4. Complete any two-factor authentication if prompted
5. Click **"Sign In"**

## Step 1.4: Start Enrollment

1. You'll see the enrollment page
2. Click **"Start Your Enrollment"** button
3. Select your entity type:
   - **Individual** (if you're registering as yourself)
   - **Organization** (if you're registering as a company)
4. Click **"Continue"**

## Step 1.5: Provide Legal Information

Fill in the form with your information:

| Field | What to Enter |
|-------|---------------|
| Legal Entity Name | Your full name or company name |
| Address | Your residential or business address |
| City | Your city |
| State/Province | Your state or province |
| Postal Code | Your postal code |
| Country | Your country |
| Phone Number | Your phone number |

**Important**: Make sure this information is accurate—Apple will verify it.

## Step 1.6: Accept Terms and Conditions

1. Read the **Apple Developer Program License Agreement**
2. Check the box: **"I have read and agree to the Apple Developer Program License Agreement"**
3. Click **"Continue"**

## Step 1.7: Complete Payment

1. You'll see the pricing: **$99 USD per year**
2. Click **"Purchase"**
3. Enter your **credit card information**
4. Complete the payment
5. You'll see a confirmation message

## Step 1.8: Wait for Approval

1. Apple will send you an email to confirm your enrollment
2. This usually takes **24-48 hours**
3. Check your email (including spam folder)
4. Once approved, you'll receive a confirmation email

## Step 1.9: Access Apple Developer Portal

1. Once approved, go to: https://developer.apple.com/account
2. Sign in with your Apple ID
3. You should see your developer account dashboard
4. **Congratulations!** You now have an Apple Developer account ✅

---

# PHASE 2: Create Google Play Developer Account (1-2 hours)

## Step 2.1: Prepare Your Information

Before you start, gather these items:

- **Google Account** (create at https://accounts.google.com if you don't have one)
- **Credit card** (for $25 one-time fee)
- **Developer information**:
  - Your name
  - Email address
  - Phone number

## Step 2.2: Visit Google Play Console

1. Open your web browser
2. Go to: https://play.google.com/console
3. You'll see the Google Play Console homepage

## Step 2.3: Sign In with Your Google Account

1. Click **"Sign In"** in the top right
2. Enter your **Google email address**
3. Enter your **password**
4. Complete any two-factor authentication if prompted
5. Click **"Next"**

## Step 2.4: Start Developer Registration

1. You'll see a message: **"Create a Google Play Developer account"**
2. Click the **"Create account"** button
3. You'll see the developer registration form

## Step 2.5: Provide Developer Information

Fill in the form with your information:

| Field | What to Enter |
|-------|---------------|
| Developer Name | Your name or company name |
| Developer Email | Your email address |
| Developer Phone | Your phone number |
| Developer Address | Your address |
| Website (optional) | Your website (or leave blank) |

## Step 2.6: Accept Terms and Conditions

1. Read the **Google Play Developer Program Policies**
2. Check the box: **"I understand and agree with the Google Play Developer Program Policies"**
3. Check the box: **"I understand and agree with the Developer Distribution Agreement"**
4. Click **"Accept"**

## Step 2.7: Complete Payment

1. You'll see the pricing: **$25 USD one-time**
2. Click **"Continue to Payment"**
3. Enter your **credit card information**
4. Complete the payment
5. You'll see a confirmation message

## Step 2.8: Wait for Approval

1. Google will send you an email to confirm your registration
2. This usually takes **24-48 hours**
3. Check your email (including spam folder)
4. Once approved, you'll receive a confirmation email

## Step 2.9: Access Google Play Console

1. Once approved, go to: https://play.google.com/console
2. Sign in with your Google account
3. You should see your developer dashboard
4. **Congratulations!** You now have a Google Play Developer account ✅

---

# PHASE 3: Generate iOS Signing Certificates (30 minutes)

**Note**: This step requires a Mac computer. If you don't have a Mac, you can use EAS Build which handles this automatically.

## Step 3.1: Open Keychain Access (Mac Only)

1. On your Mac, open **Finder**
2. Go to **Applications** → **Utilities**
3. Double-click **Keychain Access**
4. You'll see the Keychain Access application

## Step 3.2: Create Certificate Signing Request (CSR)

1. In Keychain Access, click menu: **Keychain Access** → **Certificate Assistant** → **Request a Certificate from a Certificate Authority**
2. A dialog box will appear with these fields:
   - **User Email Address**: Enter your email (e.g., yourname@example.com)
   - **Common Name**: Enter "PriceCheck Distribution"
   - **CA Email Address**: Leave blank
   - **Request is**: Select "Saved to disk"

3. Click **"Continue"**
4. Choose where to save the file (e.g., Desktop)
5. Name it: **"PriceCheck-CSR.certSigningRequest"**
6. Click **"Save"**
7. Click **"Done"**

## Step 3.3: Access Apple Developer Portal

1. Go to: https://developer.apple.com/account
2. Sign in with your Apple ID
3. Click **"Certificates, IDs & Profiles"** in the left menu

## Step 3.4: Create Distribution Certificate

1. Click **"Certificates"** in the left menu
2. Click the **"+"** button to create a new certificate
3. Select **"App Store and Ad Hoc"** under "Production"
4. Click **"Continue"**
5. Click **"Choose File"**
6. Select your **"PriceCheck-CSR.certSigningRequest"** file
7. Click **"Continue"**
8. Click **"Download"** to save the certificate
9. Save it as **"PriceCheck-Distribution.cer"**

## Step 3.5: Install Certificate (Mac Only)

1. Double-click the downloaded **"PriceCheck-Distribution.cer"** file
2. Keychain Access will automatically install it
3. You'll see a confirmation message
4. **Congratulations!** Your iOS certificate is ready ✅

---

# PHASE 4: Generate Android Signing Keystore (30 minutes)

**Note**: This step requires a terminal/command line. Don't worry—I'll guide you through every command.

## Step 4.1: Open Terminal

**On Mac**:
1. Open **Finder**
2. Go to **Applications** → **Utilities**
3. Double-click **Terminal**

**On Windows**:
1. Press **Windows Key + R**
2. Type: **cmd**
3. Press **Enter**

**On Linux**:
1. Open your terminal application

## Step 4.2: Navigate to Project Directory

Type this command and press Enter:

```bash
cd /home/ubuntu/pricecheck-app
```

## Step 4.3: Generate Keystore

Copy and paste this command into your terminal and press Enter:

```bash
keytool -genkey -v -keystore pricecheck-release.keystore \
  -keyalg RSA -keysize 2048 -validity 10000 \
  -alias pricecheck-key
```

## Step 4.4: Answer Keystore Questions

The terminal will ask you several questions. Answer them carefully:

| Question | What to Enter | Example |
|----------|---------------|---------|
| Enter keystore password | Create a strong password (min 6 chars) | MySecurePassword123 |
| Re-enter new password | Same password as above | MySecurePassword123 |
| What is your first and last name? | Your full name | John Doe |
| What is your organizational unit name? | "PriceCheck" | PriceCheck |
| What is your organization name? | Your company name | My Company |
| What is your City or Locality name? | Your city | San Francisco |
| What is your State or Province name? | Your state | California |
| What is your two-letter country code? | Your country code | US |
| Is CN=... correct? | Type "yes" | yes |

## Step 4.5: Save Keystore Password

**IMPORTANT**: Write down your keystore password somewhere safe!

Create a text file called **"KEYSTORE_PASSWORD.txt"** and save it in a secure location (NOT in your project folder):

```
Keystore Password: MySecurePassword123
Key Alias: pricecheck-key
```

**⚠️ WARNING**: Never share this password or commit it to version control!

## Step 4.6: Verify Keystore Creation

Type this command and press Enter:

```bash
ls -la pricecheck-release.keystore
```

You should see output showing the file was created. **Congratulations!** Your Android keystore is ready ✅

---

# PHASE 5: Build Production Versions (2-3 hours)

## Step 5.1: Install EAS CLI

Open your terminal and type:

```bash
npm install -g eas-cli
```

Press Enter and wait for installation to complete.

## Step 5.2: Login to EAS

Type this command:

```bash
eas login
```

You'll be prompted to:
1. Enter your **Expo account email**
2. Enter your **Expo account password**
3. Confirm login

If you don't have an Expo account, create one at: https://expo.dev

## Step 5.3: Navigate to Project

Type this command:

```bash
cd /home/ubuntu/pricecheck-app
```

## Step 5.4: Build for iOS

Type this command and press Enter:

```bash
eas build --platform ios --profile production
```

**What happens next**:
1. EAS will start building your iOS app
2. You'll see progress messages
3. This takes **5-15 minutes**
4. Once done, you'll see a download link
5. Click the link to download your **IPA file**
6. Save it somewhere safe (e.g., Desktop/PriceCheck-iOS.ipa)

## Step 5.5: Build for Android

Type this command and press Enter:

```bash
eas build --platform android --profile production
```

**What happens next**:
1. EAS will start building your Android app
2. You'll see progress messages
3. This takes **5-15 minutes**
4. Once done, you'll see a download link
5. Click the link to download your **AAB file**
6. Save it somewhere safe (e.g., Desktop/PriceCheck-Android.aab)

**Congratulations!** You now have production builds ✅

---

# PHASE 6: Set Up Testing (1-2 hours)

## Step 6.1: Set Up TestFlight (iOS Testing)

### 6.1.1: Access App Store Connect

1. Go to: https://appstoreconnect.apple.com
2. Sign in with your Apple ID

### 6.1.2: Create App

1. Click **"My Apps"** in the left menu
2. Click the **"+"** button
3. Select **"New App"**
4. Fill in:
   - **Platform**: iOS
   - **Name**: PriceCheck
   - **Primary Language**: English
   - **Bundle ID**: space.manus.pricecheck.t20260202
   - **SKU**: pricecheck-tn-fr-2026
5. Click **"Create"**

### 6.1.3: Upload Build to TestFlight

1. Click **"TestFlight"** in the left menu
2. Click **"iOS Builds"**
3. Click **"+"** to add a new build
4. You'll need to upload your IPA file
5. Follow the prompts to upload your build

### 6.1.4: Invite Beta Testers

1. Click **"Testers and Groups"**
2. Click **"+"** to add testers
3. Enter email addresses of 10-20 beta testers
4. Click **"Send Invite"**
5. They'll receive TestFlight invitations

## Step 6.2: Set Up Google Play Internal Testing (Android Testing)

### 6.2.1: Access Google Play Console

1. Go to: https://play.google.com/console
2. Sign in with your Google account

### 6.2.2: Create App

1. Click **"Create app"**
2. Fill in:
   - **App name**: PriceCheck
   - **Default language**: English
   - **App or game**: App
   - **Free or paid**: Free
3. Click **"Create app"**

### 6.2.3: Upload Build to Internal Testing

1. Click **"Release"** → **"Internal testing"**
2. Click **"Create new release"**
3. Click **"Upload"** and select your AAB file
4. Fill in release notes
5. Click **"Save"**

### 6.2.4: Invite Beta Testers

1. Click **"Testers"**
2. Click **"Create new list"**
3. Enter email addresses of 5-10 beta testers
4. Click **"Save"**
5. They'll receive testing invitations

---

# PHASE 7: Submit to App Stores (1-2 hours)

## Step 7.1: Submit to iOS App Store

### 7.1.1: Fill App Information

1. Go to: https://appstoreconnect.apple.com
2. Click **"My Apps"** → **"PriceCheck"**
3. Click **"App Information"** and fill in:
   - **Privacy Policy URL**: https://pricecheck.app/privacy
   - **Support URL**: https://help.pricecheck.app/support
   - **Category**: Shopping
4. Click **"Save"**

### 7.1.2: Add Screenshots

1. Click **"Screenshots"**
2. Click **"+"** to add screenshots
3. Upload 5-6 screenshots (1242x2688 pixels)
4. Add captions for each screenshot
5. Click **"Save"**

### 7.1.3: Add App Description

1. Click **"App Description"**
2. Fill in:
   - **Name**: PriceCheck
   - **Subtitle**: Find the best prices worldwide
   - **Description**: (See APP_STORE_METADATA.md)
   - **Keywords**: price comparison, shopping, deals
3. Click **"Save"**

### 7.1.4: Complete Content Rating

1. Click **"Content Rating"**
2. Answer the questionnaire
3. Click **"Save"**

### 7.1.5: Set Pricing

1. Click **"Pricing and Availability"**
2. Select **"Free"**
3. Select countries where app is available
4. Click **"Save"**

### 7.1.6: Submit for Review

1. Click **"Version Release"**
2. Select your build from TestFlight
3. Click **"Submit for Review"**
4. You'll see a confirmation message

### 7.1.7: Wait for Review

Apple will review your app (usually 24-48 hours). You'll receive an email with the result.

## Step 7.2: Submit to Google Play Store

### 7.2.1: Fill Store Listing

1. Go to: https://play.google.com/console
2. Click **"PriceCheck"** → **"Store listing"**
3. Fill in:
   - **Short description**: Find the best prices worldwide
   - **Full description**: (See APP_STORE_METADATA.md)
   - **Category**: Shopping
4. Click **"Save"**

### 7.2.2: Add Graphics

1. Click **"Graphics"**
2. Upload:
   - **Feature graphic**: 1024x500 pixels
   - **App icon**: 512x512 pixels
   - **Screenshots**: 5-6 screenshots (1080x1920 pixels)
3. Click **"Save"**

### 7.2.3: Complete Content Rating

1. Click **"Content rating"**
2. Answer the questionnaire
3. Click **"Save"**

### 7.2.4: Set Pricing

1. Click **"Pricing"**
2. Select **"Free"**
3. Click **"Save"**

### 7.2.5: Submit for Review

1. Click **"Release"** → **"Production"**
2. Click **"Create new release"**
3. Upload your AAB file
4. Add release notes
5. Click **"Review and roll out"**
6. Click **"Roll out to production"**

### 7.2.6: Wait for Review

Google will review your app (usually 24-48 hours). You'll receive an email with the result.

---

# ✅ Checklist: Before You Start

Before you begin, make sure you have:

- [ ] Apple ID created
- [ ] Google account created
- [ ] Credit card ready ($99 for Apple + $25 for Google)
- [ ] Mac computer (for iOS certificates, or use EAS Build)
- [ ] Terminal/Command line access
- [ ] Your app's IPA and AAB files ready
- [ ] Screenshots prepared (5-6 per store)
- [ ] App description written
- [ ] Privacy policy URL ready
- [ ] Support email ready

---

# 🆘 Troubleshooting

| Problem | Solution |
|---------|----------|
| "Apple ID not recognized" | Make sure you're using the correct Apple ID email |
| "Payment failed" | Check your credit card details and try again |
| "Build failed" | Check the error message, fix any issues, try again |
| "App rejected" | Read the rejection reason, fix issues, resubmit |
| "Can't find my app in App Store" | Wait 24-48 hours after approval for it to appear |
| "TestFlight invite not received" | Check spam folder, resend invite |

---

# 📞 Support Resources

- **Apple Developer Support**: https://developer.apple.com/support/
- **Google Play Support**: https://support.google.com/googleplay/
- **EAS Build Documentation**: https://docs.expo.dev/eas/
- **Expo Community Forum**: https://forums.expo.dev/

---

# 🎉 Congratulations!

Once your app is approved and published, you'll have successfully launched PriceCheck on both iOS App Store and Android Play Store!

**Next steps after launch**:
1. Monitor app reviews and ratings
2. Respond to user feedback
3. Fix any reported bugs
4. Plan v1.1 features
5. Market your app

---

**Last Updated**: February 2, 2026  
**Version**: 1.0
