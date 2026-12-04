import EventlyHero from "@/app/_components/projects/evently/EventlyHero";

import RibbonScene from "@/app/_components/home/RibbonScene";
import Header from "@/app/_components/shared/Header";
import Footer from "@/app/_components/home/Footer";
import EventlyProjectOverview from "@/app/_components/projects/evently/EventlyProjectOverview";

export const metadata = {
  title: "Evently — Event Discovery & Ticketing",
  description:
    "An event discovery and ticketing platform bringing people and experiences together. A case study by Opia prosper.",
  openGraph: {
    title: "Evently — Event Discovery & Ticketing | Opia Prosper",
    description:
      "An event discovery and ticketing platform bringing people and experiences together. A case study by Opia prosper.",
  },
};

export default function EventlyPage() {
  return (
    <main
      id="top"
      className="relative isolate min-h-screen overflow-hidden bg-[#160F0A]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 72% 35%, rgba(91, 43, 20, 0.19), transparent 58%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-y-0 left-[-18%] w-[136%] opacity-70">
          <RibbonScene className="h-full w-full" speed={1} intensity={0.85} />
        </div>
      </div>

      <Header />

      <EventlyHero />
      <EventlyProjectOverview />

      <Footer />
    </main>
  );
}
