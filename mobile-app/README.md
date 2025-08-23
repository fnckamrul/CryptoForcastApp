# Crypto Forecast Pro - Mobile App (Flutter)

This is a Flutter mobile application that provides a native mobile experience for the Crypto Forecast Pro web application.

## Features

- Native Android APK and iOS IPA
- WebView integration with the main crypto forecast app
- Optimized for mobile viewing
- Dark theme support
- Hardware back button support
- Loading states and error handling
- Cross-platform compatibility (single codebase for iOS and Android)

## Development Setup

### Prerequisites
- Flutter SDK 3.13+ 
- Dart SDK 3.1+
- Android Studio (for Android development)
- Xcode (for iOS development, macOS only)

### Installation

1. Install Flutter following the [official guide](https://docs.flutter.dev/get-started/install)

2. Navigate to mobile app directory:
```bash
cd mobile-app
```

3. Get Flutter dependencies:
```bash
flutter pub get
```

4. Verify installation:
```bash
flutter doctor
```

### Running the App

1. **Android Emulator or Device**:
```bash
flutter run -d android
```

2. **iOS Simulator or Device** (macOS only):
```bash
flutter run -d ios
```

3. **List available devices**:
```bash
flutter devices
```

## Building for Production

### Android APK
```bash
flutter build apk --release
```

### Android App Bundle (for Google Play Store)
```bash
flutter build appbundle --release
```

### iOS (macOS only)
```bash
flutter build ios --release
```

## Configuration

1. Update `replitAppUrl` in `lib/crypto_webview.dart` with your actual Replit app URL
2. Customize app metadata in `pubspec.yaml`
3. Update Android settings in `android/app/src/main/AndroidManifest.xml`
4. Update iOS settings in `ios/Runner/Info.plist`

## Project Structure

```
mobile-app/
├── lib/
│   ├── main.dart              # App entry point
│   └── crypto_webview.dart    # WebView component
├── android/                   # Android configuration
├── ios/                      # iOS configuration
├── pubspec.yaml              # Dependencies and metadata
└── assets/                   # App resources
```

## App Features

- **Cross-Platform**: Single codebase for iOS and Android
- **Responsive Design**: Optimized for mobile screens
- **Native Navigation**: Hardware back button support
- **Error Handling**: Network error detection and user feedback
- **Performance**: Efficient WebView with mobile optimizations
- **Security**: Proper permissions and secure WebView settings
- **Connectivity Check**: Automatic network status monitoring

## Development Commands

```bash
# Clean build artifacts
flutter clean

# Get dependencies
flutter pub get

# Run app in debug mode
flutter run

# Run tests
flutter test

# Analyze code for issues
flutter analyze

# Update Flutter
flutter upgrade
```

## Deployment

The app loads your crypto forecast web application in a native WebView, providing a native mobile experience while leveraging your existing web backend.

Your users will be able to:
- Install the app from APK, Google Play, or App Store
- Access all crypto forecast features natively
- Get native mobile performance and UX
- Use hardware back button navigation
- Receive proper mobile keyboard support
- Experience smooth cross-platform performance

## Troubleshooting

### Common Issues

1. **Build errors**: Run `flutter clean` then `flutter pub get`
2. **WebView not loading**: Check network connection and app URL
3. **iOS issues**: Ensure Xcode is properly installed (macOS only)
4. **Android issues**: Verify Android SDK configuration

### URL Configuration

Make sure to update the `replitAppUrl` constant in `lib/crypto_webview.dart` with your actual Replit deployment URL.

## Migration from React Native

This Flutter version replaces the previous React Native implementation with improved:
- Performance and stability
- Cross-platform consistency  
- Easier maintenance with single codebase
- Better WebView implementation
- Enhanced error handling