import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#100C0A",
        borderRadius: 112,
      }}
    >
      <div
        style={{
          display: "flex",
          color: "#F8F1E8",
          fontSize: 340,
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
