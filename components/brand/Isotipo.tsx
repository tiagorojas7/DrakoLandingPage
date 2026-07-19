import { useId } from "react";
import { cn } from "@/lib/cn";

/* ============================================================= */
/*  Isotipo Drako Automotores — MODO SEGURO                       */
/*  "D" tricolor (rojo-blanco-azul PY), sin la cabeza de dragón.  */
/*  El primer redibujo a mano del dragón (desde una foto de perfil */
/*  de 150x150px) no quedó fiel a la marca real — se sacó hasta   */
/*  tener una fuente de mejor resolución para vectorizarlo bien.  */
/*  Ver public/brand/isotipo-source.jpg (referencia) y el hilo de */
/*  la sesión para contexto.                                      */
/* ============================================================= */

const D_SHAPE =
  "M30,44 L146,44 C168,44 186,54 186,74 L186,112 C186,132 168,142 146,142 L30,142 Z";

export function Isotipo({
  className,
  withBadge = false,
  title = "Drako Automotores",
}: {
  className?: string;
  withBadge?: boolean;
  title?: string;
}) {
  const clipId = useId();

  return (
    <svg
      viewBox="0 0 200 200"
      className={cn(className)}
      role="img"
      aria-label={title}
    >
      <title>{title}</title>
      <defs>
        <clipPath id={clipId}>
          <path d={D_SHAPE} />
        </clipPath>
      </defs>

      {withBadge && <rect x="0" y="0" width="200" height="200" rx="38" fill="#1F1B1C" />}

      {/* Franjas bandera clipeadas a la silueta de la D */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="20" y="44" width="172" height="33" fill="#DF1C24" />
        <rect x="20" y="77" width="172" height="32" fill="#EFEFEF" />
        <rect x="20" y="109" width="172" height="33" fill="#0238A2" />
      </g>
    </svg>
  );
}
