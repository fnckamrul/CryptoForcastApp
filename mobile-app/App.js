import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ActivityIndicator, 
  Alert,
  BackHandler,
  Dimensions,
  StatusBar
} from 'react-native';
import { WebView } from 'react-native-webview';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';
import Constants from 'expo-constants';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [webViewRef, setWebViewRef] = useState(null);
  const [canGoBack, setCanGoBack] = useState(false);

  // Get the Replit app URL - you'll need to replace this with your actual Replit app URL
  const REPLIT_APP_URL = 'https://482693f9-5b6e-4513-a48d-522b953655ca-00-34jo5ncmqw0hd.depon82465.replit.dev';

  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (canGoBack && webViewRef) {
        webViewRef.goBack();
        return true;
      }
      return false;
    });

    return () => backHandler.remove();
  }, [canGoBack, webViewRef]);

  const handleLoadStart = () => {
    setIsLoading(true);
  };

  const handleLoadEnd = () => {
    setIsLoading(false);
  };

  const handleError = (syntheticEvent) => {
    const { nativeEvent } = syntheticEvent;
    console.warn('WebView error: ', nativeEvent);
    Alert.alert(
      'Connection Error',
      'Unable to load the crypto forecast app. Please check your internet connection and try again.',
      [{ text: 'OK' }]
    );
  };

  const handleNavigationStateChange = (navState) => {
    setCanGoBack(navState.canGoBack);
  };

  const injectedJavaScript = `
    // Add mobile-specific styling
    const style = document.createElement('style');
    style.innerHTML = \`
      body {
        font-size: 16px !important;
        -webkit-text-size-adjust: 100%;
      }
      .container {
        padding: 10px !important;
      }
      button, .btn {
        min-height: 44px !important;
        padding: 12px !important;
      }
      input, select {
        min-height: 44px !important;
        font-size: 16px !important;
      }
      .card {
        margin: 8px 4px !important;
      }
    \`;
    document.head.appendChild(style);

    // Add viewport meta tag for proper mobile scaling
    const viewport = document.createElement('meta');
    viewport.name = 'viewport';
    viewport.content = 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no';
    document.head.appendChild(viewport);

    true; // Note: this is required, or you'll sometimes get silent failures
  `;

  return (
    <View style={styles.container}>
      <ExpoStatusBar style="light" backgroundColor="#0f172a" />
      
      {isLoading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#10b981" />
          <Text style={styles.loadingText}>Loading Crypto Forecast Pro...</Text>
        </View>
      )}

      <WebView
        ref={(ref) => setWebViewRef(ref)}
        source={{ uri: REPLIT_APP_URL }}
        style={styles.webview}
        onLoadStart={handleLoadStart}
        onLoadEnd={handleLoadEnd}
        onError={handleError}
        onNavigationStateChange={handleNavigationStateChange}
        injectedJavaScript={injectedJavaScript}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={false}
        allowsBackForwardNavigationGestures={true}
        allowsInlineMediaPlayback={true}
        mediaPlaybackRequiresUserAction={false}
        mixedContentMode="always"
        thirdPartyCookiesEnabled={true}
        userAgent="Mozilla/5.0 (Linux; Android 10; Mobile) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.120 Mobile Safari/537.36 CryptoForecastPro/1.0"
        applicationNameForUserAgent="CryptoForecastPro/1.0"
        bounces={false}
        scrollEnabled={true}
        showsHorizontalScrollIndicator={false}
        showsVerticalScrollIndicator={false}
        decelerationRate="normal"
        overScrollMode="never"
        nestedScrollEnabled={true}
        keyboardDisplayRequiresUserAction={false}
        allowsFullscreenVideo={true}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f172a',
    paddingTop: Constants.statusBarHeight,
  },
  webview: {
    flex: 1,
    backgroundColor: '#0f172a',
  },
  loadingContainer: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -75 }, { translateY: -50 }],
    alignItems: 'center',
    zIndex: 1000,
  },
  loadingText: {
    color: '#10b981',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 15,
    textAlign: 'center',
  },
});