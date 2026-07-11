import { BUSINESS_SPACE_ID, PERSONAL_SPACE_ID } from "@mythings/domain";

import type { Space } from "@mythings/domain";

export const demoSpaces: readonly Space[] = [
  {
    id: PERSONAL_SPACE_ID,
    name: "Espacio de Alex",
    type: "personal",
    role: "owner",
    ownerName: "Alex García",
    memberCount: 1,
    createdAt: "2025-11-03T09:00:00.000Z",
  },
  {
    id: BUSINESS_SPACE_ID,
    name: "Norte Studio",
    type: "business",
    role: "owner",
    ownerName: "Alex García",
    memberCount: 2,
    createdAt: "2026-02-10T09:00:00.000Z",
  },
];
