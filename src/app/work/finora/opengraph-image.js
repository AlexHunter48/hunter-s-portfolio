import { renderCard } from "@/app/libs/og-card";

export const alt = "Finora — Personal finance & subscription tracker";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderCard({
    eyebrow: "Selected work",
    lines: ["Finora"],
    fontSize: 136,
    subtitle: "Personal finance & subscription tracker",
  });
}
