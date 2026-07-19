import { cn } from "@/lib/cn";

/* ============================================================= */
/*  Isotipo Drako Automotores                                     */
/*  "D" bold con franjas tricolor (rojo-blanco-azul PY).         */
/*  Basado en el logo real de redes sociales de la marca.         */
/* ============================================================= */

export function Isotipo({
  className,
  withBadge = false,
  title = "Drako Automotores",
}: {
  className?: string;
  withBadge?: boolean;
  title?: string;
}) {
  /* D letterform paths — viewBox 0 0 70 56 */
  const outer = "M10 5 L28 5 Q62 5 62 28 Q62 51 28 51 L10 51 Z";
  const inner = "M22 16 L25 16 Q46 16 46 28 Q46 40 25 40 L22 40 Z";

  /* Paraguay flag thirds */
  const y0 = 5, y1 = 20.3, y2 = 35.7, y3 = 51;

  return (
    <svg
      viewBox="0 0 70 56"
      className={cn(className)}
      role="img"
      aria-label={title}
      fill="none"
    >
      <title>{title}</title>
      <defs>
        <clipPath id="drako-d-iso">
          <path d={`${outer} ${inner}`} clipRule="evenodd" />
        </clipPath>
      </defs>

      {withBadge && (
        <>
          <rect x="0.5" y="0.5" width="69" height="55" rx="14" fill="#1F1B1C" />
          <rect
            x="0.5" y="0.5" width="69" height="55" rx="14"
            stroke="rgba(239,239,239,0.14)"
          />
        </>
      )}

      {/* Rojo — franja superior */}
      <rect x="0" y={y0}  width="70" height={y1 - y0}  fill="#DF1C24" clipPath="url(#drako-d-iso)" />
      {/* Blanco — franja media */}
      <rect x="0" y={y1}  width="70" height={y2 - y1}  fill="#F4F2F2" clipPath="url(#drako-d-iso)" />
      {/* Azul — franja inferior */}
      <rect x="0" y={y2}  width="70" height={y3 - y2}  fill="#0238A2" clipPath="url(#drako-d-iso)" />
    </svg>
  );
}
