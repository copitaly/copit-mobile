# COP Italy branding assets

## Canonical source

The maintained branding source set is `resources/branding/`. The supplied
files in that directory are the official artwork and source compositions:

- `logo.png` — full horizontal Church of Pentecost Italy logo, 2400×876.
- `emblem.png` — circular emblem, 1024×1024.
- `icon-only.png` — opaque 1024×1024 launcher icon source.
- `icon-foreground.png` and `icon-background.png` — 1024×1024 Android
  adaptive-icon layers.
- `splash.png` and `splash-dark.png` — 2732×2732 white splash compositions.
- `play-store-icon.png` — separate 512×512 distribution/listing asset.

The platform files under `android/`, `ios/`, and `src/assets/` are derived
copies. Do not edit those files as branding sources. The Angular app uses the
derived `src/assets/img/logo.png` for the About page and
`src/assets/img/emblem.png` for the initial branded splash. The native Android
splash uses the derived `drawable-nodpi/cop_splash_logo.png`.

All supplied source images are opaque RGB PNGs except
`icon-foreground.png`, which is a 1024×1024 PNG with transparent 132 px edge
padding on every side. Preserve that padding and the Android adaptive-icon
16.7% XML inset when updating the emblem.

## Updating the branding

1. Replace the corresponding files in `resources/branding/` with the approved
   artwork. Keep the documented dimensions, white background, proportions and
   colour treatment.
2. Run the scoped generator from the repository root:

   ```text
   npx --no-install @capacitor/assets generate --ios --android --assetPath resources/branding --iconBackgroundColor '#FFFFFF' --iconBackgroundColorDark '#FFFFFF' --splashBackgroundColor '#FFFFFF' --splashBackgroundColorDark '#FFFFFF'
   ```

   This updates launcher/AppIcon and generated legacy splash resources. It is
   not allowed to define the custom Android launch architecture.
3. Reapply the supplied `emblem.png` to
   `android/app/src/main/res/drawable-nodpi/cop_splash_logo.png` and confirm
   `cop_native_splash.xml`, `cop_splash_logo_inset.xml`, `values/styles.xml`
   and `values-v31/styles.xml` still use the white background and existing
   Android 12+ theme structure.
4. Keep all three `Splash.imageset` files at 2732×2732 and keep the existing
   `Splash` storyboard reference. They must share the same white composition
   so `scaleAspectFill` cannot reveal a navy or white-to-blue transition.
5. Copy the approved full logo and emblem to the Angular derived asset paths,
   then run the production build and both Capacitor sync commands.
6. Verify native custom splash resources after sync. Do not run unrestricted
   asset generation, change `StartupSplashService`, or commit generated files
   without reviewing the diff.

The Google Play listing icon remains separate and is not used as the Android
runtime launcher source.
