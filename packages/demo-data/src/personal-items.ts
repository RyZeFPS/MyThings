import { PERSONAL_SPACE_ID } from "@mythings/domain";

import type { Item, ItemCategory } from "@mythings/domain";

const CREATED_AT = "2026-03-01T10:00:00.000Z";
const UPDATED_AT = "2026-07-10T16:30:00.000Z";

type PersonalItemSeed = Pick<Item, "id" | "name" | "category" | "currentValueMinor"> &
  Partial<Omit<Item, "id" | "name" | "category" | "currentValueMinor" | "spaceId">>;

const personalItem = (seed: PersonalItemSeed): Item => ({
  spaceId: PERSONAL_SPACE_ID,
  status: "owned",
  condition: "good",
  currency: "EUR",
  isDormant: false,
  tags: [],
  createdAt: CREATED_AT,
  updatedAt: UPDATED_AT,
  ...seed,
});

const featuredItems: readonly Item[] = [
  personalItem({
    id: "item-macbook-pro",
    name: 'MacBook Pro 14"',
    brand: "Apple",
    model: "MacBook Pro M3 Pro",
    category: "Tecnología",
    condition: "excellent",
    currentValueMinor: 220_000,
    purchasePriceMinor: 254_900,
    purchasedAt: "2025-11-03T10:00:00.000Z",
    lastUsedAt: "2026-07-10T18:00:00.000Z",
    warranty: {
      provider: "Apple",
      startsAt: "2025-11-03T00:00:00.000Z",
      expiresAt: "2027-11-03T23:59:59.999Z",
      reference: "Factura guardada",
    },
    location: "Despacho",
    tags: ["trabajo", "portátil"],
  }),
  personalItem({
    id: "item-canon-eos-r6",
    name: "Canon EOS R6",
    brand: "Canon",
    model: "EOS R6",
    category: "Fotografía",
    status: "loaned",
    condition: "excellent",
    currentValueMinor: 190_000,
    purchasePriceMinor: 279_900,
    purchasedAt: "2024-09-18T10:00:00.000Z",
    lastUsedAt: "2026-07-04T13:20:00.000Z",
    loan: {
      borrowerName: "Marta",
      status: "active",
      startsAt: "2026-07-05T10:00:00.000Z",
      dueAt: "2026-07-20T18:00:00.000Z",
    },
    location: "Prestada a Marta",
    tags: ["cámara", "full frame"],
  }),
  personalItem({
    id: "item-sony-lens",
    name: "Objetivo Sony FE 24–70 mm",
    brand: "Sony",
    model: "FE 24–70 mm F2.8 GM",
    category: "Fotografía",
    status: "loaned",
    condition: "good",
    currentValueMinor: 90_000,
    purchasePriceMinor: 159_900,
    lastUsedAt: "2026-06-20T16:00:00.000Z",
    loan: {
      borrowerName: "Diego",
      status: "active",
      startsAt: "2026-07-01T09:00:00.000Z",
      dueAt: "2026-07-15T18:00:00.000Z",
    },
    tags: ["objetivo", "equipo creativo"],
  }),
  personalItem({
    id: "item-dyson-vacuum",
    name: "Aspiradora Dyson V12",
    brand: "Dyson",
    model: "V12 Detect Slim",
    category: "Hogar",
    status: "loaned",
    condition: "good",
    currentValueMinor: 35_000,
    lastUsedAt: "2026-06-29T12:00:00.000Z",
    loan: {
      borrowerName: "Laura",
      status: "active",
      startsAt: "2026-07-08T17:00:00.000Z",
      dueAt: "2026-07-14T17:00:00.000Z",
    },
    tags: ["limpieza"],
  }),
  personalItem({
    id: "item-dining-table",
    name: "Mesa de comedor de roble",
    category: "Hogar",
    condition: "good",
    currentValueMinor: 30_000,
    lastUsedAt: "2025-09-01T10:00:00.000Z",
    isDormant: true,
    location: "Trastero",
    tags: ["mueble"],
  }),
  personalItem({
    id: "item-switch-oled",
    name: "Nintendo Switch OLED",
    brand: "Nintendo",
    model: "Switch OLED",
    category: "Tecnología",
    condition: "excellent",
    currentValueMinor: 24_000,
    lastUsedAt: "2025-08-18T20:00:00.000Z",
    isDormant: true,
    location: "Salón",
    tags: ["consola"],
  }),
  personalItem({
    id: "item-robot-vacuum",
    name: "Robot aspirador Roborock",
    brand: "Roborock",
    model: "S7",
    category: "Hogar",
    condition: "fair",
    currentValueMinor: 30_000,
    lastUsedAt: "2025-10-03T08:00:00.000Z",
    isDormant: true,
    location: "Armario",
    tags: ["limpieza"],
  }),
  personalItem({
    id: "item-lg-oled",
    name: 'Televisor LG OLED 55"',
    brand: "LG",
    model: "OLED C4",
    category: "Tecnología",
    condition: "excellent",
    currentValueMinor: 80_000,
    purchasePriceMinor: 119_900,
    purchasedAt: "2026-01-12T10:00:00.000Z",
    lastUsedAt: "2026-07-10T21:00:00.000Z",
    warranty: {
      provider: "LG",
      startsAt: "2026-01-12T00:00:00.000Z",
      expiresAt: "2028-01-12T23:59:59.999Z",
    },
    location: "Salón",
    tags: ["televisión"],
  }),
  personalItem({
    id: "item-iphone-15",
    name: "iPhone 15 Pro",
    brand: "Apple",
    model: "iPhone 15 Pro",
    category: "Tecnología",
    condition: "good",
    currentValueMinor: 65_000,
    purchasePriceMinor: 121_900,
    purchasedAt: "2025-10-20T10:00:00.000Z",
    lastUsedAt: "2026-07-11T07:00:00.000Z",
    warranty: {
      provider: "Apple",
      startsAt: "2025-10-20T00:00:00.000Z",
      expiresAt: "2027-10-20T23:59:59.999Z",
    },
    tags: ["móvil"],
  }),
  personalItem({
    id: "item-bosch-washer",
    name: "Lavadora Bosch Serie 6",
    brand: "Bosch",
    model: "Serie 6",
    category: "Hogar",
    condition: "excellent",
    currentValueMinor: 45_000,
    purchasePriceMinor: 67_900,
    purchasedAt: "2026-02-02T10:00:00.000Z",
    lastUsedAt: "2026-07-09T09:00:00.000Z",
    warranty: {
      provider: "Bosch",
      startsAt: "2026-02-02T00:00:00.000Z",
      expiresAt: "2028-02-02T23:59:59.999Z",
    },
    location: "Lavadero",
    tags: ["electrodoméstico"],
  }),
];

const everydayCatalog: readonly {
  readonly name: string;
  readonly category: ItemCategory;
  readonly tag: string;
}[] = [
  { name: "Auriculares inalámbricos", category: "Tecnología", tag: "audio" },
  { name: "Altavoz Bluetooth", category: "Tecnología", tag: "audio" },
  { name: "Monitor de 24 pulgadas", category: "Tecnología", tag: "pantalla" },
  { name: "Router Wi-Fi", category: "Tecnología", tag: "red" },
  { name: "Teclado mecánico", category: "Tecnología", tag: "accesorio" },
  { name: "Lámpara de mesa", category: "Hogar", tag: "iluminación" },
  { name: "Juego de herramientas", category: "Hogar", tag: "herramientas" },
  { name: "Silla auxiliar", category: "Hogar", tag: "mueble" },
  { name: "Vajilla", category: "Hogar", tag: "cocina" },
  { name: "Textiles de hogar", category: "Hogar", tag: "textil" },
  { name: "Trípode compacto", category: "Fotografía", tag: "soporte" },
  { name: "Mochila fotográfica", category: "Fotografía", tag: "transporte" },
  { name: "Tarjeta de memoria", category: "Fotografía", tag: "almacenamiento" },
];

const generatedItems: readonly Item[] = Array.from({ length: 76 }, (_, index) => {
  const catalogItem = everydayCatalog[index % everydayCatalog.length];

  if (catalogItem === undefined) {
    throw new RangeError("The everyday item catalog cannot be empty.");
  }

  const sequence = Math.floor(index / everydayCatalog.length) + 1;

  return personalItem({
    id: `item-personal-${String(index + 11).padStart(3, "0")}`,
    name: `${catalogItem.name} ${sequence}`,
    category: catalogItem.category,
    condition: index % 5 === 0 ? "excellent" : "good",
    currentValueMinor: index === 75 ? 11_500 : 5_700,
    lastUsedAt: `2026-06-${String((index % 28) + 1).padStart(2, "0")}T12:00:00.000Z`,
    location: index % 2 === 0 ? "Casa" : "Despacho",
    tags: [catalogItem.tag],
    createdAt: `2026-0${(index % 6) + 1}-01T10:00:00.000Z`,
  });
});

export const demoItems: readonly Item[] = [...featuredItems, ...generatedItems];
