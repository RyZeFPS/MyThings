import type { Metadata } from "next";

import { HomeClient } from "@/features/home/home-client";

export const metadata: Metadata = { title: "Inicio" };

export default function HomePage() {
  return <HomeClient />;
}
