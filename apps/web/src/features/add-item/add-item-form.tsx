"use client";

import Link from "next/link";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, LockKeyhole } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useForm, useWatch } from "react-hook-form";

import {
  ITEM_CATEGORIES,
  PERSONAL_SPACE_ID,
  type ItemCategory,
  type ItemCondition,
} from "@mythings/domain";
import { createItemSchema, inputToItem } from "@mythings/schemas";
import { Button, Card, DemoBadge, SelectField, TextField } from "@mythings/ui-web";

import { DRAFT_KEY, saveLocalItem } from "@/data/local-items";

interface AddFormValues {
  readonly name: string;
  readonly brand: string;
  readonly model: string;
  readonly category: ItemCategory;
  readonly condition: ItemCondition;
  readonly currentValueEuros: string;
}

interface StoredDraft {
  readonly step: number;
  readonly values: AddFormValues;
}

const defaultValues: AddFormValues = {
  name: "",
  brand: "",
  model: "",
  category: "Tecnología",
  condition: "good",
  currentValueEuros: "",
};

const conditionLabels: Record<ItemCondition, string> = {
  new: "Nuevo",
  excellent: "Excelente",
  good: "Bueno",
  fair: "Aceptable",
  needs_repair: "Necesita reparación",
};

function parseDraft(value: string | null): StoredDraft | undefined {
  if (!value) return undefined;
  try {
    const parsed: unknown = JSON.parse(value);
    if (typeof parsed !== "object" || parsed === null) return undefined;
    const candidate = parsed as Partial<StoredDraft>;
    if (
      typeof candidate.step !== "number" ||
      typeof candidate.values !== "object" ||
      candidate.values === null
    )
      return undefined;
    return candidate as StoredDraft;
  } catch {
    return undefined;
  }
}

function eurosToMinor(value: string): number | undefined {
  const normalized = value.trim().replace(",", ".");
  if (normalized.length === 0) return 0;
  if (!/^\d{1,7}(?:\.\d{1,2})?$/.test(normalized)) return undefined;
  const [whole = "0", fraction = ""] = normalized.split(".");
  const amount = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  return Number.isSafeInteger(amount) ? amount : undefined;
}

export function AddItemForm() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [hydrated, setHydrated] = useState(false);
  const [submitError, setSubmitError] = useState<string>();
  const {
    register,
    reset,
    control,
    getValues,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<AddFormValues>({ defaultValues });
  const watchedValues = useWatch({ control, defaultValue: defaultValues });
  const values = useMemo<AddFormValues>(
    () => ({
      name: watchedValues.name ?? defaultValues.name,
      brand: watchedValues.brand ?? defaultValues.brand,
      model: watchedValues.model ?? defaultValues.model,
      category: watchedValues.category ?? defaultValues.category,
      condition: watchedValues.condition ?? defaultValues.condition,
      currentValueEuros:
        watchedValues.currentValueEuros ?? defaultValues.currentValueEuros,
    }),
    [
      watchedValues.brand,
      watchedValues.category,
      watchedValues.condition,
      watchedValues.currentValueEuros,
      watchedValues.model,
      watchedValues.name,
    ],
  );

  useEffect(() => {
    const initialLoad = window.setTimeout(() => {
      const draft = parseDraft(window.localStorage.getItem(DRAFT_KEY));
      if (draft) {
        reset({ ...defaultValues, ...draft.values });
        setStep(Math.min(3, Math.max(1, Math.trunc(draft.step))));
      } else {
        window.localStorage.setItem(
          DRAFT_KEY,
          JSON.stringify({ step: 1, values: defaultValues }),
        );
      }
      setHydrated(true);
    }, 0);

    return () => window.clearTimeout(initialLoad);
  }, [reset]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(DRAFT_KEY, JSON.stringify({ step, values }));
  }, [hydrated, step, values]);

  async function continueFromIdentity() {
    const nameIsValid = await trigger("name");
    if (nameIsValid) setStep(2);
  }

  async function continueFromDetails() {
    const amount = eurosToMinor(getValues("currentValueEuros"));
    if (amount === undefined) {
      setSubmitError("Introduce un importe válido con un máximo de dos decimales.");
      return;
    }
    setSubmitError(undefined);
    setStep(3);
  }

  function onSubmit(formValues: AddFormValues) {
    const currentValueMinor = eurosToMinor(formValues.currentValueEuros);
    if (currentValueMinor === undefined) {
      setSubmitError("Revisa el valor actual antes de guardar.");
      setStep(2);
      return;
    }

    const parsed = createItemSchema.safeParse({
      name: formValues.name,
      ...(formValues.brand.trim() ? { brand: formValues.brand } : {}),
      ...(formValues.model.trim() ? { model: formValues.model } : {}),
      category: formValues.category,
      condition: formValues.condition,
      currentValueMinor,
      currency: "EUR",
      isDormant: false,
      tags: [],
    });

    if (!parsed.success) {
      setSubmitError(parsed.error.issues[0]?.message ?? "Revisa los datos del objeto.");
      return;
    }

    const item = inputToItem(parsed.data, {
      id: `local-${crypto.randomUUID()}`,
      spaceId: PERSONAL_SPACE_ID,
    });
    saveLocalItem(item);
    window.localStorage.removeItem(DRAFT_KEY);
    router.push(`/app/things/${item.id}` as Route);
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          href="/app/things"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink"
        >
          <ArrowLeft aria-hidden className="size-4" /> Volver a la bóveda
        </Link>
        <DemoBadge />
      </div>

      <div className="mt-8 max-w-2xl">
        <p className="text-sm font-semibold text-brand">Alta manual · paso {step} de 3</p>
        <h1 className="mt-2 text-4xl font-bold tracking-[-0.045em] sm:text-5xl">
          {step === 1
            ? "¿Qué quieres guardar?"
            : step === 2
              ? "Añade lo útil"
              : "Confirma tu objeto"}
        </h1>
        <p className="mt-3 text-base leading-7 text-muted">
          {step === 1
            ? "Empieza por lo esencial. Podrás completar documentación y garantía más adelante."
            : step === 2
              ? "El valor es opcional y siempre se presenta como una estimación, nunca como tasación."
              : "Nada se publica. Esta ficha se guardará únicamente en tu prototipo local."}
        </p>
      </div>

      <ol aria-label="Progreso" className="mt-8 grid grid-cols-3 gap-2">
        {["Identidad", "Detalles", "Revisión"].map((label, index) => {
          const number = index + 1;
          return (
            <li key={label} className="text-xs font-semibold text-muted">
              <span
                className={`mb-2 block h-1.5 rounded-full ${number <= step ? "bg-brand" : "bg-line"}`}
              />
              {label}
            </li>
          );
        })}
      </ol>

      <Card className="mt-6 p-5 sm:p-8">
        <form onSubmit={handleSubmit(onSubmit)}>
          {step === 1 ? (
            <div className="grid gap-5">
              <TextField
                label="Nombre del objeto"
                placeholder="Ej. Cámara de Alex"
                autoFocus
                error={errors.name?.message}
                {...register("name", {
                  required: "Escribe un nombre para reconocer el objeto.",
                  minLength: { value: 2, message: "Utiliza al menos dos caracteres." },
                })}
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField
                  label="Marca (opcional)"
                  placeholder="Canon"
                  {...register("brand")}
                />
                <TextField
                  label="Modelo (opcional)"
                  placeholder="EOS R6"
                  {...register("model")}
                />
              </div>
              <SelectField label="Categoría" {...register("category")}>
                {ITEM_CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </SelectField>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="grid gap-5">
              <SelectField label="Estado de conservación" {...register("condition")}>
                {(
                  Object.entries(conditionLabels) as readonly [ItemCondition, string][]
                ).map(([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                ))}
              </SelectField>
              <TextField
                label="Valor actual estimado en euros (opcional)"
                inputMode="decimal"
                placeholder="0,00"
                hint="Fuente: valor manual · confianza: declarada"
                {...register("currentValueEuros")}
              />
              <div className="rounded-collection bg-brand-soft p-4 text-sm leading-6 text-muted">
                <strong className="text-ink">
                  Fotos, tickets y escaneo llegarán después.
                </strong>{" "}
                En este hito el alta manual es el único flujo activo, para que nunca
                dependas de un proveedor externo.
              </div>
            </div>
          ) : null}

          {step === 3 ? (
            <div>
              <div className="flex items-center gap-3 border-b border-line pb-5">
                <div className="grid size-11 place-items-center rounded-full bg-brand-soft text-brand">
                  <LockKeyhole aria-hidden className="size-5" />
                </div>
                <div>
                  <p className="font-bold text-ink">Ficha privada</p>
                  <p className="text-sm text-muted">
                    Solo se guarda en este dispositivo.
                  </p>
                </div>
              </div>
              <dl className="mt-5 grid gap-4 sm:grid-cols-2">
                {[
                  ["Nombre", values.name],
                  [
                    "Marca y modelo",
                    [values.brand, values.model].filter(Boolean).join(" · ") ||
                      "Sin especificar",
                  ],
                  ["Categoría", values.category],
                  ["Condición", conditionLabels[values.condition]],
                  [
                    "Valor manual",
                    values.currentValueEuros
                      ? `${values.currentValueEuros} €`
                      : "Sin indicar",
                  ],
                  ["Visibilidad", "Privado"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-collection bg-canvas p-4">
                    <dt className="text-xs font-semibold uppercase tracking-[0.06em] text-muted">
                      {label}
                    </dt>
                    <dd className="mt-1 font-bold text-ink">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ) : null}

          {submitError ? (
            <p
              role="alert"
              className="mt-5 rounded-control bg-danger/5 p-3 text-sm font-semibold text-danger"
            >
              {submitError}
            </p>
          ) : null}

          <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-line pt-5">
            {step > 1 ? (
              <Button
                type="button"
                variant="quiet"
                onClick={() => setStep((current) => current - 1)}
              >
                <ArrowLeft aria-hidden className="size-4" /> Atrás
              </Button>
            ) : (
              <span />
            )}
            {step === 1 ? (
              <Button type="button" onClick={continueFromIdentity}>
                Continuar <ArrowRight aria-hidden className="size-4" />
              </Button>
            ) : step === 2 ? (
              <Button type="button" onClick={continueFromDetails}>
                Revisar <ArrowRight aria-hidden className="size-4" />
              </Button>
            ) : (
              <Button type="submit" loading={isSubmitting}>
                <Check aria-hidden className="size-4" /> Guardar en mi bóveda
              </Button>
            )}
          </div>
        </form>
      </Card>
    </main>
  );
}
