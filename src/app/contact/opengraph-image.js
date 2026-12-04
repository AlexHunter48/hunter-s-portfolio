import { renderCard } from "@/app/libs/og-card";

export const alt = "Contact Opia Prosper";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderCard({
    eyebrow: "Get in touch",
    lines: ["Let's start a", "conversation."],
    subtitle:
      "Have a project in mind or an idea worth exploring? I'd be glad to hear from you.",
  });
}
