import Image from "next/image";
import Header from "./_components/shared/Header";
import Hero from "./_components/home/Hero";
import RibbonArt from "./_components/home/RibbonArt";
import RibbonScene from "./_components/home/RibbonScene";
import SelectedWork from "./_components/home/SelectedWork";
import AboutSection from "./_components/home/AboutSection";
import PerspectiveSection from "./_components/home/PersperctiveSection";
import ContactSection from "./_components/home/ContactSection";
import Footer from "./_components/home/Footer";

// keep your existing Header and Hero imports
export default function Home() {
  return (
    <main className="relative isolate min-h-svh overflow-x-clip bg-[#160F0A]">
      {/* Warm atmospheric background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[100lvh]"
        style={{
          background:
            "radial-gradient(ellipse at 72% 45%, rgba(91, 43, 20, 0.19), transparent 58%)",
        }}
      />

      {/* Persistent animated artwork */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[100lvh] overflow-hidden"
      >
        <div className="absolute inset-0 opacity-90 max-md:opacity-45">
          <RibbonScene className="h-full w-full" speed={1} intensity={0.85} />
        </div>
      </div>

      {/* Page content */}
      <div className="relative z-10 overflow-x-clip">
        <Header />
        <Hero />
        <SelectedWork />
        {/* <PerspectiveSection /> */}
        <AboutSection />
        <ContactSection />
        <Footer />

        {/* Future sections */}
        {/* <QuoteSection /> */}
        {/* <ContactSection /> */}
      </div>
    </main>
  );
}
