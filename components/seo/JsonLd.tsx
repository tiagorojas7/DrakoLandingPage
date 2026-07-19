import { site } from "@/data/site";
import { vehiculos } from "@/data/vehiculos";

/* ============================================================= */
/*  G-seo — datos estructurados schema.org (PRD §8.3)            */
/*  AutoDealer (Drako, dirección, redes) + Car por vehículo.     */
/* ============================================================= */

export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "AutoDealer",
    name: site.name,
    description: site.descripcionCorta,
    url: site.url,
    telephone: `+${site.whatsapp.intl}`,
    priceRange: "₲₲",
    image: `${site.url}/opengraph-image`,
    address: {
      "@type": "PostalAddress",
      streetAddress: site.address.street,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.countryCode,
    },
    areaServed: { "@type": "City", name: "Asunción" },
    sameAs: [
      site.socials.tiktok.url,
      site.socials.instagram.url,
      site.socials.facebook.url,
    ],
    makesOffer: vehiculos.map((v) => ({
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      ...(v.precioDesde != null
        ? { price: v.precioDesde, priceCurrency: "PYG" }
        : {}),
      itemOffered: {
        "@type": "Car",
        name: `${v.marca} ${v.modelo} ${v.anio}`,
        brand: { "@type": "Brand", name: v.marca },
        model: v.modelo,
        vehicleModelDate: String(v.anio),
        vehicleTransmission: v.caja === "automatica" ? "AutomaticTransmission" : "ManualTransmission",
        fuelType: v.combustible,
        ...(v.km != null
          ? {
              mileageFromOdometer: {
                "@type": "QuantitativeValue",
                value: v.km,
                unitCode: "KMT",
              },
            }
          : {}),
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
