"use client";

import { createBrowserClient } from "@supabase/ssr";

import { getSupabasePublicConfig } from "./config";

let browserClient: ReturnType<typeof createBrowserClient> | null = null;

export function getSupabaseBrowserClient() {
  const config = getSupabasePublicConfig();
  if (config === null) return null;

  browserClient ??= createBrowserClient(config.url, config.publishableKey);
  return browserClient;
}
