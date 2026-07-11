"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createBusinessSpaceSchema } from "@mythings/schemas";

import { createSupabaseServerClient } from "@/lib/supabase/server";

export interface CreateBusinessSpaceState {
  readonly fieldErrors?: {
    readonly kind?: readonly string[];
    readonly name?: readonly string[];
  };
  readonly message?: string;
}

export async function createBusinessSpace(
  _previousState: CreateBusinessSpaceState,
  formData: FormData,
): Promise<CreateBusinessSpaceState> {
  const parsed = createBusinessSpaceSchema.safeParse({
    kind: formData.get("kind"),
    name: formData.get("name"),
  });

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return {
      fieldErrors: {
        ...(fieldErrors.kind ? { kind: fieldErrors.kind } : {}),
        ...(fieldErrors.name ? { name: fieldErrors.name } : {}),
      },
      message: "Revisa los datos del espacio.",
    };
  }

  const supabase = await createSupabaseServerClient();
  if (supabase === null) {
    return { message: "Supabase no está configurado." };
  }

  const { data: claimsData, error: claimsError } = await supabase.auth.getClaims();
  if (claimsError !== null || typeof claimsData?.claims.sub !== "string") {
    redirect("/login");
  }

  const { data: spaceId, error } = await supabase.rpc("create_space", {
    space_kind: parsed.data.kind,
    space_name: parsed.data.name,
  });

  if (error !== null || typeof spaceId !== "string") {
    return {
      message: "No se pudo crear el espacio. Inténtalo de nuevo en unos segundos.",
    };
  }

  revalidatePath("/app", "layout");
  revalidatePath("/business", "layout");
  redirect("/business?created=1");
}
