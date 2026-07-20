"use client";

import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  Button — CTAs T2 (avance) y T3 (navegación) — rediseño        */
/*  premium (gradiente + highlight + flecha en círculo).          */
/*  NUNCA verde (el verde es exclusivo del T1 WhatsApp).          */
/* ============================================================= */

type Variant = "t2" | "t2-red" | "t2-blue" | "t3" | "t3-outline";
type Size = "sm" | "md" | "lg";

const VARIANT: Record<Variant, string> = {
  t2: "bg-gradient-to-b from-elevated-2 to-elevated text-cloud ring-1 ring-border-strong shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_8px_20px_-14px_rgba(0,0,0,0.7)] hover:-translate-y-0.5 hover:from-[#463b3c] hover:to-elevated",
  "t2-red":
    "bg-gradient-to-b from-drako-bright to-drako text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_12px_28px_-12px_rgba(223,28,36,0.55)] hover:-translate-y-0.5 hover:brightness-[1.05]",
  "t2-blue":
    "bg-gradient-to-b from-[#3d7bff] to-flag text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.24),0_12px_28px_-12px_rgba(2,56,162,0.55)] hover:-translate-y-0.5 hover:brightness-[1.05]",
  t3: "text-muted hover:text-cloud underline-offset-4 hover:underline decoration-drako/60",
  "t3-outline":
    "text-cloud ring-1 ring-border hover:ring-border-strong hover:bg-white/[0.04]",
};

const SIZE: Record<Size, string> = {
  sm: "px-4 py-2 text-[0.9rem] gap-1.5",
  md: "px-5 py-2.5 text-base gap-2",
  lg: "pl-6 pr-3 py-3 text-lg gap-2.5",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
  className?: string;
  children: React.ReactNode;
};

type ButtonProps = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
type AnchorProps = CommonProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

function classes(variant: Variant, size: Size, ghost: boolean, className?: string) {
  return cn(
    "group inline-flex select-none items-center justify-center rounded-[--radius-pill] font-semibold",
    "transition duration-200 ease-[var(--ease-out)] will-change-transform",
    "active:scale-[0.97] motion-reduce:transition-none motion-reduce:hover:translate-y-0",
    VARIANT[variant],
    ghost ? cn("px-1 py-1", size === "lg" && "text-lg") : SIZE[size],
    className
  );
}

export function Button(props: ButtonProps | AnchorProps) {
  const {
    variant = "t2",
    size = "md",
    withArrow = false,
    className,
    children,
    ...rest
  } = props;
  const ghost = variant === "t3";

  const inner = (
    <>
      <span className="whitespace-nowrap">{children}</span>
      {withArrow && !ghost && (
        <span className="grid h-7 w-7 place-items-center rounded-full bg-white/12 transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5">
          <ArrowRight size={16} weight="bold" aria-hidden />
        </span>
      )}
      {withArrow && ghost && (
        <ArrowRight
          size={18}
          weight="bold"
          aria-hidden
          className="transition-transform duration-200 ease-[var(--ease-out)] group-hover:translate-x-0.5"
        />
      )}
    </>
  );

  if ("href" in props && props.href !== undefined) {
    const anchorRest = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a className={classes(variant, size, ghost, className)} {...anchorRest}>
        {inner}
      </a>
    );
  }

  const buttonRest = rest as React.ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button className={classes(variant, size, ghost, className)} {...buttonRest}>
      {inner}
    </button>
  );
}
