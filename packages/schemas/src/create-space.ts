import { z } from "zod";

export const BUSINESS_SPACE_KINDS = ["business", "team"] as const;

export const createBusinessSpaceSchema = z.object({
  kind: z.enum(BUSINESS_SPACE_KINDS, {
    error: "Selecciona un tipo de espacio válido.",
  }),
  name: z
    .string()
    .trim()
    .min(1, "Escribe el nombre de la empresa.")
    .max(100, "El nombre no puede superar los 100 caracteres."),
});

export type BusinessSpaceKind = (typeof BUSINESS_SPACE_KINDS)[number];
export type CreateBusinessSpaceInput = z.infer<typeof createBusinessSpaceSchema>;
