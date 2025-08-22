# Crypto Forecast Pro - Mobile App

This is a React Native/Expo mobile wrapper for the Crypto Forecast Pro web application.

## Features

- Native Android APK
- WebView integration with the main crypto forecast app
- Optimized for mobile viewing
- Dark theme support
- Hardware back button support
- Loading states and error handling

## Development Setup

1. Install dependencies:
```bash
cd mobile-app
npm install
```

2. Start the Expo development server:
```bash
npm start
```

3. Scan the QR code with Expo Go app on your phone

## Building APK

### Prerequisites
1. Create an Expo account at https://expo.dev
2. Install EAS CLI: `npm install -g @expo/eas-cli`
3. Login to EAS: `eas login`

### Build Commands

1. **For Development (APK)**:
```bash
eas build --platform android --profile preview
```

2. **For Production (AAB for Google Play)**:
```bash
eas build --platform android --profile production
```

3. **For iOS**:
```bash
eas build --platform ios
```

## Configuration

1. Update `REPLIT_APP_URL` in `App.js` with your actual Replit app URL
2. Customize app name, icons, and package name in `app.json`
3. Add your assets to the `assets/` directory

## App Features

- **Responsive Design**: Optimized for mobile screens
- **Native Navigation**: Hardware back button support
- **Error Handling**: Network error detection and user feedback
- **Performance**: Efficient WebView with mobile optimizations
- **Security**: Proper permissions and secure WebView settings

## Deployment

The app will load your crypto forecast web application in a native WebView, providing a native mobile experience while leveraging your existing web backend.

Your users will be able to:
- Install the app from APK or app stores
- Access all crypto forecast features natively
- Get native mobile performance and UX
- Use hardware back button navigation
- Receive proper mobile keyboard support

## URL Configuration

Make sure to update the `REPLIT_APP_URL` constant in `App.js` with your actual Replit deployment URL.