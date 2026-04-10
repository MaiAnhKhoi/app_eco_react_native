import "@/global.css";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { Stack, usePathname, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import "react-native-reanimated";
import {
  initialWindowMetrics,
  SafeAreaProvider,
} from "react-native-safe-area-context";

import Header from "@/components/header/Header";
import HeaderAside from "@/components/header/HeaderAside";
import { AsideProvider, useAside } from "@/context/asideContext";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { AppProviders } from "@/providers/AppProviders";
import { useAuthStore } from "@/store/authStore";
import { navLockRun } from "@/utils/navLock";
import { useChatUnreadCount } from "@/hooks/useChatUnreadCount";

export const unstable_settings = {
  anchor: "(tabs)",
};

function RootLayoutInner() {
  const colorScheme = useColorScheme();
  const { openAside } = useAside();
  const router = useRouter();
  const user = useAuthStore((s) => s.user);
  const { unreadCount } = useChatUnreadCount();
  const pathname = usePathname();
  const isFullscreenScreen =
    pathname?.startsWith("/auth") ||
    pathname?.startsWith("/profile") ||
    pathname?.startsWith("/addresses") ||
    pathname?.startsWith("/blog") ||
    pathname?.startsWith("/about") ||
    pathname?.startsWith("/contact") ||
    pathname?.startsWith("/chat") ||
    pathname?.startsWith("/search");

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <View className="flex-1">
        {!isFullscreenScreen ? (
          <Header
            title="UTE SHOP"
            onPressLeft={() => {
            navLockRun(() => {
              if (!user) {
                router.push({
                  pathname: "/auth/login",
                  params: { next: "/(tabs)" },
                } as any);
                return;
              }
              openAside();
            });
            }}
            onPressSearch={() => {
              navLockRun(() => router.push("/search" as any));
            }}
            onPressMessage={
              user
                ? () => {
                    navLockRun(() => router.push("/chat" as any));
                  }
                : undefined
            }
            messageBadgeCount={user ? unreadCount : 0}
            onPressNotifications={() => {
            navLockRun(() => router.push("/notifications"));
            }}
          />
        ) : null}
        <View className="flex-1">
          <Stack
            screenOptions={{
              headerShown: false,
            }}
          >
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="profile" />
            <Stack.Screen name="addresses" />
            <Stack.Screen name="my-reviews" />
            <Stack.Screen name="notifications" />
            <Stack.Screen name="blog" />
            <Stack.Screen name="about" />
            <Stack.Screen name="contact" />
            <Stack.Screen name="chat" />
            <Stack.Screen name="search" />
          </Stack>
        </View>
        {/* Luôn mount aside để có thể mở lại từ các màn fullscreen (profile/addresses) */}
        <HeaderAside />
      </View>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <AppProviders>
        <AsideProvider>
          <RootLayoutInner />
        </AsideProvider>
      </AppProviders>
    </SafeAreaProvider>
  );
}
