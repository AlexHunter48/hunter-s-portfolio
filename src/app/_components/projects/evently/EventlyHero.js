import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const projectDetails = [
  {
    label: "Project",
    value: "Event Discovery & Ticketing",
    icon: "layers",
  },
  {
    label: "Contribution",
    value: "Backend Development",
    icon: "server",
  },
  {
    label: "Focus",
    value: "Authentication & User Management",
    icon: "users",
  },
  {
    label: "Database",
    value: "MongoDB",
    icon: "database",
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

  server: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <rect x="3" y="3" width="18" height="7" rx="1.5" />
      <rect x="3" y="14" width="18" height="7" rx="1.5" />
      <path d="M7 6.5h.01M7 17.5h.01M11 6.5h6M11 17.5h6" />
    </svg>
  ),

  users: (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM16 13c-2.3 0-6 1.15-6 3.5V20h12v-3.5c0-2.35-3.7-3.5-6-3.5ZM8 14c-2.67 0-8 1.34-8 4v2h8v-3.5c0-.9.35-1.72 1-2.4-.35-.06-.68-.1-1-.1Z" />
    </svg>
  ),

  database: (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
    >
      <ellipse cx="12" cy="5" rx="9" ry="3" />
      <path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5" />
      <path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3" />
    </svg>
  ),
};

export default function EventlyHero() {
  return (
    <section className="relative px-6 pb-0 pt-8 sm:px-10 lg:px-[7%]">
      <div className="mx-auto max-w-[1440px]">
        <Link
          href="/#work"
          className="mb-9 inline-flex items-center gap-2 text-xs text-[#F8F1E8]/80 transition-colors hover:text-[#C58A60]"
        >
          <span aria-hidden="true">←</span>
          All projects
        </Link>

        <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-4">
          <div className="relative z-10">
            <p className="mb-3 flex items-center gap-2 text-[0.65rem] font-medium uppercase tracking-[0.16em] text-[#F8F1E8]">
              <span className="h-[3px] w-5 bg-[#F15C24]" />
              Evently
            </p>

            <h1 className="max-w-[540px] font-display text-[clamp(3.2rem,5.2vw,5.8rem)] leading-[0.91] tracking-[-0.055em] text-[#F8F1E8]">
              Building the foundation for{" "}
              <span className="text-[#F15C24]">connected experiences.</span>
            </h1>

            <p className="mt-5 max-w-[440px] text-sm leading-[1.65] text-[#F8F1E8]/80">
              Evently is an event discovery and ticketing platform that connects
              guests with experiences and gives organizers the tools to manage
              their events. I contributed to the backend, focusing on
              authentication and user management.
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href="YOUR_EVENTLY_GITHUB_URL"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F15C24] px-6 py-3 text-xs font-semibold text-[#160F0A] transition-colors hover:bg-[#D94D1B]"
              >
                View Code
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Project visual */}
          <div className="relative -mx-3 flex min-h-[260px] items-center justify-center sm:mx-0 lg:min-h-[390px]">
            <div className="relative aspect-[1.45/1] w-full max-w-[680px]">
              <Image
                src="/evently-hero.webp"
                alt="Evently event discovery platform"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 60vw"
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

                <p className="mt-0.5 text-[0.65rem] leading-relaxed text-[#F8F1E8]/70 sm:text-xs">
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
