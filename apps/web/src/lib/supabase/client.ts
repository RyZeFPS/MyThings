"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@mythings/api-client";

import { getSupabasePublicConfig } from "./config";

let browserClient: ReturnType<typeof createBrowserClient<Database>> | null = null;

export function getSupabaseBrowserClient() {
  const config = getSupabasePublicConfig();
  if (config === null) return null;

  browserClient ??= createBrowserClient<Database>(config.url, config.publishableKey);
  return browserClient;
}
