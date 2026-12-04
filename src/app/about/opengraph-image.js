import { renderCard } from "@/app/libs/og-card";

export const alt = "About Opia prosper";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderCard({
    eyebrow: "A little about me",
    lines: ["More than just", "writing code."],
    subtitle:
      "A software engineer with a keen interest in technology and product development.",
  });
}
