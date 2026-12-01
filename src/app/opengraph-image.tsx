import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#FAF9F5",
          color: "#18181B",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          borderLeft: "24px solid #1E40AF",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "56px",
              height: "56px",
              borderRadius: "14px",
              background: "#1E40AF",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "28px",
              fontWeight: 700,
            }}
          >
            §
          </div>
          <div style={{ fontSize: "28px", fontWeight: 700, letterSpacing: "-0.02em" }}>
            Параграф · Paragraf
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ fontSize: "58px", fontWeight: 800, lineHeight: 1.1 }}>
            Шкільні підручники, зошити та ГДЗ
          </div>
          <div style={{ fontSize: "28px", color: "#52525B" }}>
            1–11 класи · Швидка мобільна читалка та готові домашні завдання
          </div>
        </div>

        <div style={{ fontSize: "20px", color: "#1E40AF", fontWeight: 600 }}>
          Готові домашні завдання · Без зайвого шуму
        </div>
      </div>
    ),
    size
  );
}
