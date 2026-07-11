import { ITEM_CATEGORIES } from "@mythings/domain";
import { z } from "zod";

import type { Item } from "@mythings/domain";

const ITEM_CONDITIONS = ["new", "excellent", "good", "fair", "needs_repair"] as const;

const optionalText = (maximumLength: number) =>
  z.string().trim().min(1).max(maximumLength).optional();

const isoDateTime = z.string().datetime({ offset: true });
const minorAmount = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER);

export const createItemSchema = z
  .object({
    name: z.string().trim().min(2).max(120),
    brand: optionalText(80),
    model: optionalText(80),
    category: z.enum(ITEM_CATEGORIES),
    condition: z.enum(ITEM_CONDITIONS).default("good"),
    currentValueMinor: minorAmount.default(0),
    purchasePriceMinor: minorAmount.optional(),
    currency: z
      .string()
      .trim()
      .length(3)
      .transform((value) => value.toUpperCase())
      .default("EUR"),
    purchasedAt: isoDateTime.optional(),
    lastUsedAt: isoDateTime.optional(),
    isDormant: z.boolean().default(false),
    location: optionalText(120),
    notes: optionalText(2_000),
    tags: z.array(z.string().trim().min(1).max(32)).max(12).default([]),
  })
  .strict();

export type CreateItemInput = z.input<typeof createItemSchema>;

export interface InputToItemOptions {
  readonly id: string;
  readonly spaceId: string;
  readonly now?: Date;
}

export const inputToItem = (
  input: CreateItemInput,
  options: InputToItemOptions,
): Item => {
  const id = options.id.trim();
  const spaceId = options.spaceId.trim();

  if (id.length === 0 || spaceId.length === 0) {
    throw new TypeError("id and spaceId are required.");
  }

  const parsed = createItemSchema.parse(input);
  const now = options.now ?? new Date();

  if (!Number.isFinite(now.getTime())) {
    throw new TypeError("now must be a valid Date.");
  }

  const timestamp = now.toISOString();

  return {
    id,
    spaceId,
    name: parsed.name,
    ...(parsed.brand === undefined ? {} : { brand: parsed.brand }),
    ...(parsed.model === undefined ? {} : { model: parsed.model }),
    category: parsed.category,
    status: "owned",
    condition: parsed.condition,
    currentValueMinor: parsed.currentValueMinor,
    ...(parsed.purchasePriceMinor === undefined
      ? {}
      : { purchasePriceMinor: parsed.purchasePriceMinor }),
    currency: parsed.currency,
    ...(parsed.purchasedAt === undefined ? {} : { purchasedAt: parsed.purchasedAt }),
    ...(parsed.lastUsedAt === undefined ? {} : { lastUsedAt: parsed.lastUsedAt }),
    isDormant: parsed.isDormant,
    ...(parsed.location === undefined ? {} : { location: parsed.location }),
    ...(parsed.notes === undefined ? {} : { notes: parsed.notes }),
    tags: parsed.tags,
    createdAt: timestamp,
    updatedAt: timestamp,
  };
};
