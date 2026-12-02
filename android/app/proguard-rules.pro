# COP Italy app-specific R8 rules.
# Capacitor's consumer rules already preserve @CapacitorPlugin classes,
# @PluginMethod bridge methods, Cordova plugins, and plugin discovery classes.
# Do not add blanket package-wide keep rules here.

# Preserve metadata used by Capacitor plugin discovery, JavaScript bridge
# methods, Gson/Stripe serialization, and Sentry.
-keepattributes AnnotationDefault,Exceptions,InnerClasses,EnclosingMethod,Signature,SourceFile,LineNumberTable
-keepattributes RuntimeVisibleAnnotations,RuntimeInvisibleAnnotations,RuntimeVisibleParameterAnnotations,RuntimeInvisibleParameterAnnotations

# Retain only members explicitly addressed by Android WebView's reflective JS
# bridge contract. Capacitor's @PluginMethod rules come from its consumer file.
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}

# Keep source locations and renamed source file metadata for Sentry/native
# crash symbolication. AGP/R8 writes the mapping to:
# android/app/build/outputs/mapping/release/mapping.txt
-renamesourcefileattribute SourceFile
