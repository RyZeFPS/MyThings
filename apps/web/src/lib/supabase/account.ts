import type { SpaceKind, SpaceRole } from "@mythings/api-client";

import { createSupabaseServerClient } from "./server";

export interface AccountSpace {
  readonly id: string;
  readonly kind: SpaceKind;
  readonly name: string;
  readonly role: SpaceRole;
}

export interface AccountContext {
  readonly activeSpaceId: string | null;
  readonly displayName: string;
  readonly initials: string;
  readonly spaces: readonly AccountSpace[];
  readonly userId: string;
}

function getInitials(displayName: string) {
  const parts = displayName.trim().split(/\s+/).filter(Boolean);
  return parts
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export async function getCurrentAccountContext(): Promise<AccountContext | null> {
  const supabase = await createSupabaseServerClient();
  if (supabase === null) return null;

  const { data: claimsData } = await supabase.auth.getClaims();
  const claims = claimsData?.claims;
  if (typeof claims?.sub !== "string") return null;

  const [profileResult, membershipsResult] = await Promise.all([
    supabase
      .from("profiles")
      .select("display_name, active_space_id")
      .eq("id", claims.sub)
      .single(),
    supabase
      .from("space_members")
      .select("role, spaces!inner(id, name, kind)")
      .eq("user_id", claims.sub)
      .eq("status", "active"),
  ]);

  if (profileResult.error !== null) throw profileResult.error;
  if (membershipsResult.error !== null) throw membershipsResult.error;

  const spaces = membershipsResult.data.map(({ role, spaces: space }) => ({
    id: space.id,
    kind: space.kind as SpaceKind,
    name: space.name,
    role: role as SpaceRole,
  }));
  const displayName = profileResult.data.display_name;

  return {
    activeSpaceId: profileResult.data.active_space_id,
    displayName,
    initials: getInitials(displayName) || "MT",
    spaces,
    userId: claims.sub,
  };
}
