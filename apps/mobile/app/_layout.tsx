import { Manrope_400Regular } from "@expo-google-fonts/manrope/400Regular";
import { Manrope_500Medium } from "@expo-google-fonts/manrope/500Medium";
import { Manrope_600SemiBold } from "@expo-google-fonts/manrope/600SemiBold";
import { Manrope_700Bold } from "@expo-google-fonts/manrope/700Bold";
import { colors } from "@mythings/design-tokens";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import { initialWindowMetrics, SafeAreaProvider } from "react-native-safe-area-context";

import { DemoInventoryProvider } from "../src/state/demo-inventory";
import { AuthSessionProvider, useAuthSession } from "../src/state/auth-session";

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
  });

  if (!fontsLoaded && fontError === null) {
    return <View style={{ backgroundColor: colors.canvas, flex: 1 }} />;
  }

  return (
    <SafeAreaProvider initialMetrics={initialWindowMetrics}>
      <AuthSessionProvider>
        <DemoInventoryProvider>
          <RootNavigator />
        </DemoInventoryProvider>
      </AuthSessionProvider>
    </SafeAreaProvider>
  );
}

function RootNavigator() {
  const { configured, initializing, session } = useAuthSession();

  if (initializing) {
    return <View style={{ backgroundColor: colors.canvas, flex: 1 }} />;
  }

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          animation: "slide_from_right",
          contentStyle: { backgroundColor: colors.canvas },
          headerShown: false,
        }}
      >
        <Stack.Screen name="index" />
        <Stack.Protected guard={!configured || session !== null}>
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="item/[id]" />
          <Stack.Screen name="business" />
          <Stack.Screen name="spaces/new" />
        </Stack.Protected>
        <Stack.Protected guard={configured && session === null}>
          <Stack.Screen name="auth" />
          <Stack.Screen name="forgot-password" />
        </Stack.Protected>
        <Stack.Screen name="update-password" />
      </Stack>
    </>
  );
}
