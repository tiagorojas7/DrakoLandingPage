"use client";

import { useLenis } from "lenis/react";
import { cn } from "@/lib/cn";

/* Link de ancla con scroll suave vía Lenis (offset por el nav). */
export function AnchorLink({
  href,
  children,
  className,
  onClick,
  offset = -80,
  ...rest
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  offset?: number;
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "onClick" | "href">) {
  const lenis = useLenis();
  const handle = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      lenis?.scrollTo(href, { offset, duration: 1.1 });
      onClick?.();
    }
  };
  return (
    <a href={href} onClick={handle} className={cn(className)} {...rest}>
      {children}
    </a>
  );
}
