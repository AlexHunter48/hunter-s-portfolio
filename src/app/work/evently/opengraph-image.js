import { renderCard } from "@/app/libs/og-card";

export const alt = "Evently — Event discovery & ticketing platform";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderCard({
    eyebrow: "Selected work",
    lines: ["Evently"],
    fontSize: 136,
    subtitle: "Event discovery & ticketing platform",
  });
}
