"use client";

import { Button } from "@/components/ui/Button";
import { useQualifier } from "./QualifierProvider";
import type { LeadCalificado } from "@/lib/types";

/* Botón T2 (avance) que abre el calificador, opcionalmente pre-cargado. */
export function OpenQualifier({
  label,
  prefill,
  focus,
  variant = "t2-red",
  size = "lg",
  withArrow = true,
  className,
}: {
  label: string;
  prefill?: Partial<LeadCalificado>;
  focus?: "auto" | "usado";
  variant?: "t2" | "t2-red" | "t3" | "t3-outline";
  size?: "sm" | "md" | "lg";
  withArrow?: boolean;
  className?: string;
}) {
  const { open } = useQualifier();
  return (
    <Button
      variant={variant}
      size={size}
      withArrow={withArrow}
      className={className}
      onClick={() => open({ prefill, focus })}
    >
      {label}
    </Button>
  );
}
