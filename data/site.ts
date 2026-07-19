/* ============================================================= */
/*  CONFIG DE MARCA / SITIO (swappable)                           */
/*  Datos demo realistas donde el cliente debe confirmar          */
/*  (marcados con `demo:`). Números de escala reales del DMR.     */
/* ============================================================= */

export const site = {
  url: "https://drakoautomotores.com.py",
  name: "Drako Automotores",
  legalName: "Drako Automotores",
  tagline: "SOLO LO BUENO",
  descripcionCorta: "Usados importados en Asunción, de dueño directo.",

  /* Canal único de conversión (PRD §5 / DMR §2). */
  whatsapp: {
    intl: "595985861006", // PY +595, sin el 0 inicial
    local: "0985 861 006",
  },

  /* Ubicación — local físico real (DMR §2). */
  address: {
    street: "Av. Eusebio Ayala",
    locality: "Asunción",
    region: "Central",
    country: "Paraguay",
    countryCode: "PY",
    // Embed sin API key (busca por texto). Swappable por el place real.
    mapEmbed:
      "https://www.google.com/maps?q=Av.+Eusebio+Ayala,+Asunci%C3%B3n,+Paraguay&z=14&output=embed",
    mapLink: "https://maps.google.com/?q=Av.+Eusebio+Ayala,+Asunci%C3%B3n,+Paraguay",
  },

  /* Horarios — DEMO realista [completar: cliente]. */
  hours: [
    { dias: "Lunes a Viernes", horario: "08:00 – 18:00", demo: true },
    { dias: "Sábados", horario: "08:00 – 13:00", demo: true },
    { dias: "Domingos", horario: "Cerrado", demo: true },
  ],

  /* Redes — handles DEMO [completar: cliente]. */
  socials: {
    tiktok: { url: "https://www.tiktok.com/@drakoautomotores", handle: "@drakoautomotores" },
    instagram: { url: "https://www.instagram.com/drakoautomotores", handle: "@drakoautomotores" },
    facebook: { url: "https://www.facebook.com/drakoautomotores", handle: "Drako Automotores" },
  },

  /* Escala real (DMR §2) + métrica de compra demo (S2/B09). */
  stats: {
    tiktokFollowers: 98800,
    tiktokLikes: 867200,
    facebookFollowers: 39000,
    instagramFollowers: 31700,
    entregas: 540, // demo — apalanca el ritual de entrega (S10)
  },
} as const;

export type Site = typeof site;
