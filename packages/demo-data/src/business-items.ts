import { BUSINESS_SPACE_ID } from "@mythings/domain";

import type { Item } from "@mythings/domain";

const businessItem = (
  seed: Pick<Item, "id" | "name" | "category" | "currentValueMinor"> &
    Partial<Omit<Item, "id" | "name" | "category" | "currentValueMinor" | "spaceId">>,
): Item => ({
  spaceId: BUSINESS_SPACE_ID,
  status: "owned",
  condition: "good",
  currency: "EUR",
  isDormant: false,
  tags: ["equipo de empresa"],
  location: "Norte Studio",
  createdAt: "2026-02-10T10:00:00.000Z",
  updatedAt: "2026-07-10T18:00:00.000Z",
  ...seed,
});

export const demoBusinessItems: readonly Item[] = [
  businessItem({
    id: "business-item-canon-c70",
    name: "Canon EOS C70",
    brand: "Canon",
    model: "EOS C70",
    category: "Fotografía",
    condition: "excellent",
    currentValueMinor: 389_000,
    tags: ["equipo de empresa", "cámara A"],
  }),
  businessItem({
    id: "business-item-sony-fx3",
    name: "Sony FX3",
    brand: "Sony",
    model: "ILME-FX3",
    category: "Fotografía",
    currentValueMinor: 340_000,
    tags: ["equipo de empresa", "cámara B"],
  }),
  businessItem({
    id: "business-item-mac-studio",
    name: "Mac Studio",
    brand: "Apple",
    model: "Mac Studio M2 Max",
    category: "Tecnología",
    condition: "excellent",
    currentValueMinor: 230_000,
    location: "Edición 1",
  }),
  businessItem({
    id: "business-item-monitor",
    name: "Monitor de referencia BenQ",
    brand: "BenQ",
    category: "Tecnología",
    currentValueMinor: 92_000,
    location: "Edición 1",
  }),
  businessItem({
    id: "business-item-light-a",
    name: "Panel LED Aputure 300d",
    brand: "Aputure",
    model: "LS 300d II",
    category: "Fotografía",
    status: "maintenance",
    currentValueMinor: 68_000,
    location: "Taller",
    tags: ["equipo de empresa", "mantenimiento"],
  }),
  businessItem({
    id: "business-item-light-b",
    name: "Panel LED Aputure 120d",
    brand: "Aputure",
    model: "LS 120d II",
    category: "Fotografía",
    currentValueMinor: 42_000,
    location: "Almacén A",
  }),
  businessItem({
    id: "business-item-workbench",
    name: "Banco de trabajo móvil",
    category: "Hogar",
    currentValueMinor: 24_000,
    location: "Taller",
  }),
  businessItem({
    id: "business-item-audio-kit",
    name: "Kit de sonido Rode",
    brand: "Rode",
    model: "Wireless PRO",
    category: "Tecnología",
    currentValueMinor: 39_000,
    location: "Almacén A",
  }),
];
