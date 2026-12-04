import { ImageResponse } from "next/og";

export function renderCard({ eyebrow, lines, subtitle, fontSize = 96 }) {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "72px 80px",
        color: "#F8F1E8",
        backgroundColor: "#100C0A",
        backgroundImage:
          "radial-gradient(circle at 88% 12%, rgba(241,92,36,0.30) 0%, rgba(16,12,10,0) 52%)",
      }}
    >
      <div style={{ display: "flex", fontSize: 32, letterSpacing: 2 }}>
        OPIA PROSPER<span style={{ color: "#F15C24" }}>.</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 56,
              height: 3,
              backgroundColor: "#F15C24",
              marginRight: 20,
            }}
          />
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: 6,
              textTransform: "uppercase",
              color: "#C58A60",
            }}
          >
            {eyebrow}
          </div>
        </div>

        <div
          style={{ display: "flex", flexDirection: "column", marginTop: 28 }}
        >
          {lines.map((line) => (
            <div
              key={line}
              style={{
                display: "flex",
                fontSize,
                lineHeight: 1.04,
                letterSpacing: -3,
              }}
            >
              {line}
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 32,
            fontSize: 28,
            color: "#B9ADA3",
            maxWidth: 840,
          }}
        >
          {subtitle}
        </div>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
