import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        height: "100%",
        width: "100%",
        flexDirection: "column",
        justifyContent: "center",
        padding: 80,
        background: "#ffffff",
        color: "#111111",
      }}
    >
      <div style={{ fontSize: 26, color: "#b45309", fontWeight: 700, letterSpacing: 2 }}>
        SHOERALUZE
      </div>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          fontSize: 76,
          fontWeight: 700,
          lineHeight: 1.1,
          marginTop: 24,
        }}
      >
        <div style={{ display: "flex" }}>Sepatu bersih,</div>
        <div style={{ display: "flex" }}>tanpa ribet.</div>
      </div>
      <div style={{ fontSize: 28, color: "#59595e", marginTop: 28 }}>
        Tisu pembersih sepatu praktis
      </div>
    </div>,
    size,
  );
}
