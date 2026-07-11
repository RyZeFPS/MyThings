import "react-native-url-polyfill/auto";

import { resolveSupabasePublicConfig, type Database } from "@mythings/api-client";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { AppState, Platform } from "react-native";

const config = resolveSupabasePublicConfig(
  process.env.EXPO_PUBLIC_SUPABASE_URL,
  process.env.EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
);

export const isMobileSupabaseConfigured = config !== null;

export const mobileSupabase =
  config === null
    ? null
    : createClient<Database>(config.url, config.publishableKey, {
        auth: {
          autoRefreshToken: true,
          detectSessionInUrl: false,
          persistSession: true,
          storage: Platform.OS === "web" ? undefined : AsyncStorage,
        },
      });

if (mobileSupabase !== null && Platform.OS !== "web") {
  AppState.addEventListener("change", (state) => {
    if (state === "active") mobileSupabase.auth.startAutoRefresh();
    else mobileSupabase.auth.stopAutoRefresh();
  });
}
