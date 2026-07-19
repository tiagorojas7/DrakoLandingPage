"use client";

import { cn } from "@/lib/cn";

/* ============================================================= */
/*  Primitivas de formulario (design.md §15.8 / §5)              */
/*  Single-column, label ARRIBA del input (nunca placeholder-as-  */
/*  label), focus ring azul legible, validación inline.          */
/* ============================================================= */

export const inputBase =
  "w-full rounded-[--radius-sm] bg-elevated px-4 py-3 text-base text-cloud " +
  "shadow-[var(--hi-top)] ring-1 ring-border outline-none " +
  "placeholder:text-muted-2 transition duration-200 " +
  "focus:ring-2 focus:ring-flag-focus focus:bg-elevated-2";

export function Label({
  children,
  htmlFor,
  className,
}: {
  children: React.ReactNode;
  htmlFor?: string;
  className?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className={cn(
        "mb-2 block text-[0.9rem] font-semibold text-cloud",
        className
      )}
    >
      {children}
    </label>
  );
}

export function FieldError({ children }: { children?: React.ReactNode }) {
  if (!children) return null;
  return (
    <p role="alert" className="mt-1.5 text-[0.85rem] font-medium text-drako-bright">
      {children}
    </p>
  );
}

/* Pill seleccionable (radio/choice). Rojo-tinte = selección (identidad),
   nunca verde (el verde es sólo conversión). */
export function Pill({
  active,
  children,
  className,
  ...props
}: {
  active?: boolean;
  children: React.ReactNode;
  className?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      data-active={active}
      aria-pressed={active}
      className={cn(
        "flex-1 select-none rounded-[--radius-pill] px-4 py-3 text-center font-medium",
        "ring-1 transition duration-200 ease-[var(--ease-out)] active:scale-[0.98]",
        active
          ? "bg-drako/[0.14] text-cloud ring-drako shadow-[var(--hi-top)]"
          : "bg-elevated text-muted ring-border hover:text-cloud hover:ring-border-strong",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function PillGroup({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div role="group" className={cn("flex gap-3", className)}>
      {children}
    </div>
  );
}
