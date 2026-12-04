import { renderCard } from "@/app/libs/og-card";

export const alt = "Opia Prosper — Independent Problem Solver";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderCard({
    eyebrow: "Software Engineer / Creative Developer",
    lines: ["Independent", "Problem Solver."],
    subtitle: "Building digital experiences that matter.",
  });
}
