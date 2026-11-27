import Image from "next/image";
import Header from "./_components/shared/Header";
import Hero from "./_components/home/Hero";
import RibbonArt from "./_components/home/RibbonArt";
import RibbonScene from "./_components/home/RibbonScene";
import SelectedWork from "./_components/home/SelectedWork";

// keep your existing Header and Hero imports
export default function Home() {
  return (
    <main className="relative isolate flex min-h-svh flex-col overflow-hidden bg-[#160F0A]">
      {/* Warm atmospheric background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 72% 45%, rgba(91, 43, 20, 0.19), transparent 58%)",
        }}
      />

      {/* Animated artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 top-[9svh] -z-10 overflow-hidden"
      >
        <div className="absolute inset-y-0 left-[-18%] w-[136%] opacity-90">
          <RibbonScene className="h-full w-full" speed={1} intensity={0.85} />
        </div>
      </div>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[28%] bg-gradient-to-t from-[#160F0A] via-[#160F0A]/70 to-transparent" />

      <Header />

      <Hero />
      <SelectedWork />
    </main>
  );
}
