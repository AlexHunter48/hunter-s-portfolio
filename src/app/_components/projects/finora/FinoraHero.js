import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Wallet, Layers3, Code2, Bell } from "lucide-react";

const projectDetails = [
  {
    label: "Product",
    value: "Personal Finance Platform",
    icon: "product",
  },
  {
    label: "Focus",
    value: "Expenses & Subscriptions",
    icon: "focus",
  },
  {
    label: "Backend",
    value: "Node.js & MongoDB",
    icon: "backend",
  },
  {
    label: "Core Feature",
    value: "Finora Watchdog",
    icon: "feature",
  },
];

const icons = {
  product: <Wallet size={23} strokeWidth={1.8} />,
  focus: <Layers3 size={23} strokeWidth={1.8} />,
  backend: <Code2 size={23} strokeWidth={1.8} />,
  feature: <Bell size={23} strokeWidth={1.8} />,
};
export default function FinoraHero() {
  return (
    <section className="relative">
      {/* Same container and side padding as the header and every other page */}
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
              Finora
            </p>

            <h1 className="max-w-[540px] font-display text-[clamp(3.2rem,5.2vw,5.8rem)] leading-[0.91] tracking-[-0.055em] text-[#F8F1E8]">
              Your money.
              <br />
              <span className="text-[#F15C24]">Finally</span>
              <br />
              accounted for.
            </h1>

            <p className="mt-5 max-w-[440px] text-[15px] leading-[1.65] text-[#F8F1E8]/80 sm:text-sm">
              Finora is a personal finance platform that helps users track their
              spending, manage subscriptions and stay in control of their money.
              It brings everyday financial activity into one clearer, more
              manageable experience.
            </p>

            <div className="mt-6 flex flex-wrap gap-4">
              <a
                href="YOUR_FINORA_LIVE_URL"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F15C24] px-6 py-3.5 text-xs font-semibold text-[#160F0A] transition-colors hover:bg-[#D94D1B] sm:py-3"
              >
                Visit Live
                <ArrowUpRight size={14} />
              </a>

              <a
                href="YOUR_FINORA_GITHUB_URL"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F8F1E8]/40 px-6 py-3.5 text-xs font-semibold text-[#F8F1E8] transition-colors hover:border-[#C58A60] hover:text-[#C58A60] sm:py-3"
              >
                View Code
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          <div className="relative -mx-3 flex items-center justify-center sm:mx-0 lg:min-h-[390px]">
            {/* Box matches the image's own shape on small screens, desktop keeps your original */}
            <div className="relative aspect-[2.3/1] w-full max-w-[680px] lg:aspect-[1.45/1]">
              <Image
                src="/finora-hero2.webp"
                alt="A woman using her phone with a Finora subscription renewal notification"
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
              <span className="shrink-0 text-[#F15C24]">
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
