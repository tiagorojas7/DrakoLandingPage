"use client";

import { ArrowDown } from "@phosphor-icons/react/dist/ssr";
import { OpenQualifier } from "@/components/qualifier/OpenQualifier";
import { AnchorLink } from "@/components/ui/AnchorLink";

/* CTAs del hero: T2 dominante (abre calificador) + T3 secundario. */
export function HeroCtas() {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <OpenQualifier
        label="Encontrá tu auto"
        size="lg"
        withArrow
        className="w-full justify-center sm:w-auto"
      />
      <AnchorLink
        href="#S6-catalogo"
        className="group inline-flex w-full items-center justify-center gap-2 rounded-[--radius-pill] px-6 py-3 text-lg font-semibold text-cloud ring-1 ring-border-strong transition duration-200 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-white/[0.04] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:w-auto"
      >
        Ver stock
        <ArrowDown
          size={17}
          weight="bold"
          className="text-drako transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
        />
      </AnchorLink>
    </div>
  );
}
