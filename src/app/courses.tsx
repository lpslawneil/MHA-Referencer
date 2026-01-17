import React, { useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Pressable, Linking } from 'react-native';
import { WebView } from 'react-native-webview';
import { Stack } from 'expo-router';
import { ExternalLink } from 'lucide-react-native';
import { COLORS } from '@/lib/colors';

const SOCIABLEKIT_EMBED_ID = '25643389';

const HTML_CONTENT = `
<!DOCTYPE html>
<html>
<head>
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <style>
    * {
      box-sizing: border-box;
    }
    body {
      margin: 0;
      padding: 16px;
      background-color: #000000;
      font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    }
    /* Style images */
    .sk-eventbrite-event img {
      border-radius: 12px !important;
    }
  </style>
</head>
<body>
  <div class="sk-eventbrite-event" data-embed-id="${SOCIABLEKIT_EMBED_ID}"></div>
  <script src="https://widgets.sociablekit.com/eventbrite-events/widget.js" defer></script>
</body>
</html>
`;

export default function CoursesScreen() {
  const [isLoading, setIsLoading] = useState(true);

  const openEventbrite = () => {
    Linking.openURL('https://www.eventbrite.co.uk/o/neil-allen-32435416629');
  };

  return (
    <View className="flex-1 bg-black">
      <Stack.Screen
        options={{
          title: 'Training Courses',
          headerStyle: { backgroundColor: '#000' },
          headerTintColor: '#fff',
          headerRight: () => (
            <Pressable onPress={openEventbrite} style={styles.headerButton}>
              <ExternalLink size={20} color={COLORS.gold} />
            </Pressable>
          ),
        }}
      />

      {isLoading && (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.gold} />
          <Text style={styles.loadingText}>Loading courses...</Text>
        </View>
      )}

      <WebView
        source={{ html: HTML_CONTENT }}
        style={[styles.webview, isLoading && styles.hidden]}
        onLoadEnd={() => setIsLoading(false)}
        scrollEnabled={true}
        showsVerticalScrollIndicator={false}
        originWhitelist={['*']}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        startInLoadingState={false}
        scalesPageToFit={true}
        onShouldStartLoadWithRequest={(request) => {
          // Open external links in browser
          if (request.url !== 'about:blank' && !request.url.startsWith('data:')) {
            if (request.url.includes('eventbrite')) {
              Linking.openURL(request.url);
              return false;
            }
          }
          return true;
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  webview: {
    flex: 1,
    backgroundColor: '#000000',
  },
  hidden: {
    opacity: 0,
  },
  loadingContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000000',
    zIndex: 10,
  },
  loadingText: {
    color: COLORS.silver,
    marginTop: 12,
    fontSize: 14,
  },
  headerButton: {
    padding: 8,
    marginRight: 8,
  },
});
