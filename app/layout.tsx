import type { Metadata, Viewport } from "next";
import { Oswald, Geist, Geist_Mono } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

/* Display condensada refinada con pesos variables → jerarquía real
   (reemplaza a Anton). Fiel al espíritu del wordmark DRAKO. */
const oswald = Oswald({
  subsets: ["latin"],
  variable: "--font-oswald",
  display: "swap",
});

/* Body/UI — Geist (grotesca limpia, reemplaza a Inter). */
const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Drako Automotores — Usados importados en Asunción, de dueño directo",
    template: "%s · Drako Automotores",
  },
  description:
    "Comprá tu próximo auto de dueño directo. Usados importados «SOLO LO BUENO», sin intermediarios ni consignación. Financiación propia, parte de pago y negociación directa por WhatsApp en Asunción.",
  keywords: [
    "usados importados Asunción",
    "autos usados Paraguay",
    "Drako Automotores",
    "comprar auto Asunción",
    "recién importados",
    "sin consignación",
    "financiación propia autos",
  ],
  authors: [{ name: "Drako Automotores" }],
  openGraph: {
    type: "website",
    locale: "es_PY",
    url: site.url,
    siteName: "Drako Automotores",
    title: "Drako Automotores — Usados importados, de dueño directo",
    description:
      "«SOLO LO BUENO». Comprá de dueño directo, sin intermediarios ni consignación. Negociás directo por WhatsApp.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Drako Automotores — Usados importados, de dueño directo",
    description: "«SOLO LO BUENO». Sin intermediarios ni consignación. Negociás directo por WhatsApp.",
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#1f1b1c",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es-PY"
      className={`${oswald.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <body>
        {children}
        {/* Grain global — textura de película sutil (rompe lo "plano") */}
        <div className="grain-overlay" aria-hidden />
      </body>
    </html>
  );
}
