import { resolveSupabasePublicConfig } from "@mythings/api-client";

export function getSupabasePublicConfig() {
  return resolveSupabasePublicConfig(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY,
  );
}

export function isSupabaseConfigured() {
  return getSupabasePublicConfig() !== null;
}
