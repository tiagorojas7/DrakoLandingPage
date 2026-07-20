"use client";

import { ArrowUpRight, WhatsappLogo } from "@phosphor-icons/react/dist/ssr";
import { analytics } from "@/lib/analytics";
import { buildWhatsappUrl } from "@/lib/whatsapp";
import { t1Base, t1BaseRed, t1Size } from "@/components/ui/ctaClasses";
import { cn } from "@/lib/cn";
import type { LeadCalificado, WhatsAppOrigen } from "@/lib/types";

/* ============================================================= */
/*  C-whatsapp-cta — CTA T1 de conversión (rediseño premium)      */
/*  Pill verde con gradiente + highlight + ícono WhatsApp real    */
/*  (no emoji) en círculo. Genera el deep-link calificado y       */
/*  dispara EV-whatsapp-open con origen + señales.                */
/*  `tone="red"`: misma acción/analytics, piel roja de marca —    */
/*  para no repetir el mismo verde en cada sección de la página.  */
/* ============================================================= */

type Variant = "full" | "compact" | "block" | "float";
type Tone = "green" | "red";

const ICON = { full: 18, compact: 16, block: 20, float: 28 } as const;
const CHIP = { full: "h-8 w-8", compact: "h-7 w-7", block: "h-9 w-9", float: "" } as const;

export function CtaWhatsApp({
  origen,
  perfil,
  label,
  variant = "full",
  tone = "green",
  withArrow = false,
  className,
  onActivate,
}: {
  origen: WhatsAppOrigen;
  perfil?: Partial<LeadCalificado>;
  label?: string;
  variant?: Variant;
  tone?: Tone;
  withArrow?: boolean;
  className?: string;
  onActivate?: () => void;
}) {
  const href = buildWhatsappUrl({ ...perfil, origen });
  const handleClick = () => {
    analytics.whatsappOpen(origen, perfil);
    onActivate?.();
  };

  if (variant === "float") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label ?? "Escribinos por WhatsApp"}
        onClick={handleClick}
        className={cn(
          "grid h-14 w-14 place-items-center rounded-full bg-gradient-to-b from-[#33e072] to-wpp text-wpp-ink",
          "shadow-[inset_0_1px_0_rgba(255,255,255,0.3),var(--glow-wpp)] transition-transform duration-200 ease-[var(--ease-out)]",
          "hover:scale-[1.06] active:scale-95 motion-reduce:transition-none",
          className
        )}
      >
        <WhatsappLogo size={ICON.float} weight="fill" />
      </a>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={cn(tone === "red" ? t1BaseRed : t1Base, t1Size[variant], className)}
    >
      <span
        className={cn(
          "grid shrink-0 place-items-center rounded-full",
          tone === "red" ? "bg-white/15 text-white" : "bg-wpp-ink/12 text-wpp-ink",
          CHIP[variant]
        )}
      >
        <WhatsappLogo size={ICON[variant]} weight="fill" />
      </span>
      <span className="whitespace-nowrap">{label ?? "Escribinos por WhatsApp"}</span>
      {withArrow && (
        <ArrowUpRight
          size={17}
          weight="bold"
          aria-hidden
          className="transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        />
      )}
    </a>
  );
}
