import AboutHero from "@/app/_components/about/AboutHero";
import AboutStory from "@/app/_components/about/AboutStory";
import AboutApproach from "@/app/_components/about/AboutApproach";
import AboutInterest from "@/app/_components/about/AboutInterest";
import AboutTechnologies from "@/app/_components/about/AboutTechnologies";
import AboutCertificates from "@/app/_components/about/AboutCertificates";
import Header from "../_components/shared/Header";
import Footer from "../_components/home/Footer";

export default function AboutPage() {
  return (
    <main className="relative overflow-hidden bg-[#100C0A] text-[#F8F1E8]">
      <Header />
      <AboutHero />
      <AboutStory />
      <AboutApproach />
      <AboutInterest />
      <AboutTechnologies />
      <AboutCertificates />
      <Footer />
    </main>
  );
}
