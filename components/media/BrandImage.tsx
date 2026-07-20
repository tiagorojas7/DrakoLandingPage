import Image from "next/image";
import { Image as ImageIcon } from "@phosphor-icons/react/dist/ssr";
import { Isotipo } from "@/components/brand/Isotipo";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  BrandImage — slot de imagen swappable (design.md §8).         */
/*  Sin `src` renderiza un placeholder branded premium (carbón +  */
/*  isotipo tenue + shimmer + badge). Con `src` → next/image      */
/*  optimizado. Reemplazar foto = pasar `src`, sin tocar JSX.     */
/* ============================================================= */

type Tone = "carbon" | "red" | "blue";

const TINTS: Record<Tone, string> = {
  carbon:
    "radial-gradient(120% 120% at 30% 20%, rgba(58,50,51,0.65), transparent 60%)",
  red: "radial-gradient(120% 120% at 70% 30%, rgba(223,28,36,0.14), transparent 55%)",
  blue: "radial-gradient(120% 120% at 30% 70%, rgba(2,56,162,0.16), transparent 55%)",
};

export function BrandImage({
  src,
  alt,
  aspect = "4 / 3",
  label = "Foto real de Drako",
  sublabel,
  badge,
  tone = "carbon",
  priority = false,
  sizes = "(max-width: 768px) 100vw, 33vw",
  className,
  rounded = "rounded-[--radius-md]",
  overlay = false,
  children,
}: {
  src?: string;
  alt: string;
  aspect?: string;
  label?: string;
  sublabel?: string;
  badge?: string;
  tone?: Tone;
  priority?: boolean;
  sizes?: string;
  className?: string;
  rounded?: string;
  overlay?: boolean;
  children?: React.ReactNode;
}) {
  /* lib/cn.ts es un concatenador simple (sin merge tipo tailwind-merge) —
     si el caller pasa "absolute" (ej. Hero.tsx full-bleed) y acá abajo
     también agregamos "relative" fijo, quedan las dos clases juntas y
     gana la que Tailwind generó después en su hoja de estilos (no la que
     aparece último en el string), rompiendo el positioning silenciosamente.
     Evitamos el conflicto: solo agregamos "relative" si el caller no trajo
     su propio position utility. */
  const hasPositionOverride = /\b(absolute|fixed|sticky)\b/.test(className ?? "");
  /* Mismo problema que con position: si el caller quiere fondo transparente
     (ej. Hero.tsx con object-contain sobre un fondo desenfocado propio),
     agregar "bg-elevated" acá y "bg-transparent" en className deja las dos
     clases juntas — no hay garantía de cuál gana. Evitamos el conflicto. */
  const hasBgOverride = /\bbg-(transparent|none)\b/.test(className ?? "");

  return (
    <div
      className={cn(
        "overflow-hidden isolate",
        !hasBgOverride && "bg-elevated",
        !hasPositionOverride && "relative",
        rounded,
        !src && "shimmer-sweep",
        className
      )}
      style={{ aspectRatio: aspect }}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 grid place-items-center"
          style={{
            backgroundImage: `${TINTS[tone]}, linear-gradient(150deg, #2b2526, #201b1c 60%, #191415)`,
          }}
        >
          {/* Isotipo tenue como marca de agua */}
          <Isotipo
            className="pointer-events-none absolute -bottom-4 -right-3 w-2/5 max-w-[180px] opacity-[0.07]"
            aria-hidden
          />
          {/* Micro-escamas */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 50% 0, #EFEFEF 0.6px, transparent 0.7px), radial-gradient(circle at 0 50%, #EFEFEF 0.6px, transparent 0.7px)",
              backgroundSize: "22px 22px",
              backgroundPosition: "0 0, 11px 11px",
            }}
          />
          <div className="relative z-10 flex flex-col items-center gap-2 px-4 text-center">
            <ImageIcon size={26} weight="light" className="text-muted-2" />
            <span className="eyebrow !tracking-[0.14em] text-muted-2">{label}</span>
            {sublabel && (
              <span className="max-w-[16rem] text-caption font-medium text-muted">
                {sublabel}
              </span>
            )}
          </div>
        </div>
      )}

      {badge && (
        <span className="absolute left-3 top-3 z-20 rounded-[--radius-xs] bg-drako px-2 py-1 text-[0.68rem] font-bold uppercase tracking-wide text-white shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
          {badge}
        </span>
      )}

      {overlay && (
        <div
          aria-hidden
          className="absolute inset-0 z-10 bg-gradient-to-t from-carbon via-carbon/30 to-transparent"
        />
      )}

      {children}
    </div>
  );
}
