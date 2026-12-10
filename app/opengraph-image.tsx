import { ImageResponse } from "next/og";

export const alt =
  "La profecía del programador extinto: una línea del tiempo de 2022 a 2026";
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
          padding: "54px 60px 48px",
          backgroundColor: "#eceee1",
          backgroundImage:
            "repeating-linear-gradient(to bottom, transparent 0px, transparent 39px, rgba(25,28,20,0.09) 39px, rgba(25,28,20,0.09) 40px)",
          color: "#191c14",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "3px solid #191c14",
            paddingTop: 14,
            fontSize: 19,
            color: "#5f6657",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 40,
                height: 40,
                backgroundColor: "#9e2a20",
                color: "#eceee1",
                fontSize: 16,
              }}
            >
              EE
            </div>
            <span style={{ color: "#191c14" }}>El Expediente</span>
          </div>
          <span>Edición 001 / 19.11.2026</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <span
            style={{
              marginBottom: 10,
              color: "#9e2a20",
              fontSize: 21,
            }}
          >
            Crónica de una profesión que iba a desaparecer
          </span>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontSize: 92,
              fontWeight: 700,
              lineHeight: 0.95,
              letterSpacing: "-0.035em",
              maxWidth: 1000,
            }}
          >
            <span>La profecía del</span>
            <span>programador extinto</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            gap: 40,
            borderTop: "1px solid #a2aa90",
            paddingTop: 18,
            fontSize: 21,
            color: "#3f463b",
          }}
        >
          <span style={{ maxWidth: 720 }}>
            La IA escribe el 90% del código de Anthropic. Su plantilla creció
            5x. El 80% de los desarrolladores nuevos usa Copilot en su primera semana.
          </span>
          <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
            <span
              style={{
                border: "2px solid #9e2a20",
                color: "#9e2a20",
                padding: "6px 12px",
                fontSize: 18,
                letterSpacing: "0.12em",
              }}
            >
              SIN CUMPLIR
            </span>
          </span>
        </div>
      </div>
    ),
    size,
  );
}
