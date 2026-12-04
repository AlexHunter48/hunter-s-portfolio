import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#100C0A",
      }}
    >
      <div
        style={{
          display: "flex",
          color: "#F8F1E8",
          fontSize: 120,
          fontWeight: 700,
          lineHeight: 1,
        }}
      >
        P<span style={{ color: "#F15C24" }}>.</span>
      </div>
    </div>,
    { ...size },
  );
}
