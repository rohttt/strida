import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { QueryClientProvider } from '@tanstack/react-query';
import { useFonts } from 'expo-font';
import { Stack, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';

import { useAuth } from '@/hooks/useAuth';
import { useColorScheme } from '@/hooks/useColorScheme';
import { queryClient } from '@/services/queryClient';
import CustomSplashScreen from '../components/CustomSplashScreen';

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

  const { isAuthenticated, initialize } = useAuth();
  const router = useRouter();
  const segments = useSegments();
  
  // State to control custom splash screen visibility
  const [showCustomSplash, setShowCustomSplash] = useState(true);

  useEffect(() => {
    if (!loaded) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!isAuthenticated) {
      // User is not authenticated, redirect to login
      if (!inAuthGroup) {
        console.log('Redirecting to login - user not authenticated and not in auth group');
        router.replace('/(auth)/login');
      }
    } else if (isAuthenticated && inAuthGroup) {
      // User is authenticated but in auth group, redirect to main app
      console.log('Redirecting to tabs - user authenticated but in auth group');
      router.replace('/(tabs)');
    }
  }, [isAuthenticated, segments, loaded, router]);

  useEffect(() => {
    const prepare = async () => {
      try {
        // Keep the splash screen visible while we fetch resources
        await SplashScreen.preventAutoHideAsync();
        // Splash screen prevented from auto-hiding
      } catch (e) {
        console.warn('Error preventing splash screen auto-hide:', e);
      }
    };

    prepare();
  }, []);

  useEffect(() => {
    const hideSplash = async () => {
      if (loaded) {
        // Initialize auth state
        initialize();
        // Hide splash screen after a delay to ensure it's visible
        setTimeout(async () => {
          try {
            await SplashScreen.hideAsync();
            // Native splash screen hidden
          } catch (e) {
            console.warn('Error hiding native splash screen:', e);
          }
          // Hide custom splash screen
          setShowCustomSplash(false);
          // Custom splash screen hidden
        }, 2000); // Show splash for 2 seconds
      }
    };

    hideSplash();
  }, [loaded, initialize]);

  if (!loaded) {
    // Keep splash screen visible while fonts are loading
    return null;
  }

  // Show custom splash screen if it should be visible
  if (showCustomSplash) {
    return <CustomSplashScreen />;
  }

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <Stack>
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="+not-found" />
        </Stack>
        <StatusBar style="auto" />
      </ThemeProvider>
    </QueryClientProvider>
  );
}