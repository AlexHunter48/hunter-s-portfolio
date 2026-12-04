import { renderCard } from "@/app/libs/og-card";

export const alt = "MyHome — Property marketplace for Nigeria";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderCard({
    eyebrow: "Selected work",
    lines: ["MyHome"],
    fontSize: 136,
    subtitle: "Property marketplace for Nigeria",
  });
}
