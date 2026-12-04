import { renderCard } from "@/app/libs/og-card";

export const alt = "Selected works by Opia Prosper";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderCard({
    eyebrow: "Selected work",
    lines: ["Things I've", "built."],
    subtitle:
      "Ideas explored, problems approached and products brought to life.",
  });
}
