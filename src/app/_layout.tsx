import { ThemeProvider, Theme } from '@react-navigation/native';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { KeyboardProvider } from 'react-native-keyboard-controller';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { COLORS } from '@/lib/colors';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

// Custom dark theme with LPS Law brand colors
const LPSLawTheme: Theme = {
  dark: true,
  colors: {
    primary: COLORS.gold,
    background: COLORS.black,
    card: COLORS.darkCard,
    text: '#FFFFFF',
    border: COLORS.darkBorder,
    notification: COLORS.gold,
  },
  fonts: {
    regular: {
      fontFamily: 'System',
      fontWeight: '400',
    },
    medium: {
      fontFamily: 'System',
      fontWeight: '500',
    },
    bold: {
      fontFamily: 'System',
      fontWeight: '700',
    },
    heavy: {
      fontFamily: 'System',
      fontWeight: '800',
    },
  },
};

function RootLayoutNav() {
  return (
    <ThemeProvider value={LPSLawTheme}>
      <Stack>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="topic-detail"
          options={{
            headerStyle: { backgroundColor: COLORS.black },
            headerTintColor: '#FFFFFF',
            headerShadowVisible: false,
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="search"
          options={{
            headerStyle: { backgroundColor: COLORS.black },
            headerTintColor: '#FFFFFF',
            headerShadowVisible: false,
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="timeline"
          options={{
            headerTitle: 'Timeline',
            headerStyle: { backgroundColor: COLORS.black },
            headerTintColor: '#FFFFFF',
            headerShadowVisible: false,
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="bookmarks"
          options={{
            headerTitle: 'Bookmarks',
            headerStyle: { backgroundColor: COLORS.black },
            headerTintColor: '#FFFFFF',
            headerShadowVisible: false,
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="flowchart"
          options={{
            headerTitle: 'Flowchart',
            headerStyle: { backgroundColor: COLORS.black },
            headerTintColor: '#FFFFFF',
            headerShadowVisible: false,
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="flowchart-detail"
          options={{
            headerStyle: { backgroundColor: COLORS.black },
            headerTintColor: '#FFFFFF',
            headerShadowVisible: false,
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="external-links"
          options={{
            headerTitle: 'External Links',
            headerStyle: { backgroundColor: COLORS.black },
            headerTintColor: '#FFFFFF',
            headerShadowVisible: false,
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="courses"
          options={{
            headerTitle: 'Training Courses',
            headerStyle: { backgroundColor: COLORS.black },
            headerTintColor: '#FFFFFF',
            headerShadowVisible: false,
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="changes-standalone"
          options={{
            headerTitle: "What's Changing",
            headerStyle: { backgroundColor: COLORS.black },
            headerTintColor: '#FFFFFF',
            headerShadowVisible: false,
            headerBackTitle: 'Back',
          }}
        />
        <Stack.Screen
          name="sections-standalone"
          options={{
            headerTitle: 'Sections',
            headerStyle: { backgroundColor: COLORS.black },
            headerTintColor: '#FFFFFF',
            headerShadowVisible: false,
            headerBackTitle: 'Back',
          }}
        />
      </Stack>
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <KeyboardProvider>
            <StatusBar style="light" />
            <RootLayoutNav />
          </KeyboardProvider>
        </GestureHandlerRootView>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}
