import Header from "@/app/_components/shared/Header";
import Footer from "@/app/_components/home/Footer";
import RibbonScene from "@/app/_components/home/RibbonScene";

import FinoraHero from "@/app/_components/projects/finora/FinoraHero";
import FinoraStory from "@/app/_components/projects/finora/FinoraStory";

export default function FinoraPage() {
  return (
    <main
      id="top"
      className="relative isolate min-h-screen overflow-hidden bg-[#160F0A]"
    >
      {/* Background ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 72% 35%, rgba(91, 43, 20, 0.19), transparent 58%)",
        }}
      />

      {/* Shared ribbon artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute inset-y-0 left-[-18%] w-[136%] opacity-70">
          <RibbonScene className="h-full w-full" speed={1} intensity={0.85} />
        </div>
      </div>

      <Header />

      <FinoraHero />

      <FinoraStory />

      <Footer />
    </main>
  );
}
