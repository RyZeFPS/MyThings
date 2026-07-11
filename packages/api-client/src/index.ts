export type { Session, SupabaseClient, User } from "@supabase/supabase-js";
export type {
  CompositeTypes,
  Database,
  Enums,
  Json,
  Tables,
  TablesInsert,
  TablesUpdate,
} from "./database.types";

export const SPACE_KINDS = ["personal", "home", "business", "team"] as const;
export const SPACE_ROLES = ["owner", "admin", "manager", "member", "viewer"] as const;

export type SpaceKind = (typeof SPACE_KINDS)[number];
export type SpaceRole = (typeof SPACE_ROLES)[number];

export interface SupabasePublicConfig {
  readonly url: string;
  readonly publishableKey: string;
}

export interface SpaceSummary {
  readonly id: string;
  readonly kind: SpaceKind;
  readonly name: string;
}

export function resolveSupabasePublicConfig(
  url: string | undefined,
  publishableKey: string | undefined,
): SupabasePublicConfig | null {
  const normalizedUrl = url?.trim();
  const normalizedKey = publishableKey?.trim();

  if (!normalizedUrl || !normalizedKey) return null;

  try {
    const parsedUrl = new URL(normalizedUrl);
    if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") return null;
  } catch {
    return null;
  }

  return { publishableKey: normalizedKey, url: normalizedUrl };
}

/**
 * Generated after the local Hito 2 migration can be executed. UI packages import the generated
 * contract from this package instead of reaching into Supabase directly.
 */
export type DatabaseContractStatus = "not-generated" | "generated";

export const databaseContractStatus: DatabaseContractStatus = "generated";
