"use client";

import { Building2, LoaderCircle, UsersRound } from "lucide-react";
import { useActionState } from "react";

import {
  createBusinessSpace,
  type CreateBusinessSpaceState,
} from "../../../app/actions/spaces";

const initialCreateBusinessSpaceState: CreateBusinessSpaceState = {};

export function CreateBusinessSpaceForm() {
  const [state, formAction, pending] = useActionState(
    createBusinessSpace,
    initialCreateBusinessSpaceState,
  );

  return (
    <form action={formAction} className="mt-8 grid gap-6" noValidate>
      <div>
        <label className="text-sm font-bold text-ink" htmlFor="space-name">
          Nombre del espacio
        </label>
        <p className="mt-1 text-xs leading-5 text-muted">
          Utiliza el nombre por el que tu equipo reconoce a la empresa.
        </p>
        <input
          aria-describedby={state.fieldErrors?.name ? "space-name-error" : undefined}
          aria-invalid={state.fieldErrors?.name ? true : undefined}
          autoComplete="organization"
          className="mt-2 min-h-12 w-full rounded-control border border-line bg-white px-4 text-base text-ink outline-none transition placeholder:text-muted/70 focus:border-brand focus:ring-2 focus:ring-brand/15"
          id="space-name"
          maxLength={100}
          name="name"
          placeholder="Ej. Norte Studio"
          required
          type="text"
        />
        {state.fieldErrors?.name?.[0] ? (
          <p className="mt-2 text-sm font-semibold text-danger" id="space-name-error">
            {state.fieldErrors.name[0]}
          </p>
        ) : null}
      </div>

      <fieldset>
        <legend className="text-sm font-bold text-ink">Tipo de espacio</legend>
        <p className="mt-1 text-xs leading-5 text-muted">
          Esto adapta el contexto del panel; podrás invitar miembros más adelante.
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className="relative flex cursor-pointer gap-3 rounded-collection border border-line bg-white p-4 transition has-[:checked]:border-brand has-[:checked]:bg-brand-soft/60 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand/25">
            <input
              className="peer sr-only"
              defaultChecked
              name="kind"
              type="radio"
              value="business"
            />
            <span className="grid size-10 shrink-0 place-items-center rounded-control bg-brand-soft text-brand">
              <Building2 aria-hidden className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-bold text-ink">Empresa</span>
              <span className="mt-1 block text-xs leading-5 text-muted">
                Para inventario y operaciones de una organización.
              </span>
            </span>
          </label>

          <label className="relative flex cursor-pointer gap-3 rounded-collection border border-line bg-white p-4 transition has-[:checked]:border-brand has-[:checked]:bg-brand-soft/60 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-brand/25">
            <input className="peer sr-only" name="kind" type="radio" value="team" />
            <span className="grid size-10 shrink-0 place-items-center rounded-control bg-brand-soft text-brand">
              <UsersRound aria-hidden className="size-5" />
            </span>
            <span>
              <span className="block text-sm font-bold text-ink">Equipo</span>
              <span className="mt-1 block text-xs leading-5 text-muted">
                Para un grupo de trabajo dentro de una organización.
              </span>
            </span>
          </label>
        </div>
        {state.fieldErrors?.kind?.[0] ? (
          <p className="mt-2 text-sm font-semibold text-danger">
            {state.fieldErrors.kind[0]}
          </p>
        ) : null}
      </fieldset>

      {state.message ? (
        <p
          aria-live="polite"
          className="rounded-control border border-danger/20 bg-danger/5 px-4 py-3 text-sm font-semibold text-danger"
          role="alert"
        >
          {state.message}
        </p>
      ) : null}

      <button
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-control bg-brand px-5 text-sm font-bold text-white transition hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-wait disabled:opacity-70"
        disabled={pending}
        type="submit"
      >
        {pending ? <LoaderCircle aria-hidden className="size-4 animate-spin" /> : null}
        {pending ? "Creando espacio…" : "Crear espacio empresarial"}
      </button>
    </form>
  );
}
