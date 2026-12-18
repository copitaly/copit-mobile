# Google Play Release Readiness Checklist

Repository audit date: 2026-12-18
Scope: current `copit-mobile` repository state, plus linked donor redirect host configuration in `copit-web`

Status markers:
- `[x]` Completed in the repository
- `[ ]` Still required
- `[-]` Partially complete or depends on local/Play Console setup

## Completed

- [x] Android package identity is no longer using the Ionic starter defaults.
  - `appId`: `com.peniel.platform`
  - visible app name: `COP Italy`
- [x] Android namespace and application ID are aligned to `com.peniel.platform`.
- [x] Android versioning is aligned for the current release.
  - `versionName`: `1.0.23`
  - `versionCode`: `23`
  - `package.json` version: `1.0.23`
- [x] Android release bundle command exists.
  - `npm run android:bundle`
- [x] Release signing configuration is wired to local Gradle properties / environment variables without committing secrets.
  - `PENIEL_UPLOAD_STORE_FILE`
  - `PENIEL_UPLOAD_STORE_PASSWORD`
  - `PENIEL_UPLOAD_KEY_ALIAS`
  - `PENIEL_UPLOAD_KEY_PASSWORD`
- [x] Auth token storage has been migrated away from direct `localStorage` usage in the auth service.
  - secure storage plugin is installed and synced
- [x] Android app backups are disabled.
  - `android:allowBackup="false"`
  - `android:fullBackupContent="false"`
- [x] Existing custom-scheme deep links are still supported.
  - `copit://donate/success`
  - `copit://donate/cancel`
- [x] HTTPS Android App Links intent filters have been added with `android:autoVerify="true"` for the current donor redirect host.
- [x] `copit-web/public/.well-known/assetlinks.json` exists with the correct package name placeholder structure.
- [x] Firebase hosting has been prepared to serve `/.well-known/assetlinks.json` directly.
- [x] Non-auth donation/session persistence has been minimized for fallback behavior.
- [x] A visible internal-test label appears when a production build still points at staging/test configuration.
- [x] Local developer docs exist for:
  - JDK 21
  - `JAVA_HOME`
  - keystore creation
  - signing properties
  - SHA-256 fingerprint retrieval
  - local `.aab` generation

## Required Before Internal Testing

- [ ] Install JDK 21 on the build machine and set `JAVA_HOME`.
  - The current repo expects Java 21 for Android compilation.
- [ ] Confirm `java -version` and Gradle can run locally.
  - The last known blocker was missing `JAVA_HOME` / `java` on the machine.
- [ ] Create a local upload keystore (`peniel-upload.jks`) outside the repo.
- [ ] Add the four `PENIEL_UPLOAD_*` values to user Gradle properties or environment variables.
- [ ] Replace `REPLACE_WITH_RELEASE_SIGNING_SHA256_FINGERPRINT` in:
  - `copit-web/public/.well-known/assetlinks.json`
  with the SHA-256 from the local signing certificate used for internal testing.
- [ ] Build the first signed test bundle locally and confirm output exists at:
  - `android/app/build/outputs/bundle/release/app-release.aab`
- [ ] Verify custom-scheme deep links still open the app on a real Android device.
- [ ] Verify HTTPS App Links on the current donor redirect host open the app on a real Android device.
- [ ] Confirm the current test build label is visible for testers.
- [ ] Verify the Capacitor Android WebView origin remains `https://localhost`.
  - Google Play delivery does not change this origin.
  - `copit-mobile/capacitor.config.ts` is the source of truth.
- [ ] Verify the S3 PDF response includes `Access-Control-Allow-Origin: https://localhost`.
- [ ] Verify Bible Study PDF read, retry, reopen, and download all succeed on the installed internal-test build.

## Required Before Closed Testing

- [ ] Move production mobile environment values off staging infrastructure.
  - Current `environment.prod.ts` still points to staging:
    - `apiBaseUrl` contains `staging`
    - `appOrigin` contains `staging`
- [ ] Replace the current Stripe publishable key in `environment.prod.ts`.
  - Current value starts with `pk_test`
- [ ] Confirm Stripe backend return/cancel URLs point to the correct donor redirect host for the build being tested.
- [ ] Replace the App Links fingerprint in `assetlinks.json` with the actual fingerprint used by the closed-test signed build.
- [ ] Confirm `.well-known/assetlinks.json` is publicly reachable on the test host after deployment.
- [ ] Verify signed `bundleRelease` completes on the actual release machine, not just TypeScript / Capacitor sync.
- [ ] Prepare basic Google Play store listing draft assets.
  - app title
  - short description
  - full description
  - app icon
  - phone screenshots
  - feature graphic
- [ ] Confirm internal/closed testing privacy disclosures and tester notes are ready.

## Required Before Production

- [ ] Replace staging donor redirect host intent filters and documentation with the final production host.
  - Current App Links host is `copit-staging.web.app`
- [ ] Update `copit-web/public/.well-known/assetlinks.json` with the correct production fingerprint.
  - If Play App Signing is enabled, this may need the **Play Console App signing certificate** SHA-256, not the local upload key.
- [ ] Replace all remaining staging/test production environment values.
  - production API base URL
  - production app origin
  - live Stripe publishable key
- [ ] Verify a fully signed production `.aab` can be generated and uploaded.
- [ ] Publish a production privacy policy URL.
  - Current production web policy route: `https://copit-production-97631.web.app/privacy-policy`
  - Published policy content is maintained in `copit-web/src/app/features/legal/privacy-policy/privacy-policy.html`.
  - `copit-mobile/src/app/features/legal/legal-documents.content.ts` contains the in-app copy updated for this remediation; the canonical web policy must be updated and republished separately before claiming public-policy alignment.
  - No privacy policy source was identified in `copit-api`.
- [ ] Complete Google Play Data Safety disclosure.
  - The app handles account/contact data and donation/payment-related data, so Data Safety answers must reflect actual collection, transmission, retention, and deletion behavior.
- [ ] Confirm final Play Console app setup.
  - Play developer account
  - app entry created
  - package name matches `com.peniel.platform`
  - App Signing configured
  - testers/tracks configured
- [ ] Finalize store listing assets and metadata.
  - screenshots for required device classes
  - feature graphic
  - support contact details
  - privacy policy link
  - category/content rating
- [ ] Complete policy/compliance items as needed.
  - content rating questionnaire
  - target audience declaration if applicable
  - ads declaration if applicable

## Google Play Data Safety remediation — release 1.0.23 / versionCode 23

Status: **Documentation prepared; Play Console submission and Google confirmation remain outstanding.**
The in-app privacy policy now records the following implementation-backed disclosures:

- Name and phone number may be collected where the account, donor, church, or support workflow requires them.
- Stripe may conditionally collect app-scoped Android identifiers and device information during 3D Secure payment authentication for payment authentication, fraud prevention, and payment security.
- Payment-authentication information may be transferred by Stripe to relevant card networks and issuing banks when required for authentication or transaction risk decisions.
- Android ID/app-scoped Android identifiers are distinct from the resettable Android Advertising ID. The app does not request the Android Advertising ID permission for advertising or analytics.
- Production Sentry monitoring receives crash, error, HTTP and diagnostic context as configured by the app, including sanitized app/device and limited troubleshooting context.
- Firebase Analytics is not active in the reviewed production mobile configuration.

### Recommended Play Console declaration

Treat the following as a recommendation for review by the release owner and privacy/legal owner, not as a completed declaration:

| Data Safety area | Recommended treatment | Evidence and limitation |
| --- | --- | --- |
| Name and phone number | Declare under Personal info when collected by account, donor or support flows; state only purposes actually used, such as app functionality, account management or developer communications. | `src/app/core/models/user.model.ts`, profile/account flows and the in-app policy. Confirm final collection/sharing answers against the production backend and Play questionnaire. |
| Payment information | Review Stripe’s payment-provider exception carefully. Do not claim that COP Italy collects full card numbers; the app uses Stripe PaymentSheet and does not expose full card numbers to COP Italy. Declare payment/purchase data received or retained by COP Italy, such as transaction status and references, where applicable. | `src/app/core/services/stripe-payment.service.ts`, donation flows and the in-app policy. Provider collection does not remove the need to review data returned to COP Italy. |
| Device or other IDs | Declare conditional Stripe 3D Secure app-scoped Android identifier/device-information processing if it is in scope for the shipped Android payment flow. Do not declare Advertising ID collection based only on the Android SDK permission; the manifest removes AD_ID permissions and production analytics is disabled. | Stripe SDK/payment-authentication audit evidence and `android/app/src/main/AndroidManifest.xml`. Confirm exact SDK behavior for the release artifact. |
| Diagnostics and crash logs | Declare Sentry crash/error/diagnostic processing under App info and performance, with purposes limited to those applicable to the final form. | `src/app/core/services/sentry-telemetry.service.ts`, `sentry-http.interceptor.ts`, production environment configuration and Sentry project settings. Verify final Sentry data-processing configuration. |
| Sharing and transfers | Describe service-provider processing and the payment-authentication path to Stripe, card networks and issuing banks where the Play questionnaire requires it. | The app policy records the path without asserting unverified contractual terms. Confirm provider roles, countries and contracts separately. |

Do not invent retention periods, contractual terms, transfer countries, or SDK collection behavior that has not been confirmed for the release artifact. The policy warning is not resolved until Google Play confirms that the Data Safety submission and privacy-policy disclosures are accepted.

### Official references used for the recommendation

- [Google Play Data safety section](https://support.google.com/googleplay/android-developer/answer/10787469)
- [Google Play User Data policy](https://support.google.com/googleplay/android-developer/answer/10144311)
- [Android Advertising ID guidance](https://developer.android.com/identity/ad-id)
- [Android guidance on selecting identifiers](https://developer.android.com/identity/user-data-ids)
- [Stripe 3D Secure documentation](https://docs.stripe.com/payments/3d-secure)
- [Sentry Capacitor documentation](https://docs.sentry.io/platforms/javascript/guides/capacitor/)

These references support the declaration framework; they do not replace verification of the exact production bundle, provider configuration, privacy-policy publication, or Play Console answers.

## Current Risk Summary

- [-] Package identity, versioning, secure auth storage, backup hardening, and signing hooks are in good shape in the repo.
- [-] App Links are structurally in place, but still pointed at the current staging donor redirect host and still use a placeholder SHA-256 in `assetlinks.json`.
- [ ] The current `production` environment is not production-safe for Play release because it still uses staging URLs and a Stripe `pk_test` key.
- [ ] A signed `.aab` has not yet been fully verified from this environment because Java/`JAVA_HOME` and local signing inputs are still machine-dependent prerequisites.
- [ ] Privacy policy, Data Safety, store listing assets, and Play Console setup remain external release blockers.

## Bible Study Release Verification

Run this checklist for each Android release candidate:

1. Build the production web bundle.
   - `npm run build`
2. Sync the native Android project.
   - `npx cap sync android`
3. Generate the signed release artifact.
   - `npm run android:bundle`
4. Upload the signed APK/AAB to Google Play Internal Testing.
5. Install the Internal Testing build on a real Android device.
6. Verify the running app origin is `https://localhost`.
   - Confirm in Android WebView DevTools or equivalent runtime inspection.
7. Open a Bible Study manual and confirm the signed S3 PDF response includes:
   - `Access-Control-Allow-Origin: https://localhost`
8. Confirm the full Bible Study flow works:
   - read
   - retry after a failed render
   - reopen the same manual
   - download/share the PDF
