import { cva, type VariantProps } from "class-variance-authority";
import { clsx, type ClassValue } from "clsx";
import {
  forwardRef,
  type ButtonHTMLAttributes,
  type HTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
} from "react";
import { twMerge } from "tailwind-merge";

import type { ItemCategory, ItemStatus } from "@mythings/domain";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

const buttonStyles = cva(
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-control px-4 text-sm font-semibold outline-none transition-[background-color,border-color,color,box-shadow,transform] duration-[var(--motion-brief)] ease-[var(--motion-easing-standard)] active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 disabled:transform-none",
  {
    variants: {
      variant: {
        primary:
          "bg-brand text-white shadow-sm hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-[0_7px_18px_rgb(21_94_239_/_22%)]",
        secondary:
          "border border-line bg-white text-ink hover:-translate-y-0.5 hover:border-brand/40 hover:bg-brand-soft hover:shadow-sm",
        quiet: "text-ink hover:bg-black/[0.04]",
        danger:
          "bg-danger text-white shadow-sm hover:-translate-y-0.5 hover:bg-red-700 hover:shadow-md",
      },
      size: {
        default: "min-h-11",
        small: "min-h-9 px-3 text-xs",
        large: "min-h-12 px-5 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonStyles> {
  readonly loading?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { children, className, disabled, loading = false, size, variant, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      className={cn(buttonStyles({ size, variant }), className)}
      disabled={disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {loading ? (
        <span aria-hidden className="size-4 animate-pulse rounded-full bg-current/40" />
      ) : null}
      {children}
    </button>
  );
});

export function Card({ className, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={cn(
        "rounded-card border border-line bg-white shadow-[var(--shadow-surface)]",
        className,
      )}
      {...props}
    />
  );
}

export interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  readonly label: string;
  readonly error?: string | undefined;
  readonly hint?: string | undefined;
}

export const TextField = forwardRef<HTMLInputElement, FieldProps>(function TextField(
  { className, error, hint, id, label, ...props },
  ref,
) {
  const controlId = id ?? props.name;
  const describedBy = error
    ? `${controlId}-error`
    : hint
      ? `${controlId}-hint`
      : undefined;

  return (
    <label className="grid gap-2 text-sm font-semibold text-ink" htmlFor={controlId}>
      {label}
      <input
        ref={ref}
        id={controlId}
        aria-describedby={describedBy}
        aria-invalid={Boolean(error)}
        className={cn(
          "min-h-12 rounded-control border border-line bg-white px-3.5 text-base font-normal text-ink outline-none transition-[border-color,box-shadow] duration-[var(--motion-brief)] placeholder:text-muted/70 hover:border-black/20 focus:border-brand focus:ring-2 focus:ring-brand/15",
          error && "border-danger focus:border-danger focus:ring-danger/15",
          className,
        )}
        {...props}
      />
      {error ? (
        <span id={`${controlId}-error`} className="text-xs font-medium text-danger">
          {error}
        </span>
      ) : hint ? (
        <span id={`${controlId}-hint`} className="text-xs font-medium text-muted">
          {hint}
        </span>
      ) : null}
    </label>
  );
});

export interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  readonly label: string;
  readonly error?: string | undefined;
  readonly children: ReactNode;
}

export const SelectField = forwardRef<HTMLSelectElement, SelectFieldProps>(
  function SelectField({ children, className, error, id, label, ...props }, ref) {
    const controlId = id ?? props.name;
    return (
      <label className="grid gap-2 text-sm font-semibold text-ink" htmlFor={controlId}>
        {label}
        <select
          ref={ref}
          id={controlId}
          aria-invalid={Boolean(error)}
          className={cn(
            "min-h-12 rounded-control border border-line bg-white px-3.5 text-base font-normal text-ink outline-none transition-[border-color,box-shadow] duration-[var(--motion-brief)] hover:border-black/20 focus:border-brand focus:ring-2 focus:ring-brand/15",
            error && "border-danger",
            className,
          )}
          {...props}
        >
          {children}
        </select>
        {error ? <span className="text-xs font-medium text-danger">{error}</span> : null}
      </label>
    );
  },
);

const categoryStyle: Record<ItemCategory, string> = {
  Tecnología: "from-[#DCE8FF] to-[#F5F8FF] text-[#174EA6]",
  Hogar: "from-[#F7E7D2] to-[#FFF9F0] text-[#8A4B08]",
  Fotografía: "from-[#E6E0FA] to-[#F8F6FF] text-[#5B3FA3]",
};

export function ObjectCover({
  category,
  name,
  compact = false,
  className,
}: {
  readonly category: ItemCategory;
  readonly name: string;
  readonly compact?: boolean;
  readonly className?: string;
}) {
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toLocaleUpperCase("es-ES");

  return (
    <div
      role="img"
      aria-label={`Cubierta ilustrada de ${name}`}
      className={cn(
        "relative isolate grid shrink-0 place-items-center overflow-hidden bg-gradient-to-br font-bold",
        compact
          ? "size-14 rounded-thumbnail text-sm"
          : "aspect-[4/3] w-full rounded-collection text-3xl",
        categoryStyle[category],
        className,
      )}
    >
      <span className="absolute -right-4 -top-5 size-20 rounded-full border border-current/15 transition-transform duration-300 ease-[var(--motion-easing-standard)] group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:scale-110" />
      <span className="absolute -bottom-7 -left-5 size-24 rounded-full border border-current/10 transition-transform duration-300 ease-[var(--motion-easing-standard)] group-hover:-translate-x-1 group-hover:translate-y-1 group-hover:scale-110" />
      <span className="relative tracking-[-0.04em] transition-transform duration-300 group-hover:scale-105">
        {initials}
      </span>
    </div>
  );
}

const statusLabels: Record<ItemStatus, string> = {
  owned: "En tu bóveda",
  loaned: "Prestado",
  maintenance: "Mantenimiento",
  archived: "Archivado",
  transferred: "Transferido",
};

export function StatusBadge({ status }: { readonly status: ItemStatus }) {
  const tone =
    status === "loaned"
      ? "bg-warning/10 text-warning"
      : status === "transferred"
        ? "bg-brand-soft text-brand"
        : status === "maintenance"
          ? "bg-black/[0.05] text-muted"
          : "bg-success/10 text-success";
  return (
    <span
      className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-semibold", tone)}
    >
      {statusLabels[status]}
    </span>
  );
}

export function PrivacyIndicator() {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand">
      <span aria-hidden className="size-1.5 rounded-full bg-brand" />
      Privado
    </span>
  );
}

export function DemoBadge() {
  return (
    <span className="inline-flex rounded-full border border-line bg-white/75 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
      Datos de demostración
    </span>
  );
}

export function ValueDisplay({
  value,
  label = "Valor actual",
  note,
  className,
}: {
  readonly value: string;
  readonly label?: string;
  readonly note?: string;
  readonly className?: string;
}) {
  return (
    <div className={className}>
      <p className="text-sm font-medium text-muted">{label}</p>
      <p className="mt-1 text-3xl font-bold tabular-nums tracking-[-0.04em] text-ink">
        {value}
      </p>
      {note ? <p className="mt-1 text-xs font-medium text-muted">{note}</p> : null}
    </div>
  );
}

export function EmptyState({
  title,
  description,
  action,
}: {
  readonly title: string;
  readonly description: string;
  readonly action?: ReactNode;
}) {
  return (
    <div className="grid min-h-64 place-items-center rounded-card border border-dashed border-line bg-white/50 p-8 text-center">
      <div className="max-w-md">
        <p className="text-lg font-bold text-ink">{title}</p>
        <p className="mt-2 text-sm leading-6 text-muted">{description}</p>
        {action ? <div className="mt-5">{action}</div> : null}
      </div>
    </div>
  );
}

export function ErrorState({ retry }: { readonly retry?: () => void }) {
  return (
    <div role="alert" className="rounded-card border border-danger/20 bg-danger/5 p-6">
      <p className="font-bold text-ink">No hemos podido cargar esta vista</p>
      <p className="mt-1 text-sm text-muted">Tus datos locales siguen intactos.</p>
      {retry ? (
        <Button className="mt-4" variant="secondary" onClick={retry}>
          Reintentar
        </Button>
      ) : null}
    </div>
  );
}

export function Skeleton({ className }: { readonly className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("animate-pulse rounded-control bg-black/[0.07]", className)}
    />
  );
}
