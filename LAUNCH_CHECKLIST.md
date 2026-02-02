# PriceCheck App Launch Checklist

**Complete this checklist before submitting to App Stores**

---

## Phase 1: Developer Accounts ✓

- [ ] **Apple Developer Account Created**
  - [ ] Enrolled in Apple Developer Program
  - [ ] Paid $99 annual fee
  - [ ] Received approval email
  - [ ] Can access https://developer.apple.com/account

- [ ] **Google Play Developer Account Created**
  - [ ] Enrolled in Google Play Developer Program
  - [ ] Paid $25 one-time fee
  - [ ] Received approval email
  - [ ] Can access https://play.google.com/console

---

## Phase 2: Signing Credentials ✓

- [ ] **iOS Certificates Ready**
  - [ ] Created Certificate Signing Request (CSR)
  - [ ] Generated Distribution Certificate
  - [ ] Downloaded and installed certificate
  - [ ] Certificate stored securely

- [ ] **Android Keystore Ready**
  - [ ] Generated keystore using keytool
  - [ ] Keystore password saved securely
  - [ ] File location: `/home/ubuntu/pricecheck-app/pricecheck-release.keystore`
  - [ ] Backup copy created

---

## Phase 3: Production Builds ✓

- [ ] **iOS Build (IPA)**
  - [ ] Ran `eas build --platform ios --profile production`
  - [ ] Build completed successfully
  - [ ] Downloaded IPA file
  - [ ] Saved to safe location (e.g., Desktop)
  - [ ] File size: ~50-100 MB

- [ ] **Android Build (AAB)**
  - [ ] Ran `eas build --platform android --profile production`
  - [ ] Build completed successfully
  - [ ] Downloaded AAB file
  - [ ] Saved to safe location (e.g., Desktop)
  - [ ] File size: ~30-60 MB

---

## Phase 4: Testing ✓

- [ ] **iOS Testing (TestFlight)**
  - [ ] Created app in App Store Connect
  - [ ] Uploaded IPA to TestFlight
  - [ ] Invited 10-20 beta testers
  - [ ] Received feedback from testers
  - [ ] Fixed any critical issues
  - [ ] Ready for App Store submission

- [ ] **Android Testing (Google Play)**
  - [ ] Created app in Google Play Console
  - [ ] Uploaded AAB to internal testing
  - [ ] Invited 5-10 beta testers
  - [ ] Received feedback from testers
  - [ ] Fixed any critical issues
  - [ ] Ready for Play Store submission

---

## Phase 5: App Store Metadata ✓

- [ ] **iOS App Store Connect**
  - [ ] App name: "PriceCheck"
  - [ ] Bundle ID: "space.manus.pricecheck.t20260202"
  - [ ] Category: "Shopping"
  - [ ] Privacy Policy URL: https://pricecheck.app/privacy
  - [ ] Support URL: https://help.pricecheck.app/support
  - [ ] Screenshots uploaded (5-6 per device size)
  - [ ] App description filled in
  - [ ] Keywords added
  - [ ] Content rating completed
  - [ ] Pricing set to "Free"
  - [ ] Availability set to desired countries

- [ ] **Android Play Store**
  - [ ] App name: "PriceCheck"
  - [ ] Package name: "space.manus.pricecheck"
  - [ ] Category: "Shopping"
  - [ ] Short description: "Find the best prices worldwide"
  - [ ] Full description filled in
  - [ ] Privacy policy URL: https://pricecheck.app/privacy
  - [ ] Support email: support@pricecheck.app
  - [ ] Feature graphic uploaded (1024x500)
  - [ ] App icon uploaded (512x512)
  - [ ] Screenshots uploaded (5-6 at 1080x1920)
  - [ ] Content rating completed
  - [ ] Pricing set to "Free"

---

## Phase 6: Legal & Compliance ✓

- [ ] **Privacy Policy**
  - [ ] Privacy policy drafted
  - [ ] Covers GDPR requirements
  - [ ] Covers CCPA requirements
  - [ ] Published at https://pricecheck.app/privacy
  - [ ] Linked in app settings

- [ ] **Terms of Service**
  - [ ] Terms drafted
  - [ ] Covers subscription terms
  - [ ] Covers user responsibilities
  - [ ] Published at https://pricecheck.app/terms
  - [ ] Linked in app settings

- [ ] **Permissions Justified**
  - [ ] Camera permission: For barcode scanning
  - [ ] Photo library permission: For price submission photos
  - [ ] Notifications permission: For price alerts
  - [ ] Location permission: For local stores (optional)

---

## Phase 7: Final Checks ✓

- [ ] **App Functionality**
  - [ ] All screens load without errors
  - [ ] Search works correctly
  - [ ] Barcode scanner works
  - [ ] Price comparison works
  - [ ] Wishlist works
  - [ ] Alerts work
  - [ ] Premium paywall works
  - [ ] Subscription management works
  - [ ] All buttons are clickable
  - [ ] No console errors

- [ ] **Performance**
  - [ ] App launches in < 3 seconds
  - [ ] Screens load smoothly
  - [ ] No lag or stuttering
  - [ ] Battery usage is reasonable
  - [ ] Memory usage is reasonable

- [ ] **Offline Support**
  - [ ] App works offline
  - [ ] Search history persists
  - [ ] Wishlist persists offline
  - [ ] Syncs when reconnected

- [ ] **Multi-Language**
  - [ ] English language works
  - [ ] French language works
  - [ ] Arabic language works
  - [ ] RTL works for Arabic

- [ ] **Dark Mode**
  - [ ] Light mode looks good
  - [ ] Dark mode looks good
  - [ ] Colors are readable in both modes

---

## Phase 8: Submission ✓

- [ ] **iOS App Store**
  - [ ] All metadata filled in
  - [ ] Screenshots uploaded
  - [ ] Build selected from TestFlight
  - [ ] Content rating completed
  - [ ] Pricing set
  - [ ] Clicked "Submit for Review"
  - [ ] Received submission confirmation
  - [ ] Waiting for Apple review (24-48 hours)

- [ ] **Android Play Store**
  - [ ] All metadata filled in
  - [ ] Graphics uploaded
  - [ ] Build uploaded
  - [ ] Content rating completed
  - [ ] Pricing set
  - [ ] Clicked "Roll out to production"
  - [ ] Received submission confirmation
  - [ ] Waiting for Google review (24-48 hours)

---

## Phase 9: Post-Launch ✓

- [ ] **Monitor Reviews**
  - [ ] Check App Store reviews daily
  - [ ] Check Play Store reviews daily
  - [ ] Respond to user feedback
  - [ ] Fix reported bugs

- [ ] **Monitor Analytics**
  - [ ] Check download numbers
  - [ ] Check crash reports
  - [ ] Check performance metrics
  - [ ] Check user retention

- [ ] **Plan Updates**
  - [ ] Collect user feedback
  - [ ] Plan v1.1 features
  - [ ] Fix critical bugs
  - [ ] Release updates regularly

---

## Important Notes

**Before You Start**:
- [ ] You have a Mac computer (for iOS) or use EAS Build
- [ ] You have terminal/command line access
- [ ] You have your credit card ready ($99 + $25)
- [ ] You have 10-15 hours available

**During Process**:
- [ ] Keep all passwords and certificates secure
- [ ] Never commit keystore to version control
- [ ] Back up all signing credentials
- [ ] Save all important files

**After Launch**:
- [ ] Monitor app reviews and ratings
- [ ] Respond to user feedback quickly
- [ ] Fix bugs as they're reported
- [ ] Plan regular updates

---

## Support Contacts

| Issue | Contact |
|-------|---------|
| Apple Developer issues | https://developer.apple.com/support/ |
| Google Play issues | https://support.google.com/googleplay/ |
| EAS Build issues | https://docs.expo.dev/eas/ |
| General app issues | support@pricecheck.app |

---

## Timeline

| Phase | Duration | Status |
|-------|----------|--------|
| Create Apple account | 1-2 hours | ⏳ In Progress |
| Create Google account | 1-2 hours | ⏳ In Progress |
| Generate iOS certs | 30 minutes | ⏳ In Progress |
| Generate Android keystore | 30 minutes | ⏳ In Progress |
| Build iOS version | 5-15 minutes | ⏳ In Progress |
| Build Android version | 5-15 minutes | ⏳ In Progress |
| TestFlight testing | 1-2 hours | ⏳ In Progress |
| Google Play testing | 1-2 hours | ⏳ In Progress |
| Submit to App Store | 30 minutes | ⏳ In Progress |
| Submit to Play Store | 30 minutes | ⏳ In Progress |
| Wait for Apple review | 24-48 hours | ⏳ Pending |
| Wait for Google review | 24-48 hours | ⏳ Pending |
| **Total Time** | **~10-15 hours** | ⏳ In Progress |

---

**Last Updated**: February 2, 2026  
**Version**: 1.0

**Good luck with your launch! 🚀**
