import {
  ArrowRight,
  Clock,
  FacebookLogo,
  InstagramLogo,
  MapPin,
  Phone,
  TiktokLogo,
} from "@phosphor-icons/react/dist/ssr";
import { Isotipo } from "@/components/brand/Isotipo";
import { CtaWhatsApp } from "@/components/ui/CtaWhatsApp";
import { site } from "@/data/site";

/* ============================================================= */
/*  S14-footer — Cierre de identidad (design.md §S14)            */
/*  Wordmark sobredimensionada como elemento de fondo + datos.   */
/* ============================================================= */

const SOCIALS = [
  { icon: <TiktokLogo size={20} weight="fill" />, ...site.socials.tiktok,    name: "TikTok"    },
  { icon: <InstagramLogo size={20} weight="fill" />, ...site.socials.instagram, name: "Instagram" },
  { icon: <FacebookLogo size={20} weight="fill" />, ...site.socials.facebook,  name: "Facebook"  },
];

export function Footer() {
  return (
    <footer id="S14-footer" className="relative overflow-hidden border-t border-border bg-ink">
      {/* Franja bandera */}
      <div className="flag-rule" aria-hidden />

      {/* Oversized "DRAKO" watermark — identidad de marca fondo */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-start overflow-hidden"
      >
        <span
          className="select-none font-display font-black uppercase leading-none text-white/[0.030]"
          style={{ fontSize: "clamp(6rem, 22vw, 18rem)", letterSpacing: "-0.04em" }}
        >
          DRAKO
        </span>
      </div>

      {/* Radial glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(55% 40% at 80% 20%, rgba(2,56,162,0.07), transparent 60%)," +
            "radial-gradient(45% 35% at 10% 80%, rgba(223,28,36,0.06), transparent 60%)",
        }}
      />

      <div className="container-drk relative py-16">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr_1.3fr]">

          {/* Identidad */}
          <div>
            <div className="flex items-center gap-3">
              <Isotipo className="h-10 w-auto" />
              <div className="flex flex-col leading-none">
                <span className="font-display text-[1.7rem] font-black uppercase tracking-wide text-cloud">
                  Drako
                </span>
                <span className="text-[0.58rem] font-semibold uppercase tracking-[0.32em] text-drako">
                  Automotores
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-[16rem] text-[0.9rem] leading-relaxed text-muted">
              Usados importados en Asunción, de dueño directo. Sin intermediarios ni vueltas.{" "}
              <span className="font-semibold text-cloud">«SOLO LO BUENO».</span>
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="grid h-11 w-11 place-items-center rounded-full text-muted ring-1 ring-border transition hover:bg-white/5 hover:text-cloud focus-visible:ring-2 focus-visible:ring-flag-focus"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Contacto */}
          <div>
            <h3 className="eyebrow text-muted">Contacto directo</h3>
            <ul className="mt-5 space-y-4 text-[0.9rem] text-muted">
              <li className="flex items-start gap-3">
                <MapPin size={18} weight="fill" className="mt-0.5 shrink-0 text-drako" />
                <span>
                  {site.address.street}
                  <br />
                  {site.address.locality}, {site.address.country}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Clock size={18} weight="fill" className="mt-0.5 shrink-0 text-drako" />
                <span>
                  {site.hours.map((h) => (
                    <span key={h.dias} className="block">
                      {h.dias}: {h.horario}
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} weight="fill" className="shrink-0 text-drako" />
                <span>{site.whatsapp.local}</span>
              </li>
            </ul>
            <div className="mt-6">
              <CtaWhatsApp origen="directo" variant="compact" tone="red" label="Escribinos" />
            </div>
          </div>

          {/* Mapa */}
          <div>
            <div className="overflow-hidden rounded-[--radius-md] ring-1 ring-border">
              <iframe
                src={site.address.mapEmbed}
                title="Ubicación de Drako Automotores en Av. Eusebio Ayala, Asunción"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-[230px] w-full contrast-[1.1] grayscale-[0.25]"
              />
            </div>
            <a
              href={site.address.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1 text-[0.82rem] text-muted underline-offset-4 hover:text-cloud hover:underline"
            >
              Ver en Google Maps
              <ArrowRight size={13} weight="bold" aria-hidden />
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-[0.82rem] text-muted-2 sm:flex-row">
          <p>© {new Date().getFullYear()} Drako Automotores. Todos los derechos reservados.</p>
          <p>Asunción, Paraguay</p>
        </div>
      </div>
    </footer>
  );
}
