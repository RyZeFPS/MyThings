"use client";

import { useRouter } from "next/navigation";

export function SpaceSwitcher({ mode }: { readonly mode: "personal" | "business" }) {
  const router = useRouter();

  return (
    <>
      <label className="sr-only" htmlFor={`space-switcher-${mode}`}>
        Cambiar de espacio
      </label>
      <select
        id={`space-switcher-${mode}`}
        aria-label="Cambiar de espacio"
        value={mode}
        onChange={(event) =>
          router.push(event.target.value === "business" ? "/business" : "/app")
        }
        className="ml-2 min-h-10 max-w-44 rounded-control border border-line bg-white px-3 text-sm font-semibold text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/15"
      >
        <option value="personal">Espacio de Alex</option>
        <option value="business">Norte Studio</option>
      </select>
    </>
  );
}
