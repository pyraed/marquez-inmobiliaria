import { ImageResponse } from "next/og";

export const alt = "MarQuez Negocios Inmobiliarios";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #0B1F3A 0%, #102A4C 50%, #0B1F3A 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            marginBottom: "24px",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              background: "#f97316",
              borderRadius: "16px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "36px",
              color: "white",
              fontWeight: 700,
            }}
          >
            M
          </div>
          <div style={{ fontSize: "48px", fontWeight: 700, color: "white", display: "flex" }}>
            Mar<span style={{ color: "#f97316" }}>Quez</span>
          </div>
        </div>
        <div
          style={{
            fontSize: "24px",
            color: "rgba(255,255,255,0.7)",
            letterSpacing: "4px",
            textTransform: "uppercase",
          }}
        >
          Negocios Inmobiliarios
        </div>
        <div
          style={{
            marginTop: "40px",
            display: "flex",
            gap: "32px",
            color: "rgba(255,255,255,0.5)",
            fontSize: "18px",
          }}
        >
          <span>Venta</span>
          <span style={{ color: "#f97316" }}>|</span>
          <span>Alquiler</span>
          <span style={{ color: "#f97316" }}>|</span>
          <span>Tasaciones</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
