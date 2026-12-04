import MyHomeHero from "@/app/_components/projects/myhome/MyHomeHero";
import ProjectOverview from "@/app/_components/projects/myhome/ProjectOverview";
import Header from "@/app/_components/shared/Header";
import Footer from "@/app/_components/home/Footer";
import RibbonScene from "@/app/_components/home/RibbonScene";

export const metadata = {
  title: "MyHome — Property Marketplace for Nigeria",
  description:
    "A modern property marketplace connecting owners directly with buyers and renters through map-based discovery and real-time messaging.",
  openGraph: {
    title: "MyHome — Property Marketplace for Nigeria | Opia Prosper",
    description:
      "A modern property marketplace connecting owners directly with buyers and renters through map-based discovery and real-time messaging.",
  },
};

export default function MyHomePage() {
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

      <MyHomeHero />
      <ProjectOverview />

      <Footer />
    </main>
  );
}
