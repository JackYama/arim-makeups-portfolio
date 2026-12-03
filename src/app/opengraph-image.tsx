import { ImageResponse } from "next/og";

export const alt =
  "Arim Makeups: maquillaje, cosplay, caracterización y efectos especiales";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          overflow: "hidden",
          padding: "64px",
          backgroundColor: "#f4efe8",
          color: "#241b1e",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -120,
            bottom: -290,
            width: 690,
            height: 690,
            borderRadius: "50%",
            backgroundColor: "#76243a",
          }}
        />
        <div
          style={{
            position: "relative",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: "0.18em",
            }}
          >
            ARIM <span style={{ color: "#76243a" }}> MAKEUPS</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 26, color: "#76243a", letterSpacing: "0.12em" }}>
              MAQUILLAJE · COSPLAY · FX
            </div>
            <div
              style={{
                marginTop: 16,
                fontFamily: "Georgia, serif",
                fontSize: 86,
                lineHeight: 1,
              }}
            >
              Crear otros mundos.
            </div>
          </div>
          <div style={{ display: "flex", fontSize: 20, color: "#756a69" }}>
            Personajes, texturas y transformaciones
          </div>
        </div>
      </div>
    ),
    size,
  );
}
