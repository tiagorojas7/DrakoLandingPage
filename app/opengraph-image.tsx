import { ImageResponse } from "next/og";

export const alt = "Drako Automotores — Usados importados en Asunción, de dueño directo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px",
          background:
            "radial-gradient(1200px 600px at 78% 18%, rgba(2,56,162,0.28), transparent 60%)," +
            "radial-gradient(900px 500px at 12% 88%, rgba(223,28,36,0.30), transparent 55%)," +
            "linear-gradient(150deg, #241e1f, #1a1516)",
          color: "#EFEFEF",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              width: 52,
              height: 52,
              borderRadius: 14,
              overflow: "hidden",
              background: "#1F1B1C",
            }}
          >
            <div style={{ display: "flex", flex: 1, background: "#DF1C24" }} />
            <div style={{ display: "flex", flex: 1, background: "#EFEFEF" }} />
            <div style={{ display: "flex", flex: 1, background: "#0238A2" }} />
          </div>
          <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: 6 }}>
            DRAKO AUTOMOTORES
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 108,
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: -2,
              textTransform: "uppercase",
            }}
          >
            El auto que buscás,
          </div>
          <div
            style={{
              fontSize: 108,
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: -2,
              textTransform: "uppercase",
              color: "#FF3B43",
            }}
          >
            de dueño directo.
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 30 }}>
          <div
            style={{
              display: "flex",
              padding: "12px 26px",
              borderRadius: 999,
              background: "#25D366",
              color: "#08130B",
              fontWeight: 700,
            }}
          >
            Escribinos por WhatsApp
          </div>
          <div style={{ color: "#ADA5A6" }}>«SOLO LO BUENO» · Asunción</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
