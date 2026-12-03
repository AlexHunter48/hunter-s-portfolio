import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

const projectDetails = [
  {
    label: "Product",
    value: "Property Marketplace",
    icon: "layers",
  },
  {
    label: "Focus",
    value: "Discovery, Listings & Communication",
    icon: "users",
  },
  {
    label: "Initial Market",
    value: "Lagos",
    icon: "location",
  },
  {
    label: "Status",
    value: "Live",
    icon: "activity",
  },
];

const icons = {
  layers: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
    </svg>
  ),
  users: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM16 13c-2.3 0-6 1.15-6 3.5V20h12v-3.5c0-2.35-3.7-3.5-6-3.5ZM8 14c-2.67 0-8 1.34-8 4v2h8v-3.5c0-.9.35-1.72 1-2.4-.35-.06-.68-.1-1-.1Z" />
    </svg>
  ),
  location: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  ),
  activity: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
    >
      <path d="M3 12h4l3-8 4 16 3-8h4" />
    </svg>
  ),
};

export default function MyHomeHero() {
  return (
    <section className="relative">
      <div className="mx-auto w-full max-w-[1920px] px-6 pb-0 pt-8 sm:px-8 md:px-12 xl:px-[6.2vw]">
        <Link
          href="/#work"
          className="mb-5 inline-flex items-center gap-2 py-2 text-xs text-[#F8F1E8]/80 transition-colors hover:text-[#C58A60]"
        >
          <span aria-hidden="true">←</span>
          All projects
        </Link>

        <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-4">
          <div className="relative z-10">
            <p className="mb-3 flex items-center gap-2 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[#F8F1E8]">
              <span className="h-[3px] w-5 bg-[#F15C24]" />
              MyHome
            </p>

            <h1 className="max-w-[540px] font-display text-[clamp(3.2rem,5.2vw,5.8rem)] leading-[0.91] tracking-[-0.055em] text-[#F8F1E8]">
              Rethinking the property discovery{" "}
              <span className="text-[#F15C24]">experience.</span>
            </h1>

            <p className="mt-5 max-w-[440px] text-[15px] leading-[1.65] text-[#F8F1E8]/80 sm:text-sm">
              MyHome is a modern property marketplace that connects property
              owners directly with buyers and renters. Through intuitive
              discovery, location-based insights and real-time communication, it
              creates a more transparent and accessible property experience.
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href="https://my-home-three-nu.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F15C24] px-6 py-3.5 text-xs font-semibold text-[#160F0A] transition-colors hover:bg-[#D94D1B] sm:py-3"
              >
                Visit Live
                <ArrowUpRight size={14} />
              </a>

              <a
                href="YOUR_GITHUB_REPOSITORY_URL"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F8F1E8]/40 px-6 py-3.5 text-xs font-semibold text-[#F8F1E8] transition-colors hover:border-[#C58A60] hover:text-[#C58A60] sm:py-3"
              >
                View Code
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Laptop visual */}
          <div className="relative -mx-3 flex items-center justify-center sm:mx-0 lg:min-h-[390px]">
            {/* Box matches the image's own shape on small screens, desktop keeps your original */}
            <div className="relative aspect-[2.28/1] w-full max-w-[680px] lg:aspect-[1.45/1]">
              <Image
                src="/images/hero.webp"
                alt="MyHome property marketplace displayed on a laptop"
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 60vw"
                className="object-contain"
              />
            </div>
          </div>
        </div>

        {/* Project information */}
        <div className="grid grid-cols-2 border-y border-[#F8F1E8]/15 py-3 lg:grid-cols-4">
          {projectDetails.map((item, index) => (
            <div
              key={item.label}
              className={`flex items-center gap-3 px-2 py-3 sm:px-5 ${
                index > 0 ? "lg:border-l lg:border-[#F8F1E8]/15" : ""
              }`}
            >
              <span className="h-6 w-6 shrink-0 text-[#F15C24]">
                {icons[item.icon]}
              </span>

              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#F8F1E8]">
                  {item.label}
                </p>
                <p className="mt-0.5 text-[0.7rem] leading-relaxed text-[#F8F1E8]/70 sm:text-xs">
                  {item.value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
