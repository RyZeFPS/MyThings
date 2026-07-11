"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createSupabaseServerClient } from "@/lib/supabase/server";

const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function changeActiveSpace(spaceId: string) {
  if (!UUID_PATTERN.test(spaceId)) throw new Error("El espacio no es válido.");

  const supabase = await createSupabaseServerClient();
  if (supabase === null) throw new Error("Supabase no está configurado.");

  const { data: claimsData } = await supabase.auth.getClaims();
  const claims = claimsData?.claims;
  if (typeof claims?.sub !== "string") redirect("/login");

  const { error: updateError } = await supabase
    .from("profiles")
    .update({ active_space_id: spaceId })
    .eq("id", claims.sub);
  if (updateError !== null) throw updateError;

  const { data: space, error: spaceError } = await supabase
    .from("spaces")
    .select("kind")
    .eq("id", spaceId)
    .single();
  if (spaceError !== null) throw spaceError;

  revalidatePath("/app", "layout");
  revalidatePath("/business", "layout");
  return space.kind === "business" || space.kind === "team" ? "/business" : "/app";
}

export async function signOut() {
  const supabase = await createSupabaseServerClient();
  if (supabase !== null) await supabase.auth.signOut();
  redirect("/login");
}
