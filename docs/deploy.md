# Android Release Build

Use this flow to generate the Play Store upload bundle locally for `copit-mobile`.

## Quick Windows Checklist

1. Install JDK 21.
2. Set `JAVA_HOME`.
3. Verify Java is available:

```powershell
java -version
```

4. Create or locate `peniel-upload.jks` outside the repository.
5. Add `PENIEL_UPLOAD_*` values to:

```text
%USERPROFILE%\.gradle\gradle.properties
```

6. Run:

```powershell
npm run android:bundle
```

7. Confirm this file exists:

```text
android\app\build\outputs\bundle\release\app-release.aab
```

## 1. Install JDK 21

The Android build is configured for Java 21. Install a JDK 21 distribution and confirm it is available:

```powershell
java -version
```

You should see a Java 21 runtime in the output.

## 2. Set `JAVA_HOME`

Point `JAVA_HOME` at the JDK 21 installation directory and add its `bin` folder to `Path`.

PowerShell example for the current session:

```powershell
$env:JAVA_HOME = "C:\Program Files\Eclipse Adoptium\jdk-21"
$env:Path = "$env:JAVA_HOME\bin;$env:Path"
```

Verify:

```powershell
java -version
```

## 3. Create the upload keystore

Create the Play upload keystore outside the repository:

```powershell
keytool -genkeypair `
  -v `
  -keystore C:\Users\USER\keystores\peniel-upload.jks `
  -alias upload `
  -keyalg RSA `
  -keysize 2048 `
  -validity 10000
```

Notes:
- Keep `peniel-upload.jks` outside `copit-mobile/`.
- Do not commit the keystore or its passwords to the repository.

## 4. Add signing values to the user Gradle properties file

Add the signing values to your user-level Gradle properties file:

```text
%USERPROFILE%\.gradle\gradle.properties
```

Example contents:

```properties
PENIEL_UPLOAD_STORE_FILE=C:\\Users\\USER\\keystores\\peniel-upload.jks
PENIEL_UPLOAD_STORE_PASSWORD=your-keystore-password
PENIEL_UPLOAD_KEY_ALIAS=upload
PENIEL_UPLOAD_KEY_PASSWORD=your-key-password
```

These values are read by the Android release signing config at build time. Keep them in the user profile or CI secrets, not in the repo.

## 5. Retrieve the SHA-256 fingerprint for App Links

Use `keytool -list -v` against the local upload keystore:

```powershell
keytool -list -v `
  -keystore C:\Users\USER\keystores\peniel-upload.jks `
  -alias upload
```

Look for the `SHA256:` line in the output.

Paste that value into:

```text
copit-web/public/.well-known/assetlinks.json
```

Replace:

```text
REPLACE_WITH_RELEASE_SIGNING_SHA256_FINGERPRINT
```

with the real fingerprint string from `keytool`.

Important:
- For local/internal testing with your own signed build, the upload keystore fingerprint is typically the one you need.
- For production Play Store App Links, Google Play App Signing may require the fingerprint from the **Play Console App signing certificate** instead of your local upload key.

## 6. Generate the release bundle

From the project root:

```powershell
npm install
npm run android:bundle
```

This script:
- builds the production web app
- syncs Capacitor Android
- runs Gradle `bundleRelease`

Important:
- Android production WebView origin is intentionally fixed by `copit-mobile/capacitor.config.ts`.
- The app must keep:

```ts
server: {
  hostname: 'localhost',
  androidScheme: 'https',
}
```

- Do not inject `server.url` into production, staging, or debug release builds. That would change the WebView origin and break Bible Study S3 CORS expectations.

## 7. Locate the `.aab`

After a successful build, the Play upload bundle is here:

```text
android\app\build\outputs\bundle\release\app-release.aab
```

R8 also writes the native obfuscation mapping to
`android\app\build\outputs\mapping\release\mapping.txt`. Keep that file with
the exact bundle/version code and upload it to Sentry for the matching release
using the project's approved Sentry CI credentials (for example,
`sentry-cli upload-proguard`). Google Play receives mapping information with
the uploaded App Bundle; do not discard the local copy before the Sentry upload.

## R8 release follow-ups

The current AGP 8.13 release build emits Kotlin metadata compatibility warnings
while processing Kotlin 2.2.x dependencies. These warnings are intentionally not
suppressed. Future maintenance should investigate a supported AGP/R8/Kotlin
toolchain alignment before changing those versions.

Native Sentry initialisation remains disabled pending an investigation that does
not reintroduce the Android WebView tap-handling issue. A future Android GitHub
Actions release workflow should build the production bundle and automate both
Sentry ProGuard mapping and JavaScript source-map uploads. It must retain the
exact mapping and source-map artifacts associated with each release/version
code, using CI secrets rather than repository credentials.

Before production release, complete physical-device regression testing for
Capacitor plugins, payments, secure storage, deep links, PDF flows, Sentry
behaviour, and 16 KB memory-page compatibility.

## Troubleshooting

If Gradle fails with:

```text
ERROR: JAVA_HOME is not set and no 'java' command could be found in your PATH.
```

then Java is not available to the Android build yet. Set `JAVA_HOME`, add `%JAVA_HOME%\bin` to `Path`, open a new terminal, and verify:

```powershell
java -version
```

## Optional manual Gradle run

If you want to run Gradle yourself after the Capacitor build/sync step:

```powershell
npm run android:build
cd android
.\gradlew.bat bundleRelease
```
