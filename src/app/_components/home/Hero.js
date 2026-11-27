import Link from "next/link";
import { ArrowUpRight, Asterisk, Code, Layers } from "lucide-react";

const services = [
  {
    icon: Code,
    title: "Web Applications",
    text: "Full-stack, scalable products.",
  },
  {
    icon: Layers,
    title: "Product Design",
    text: "Thoughtful, user-centered design.",
  },
  {
    icon: Asterisk,
    title: "Creative Development",
    text: "Interactive and experimental web.",
  },
];

export default function Hero() {
  return (
    <section className="relative z-10 flex flex-1 flex-col justify-between px-6 pb-10 pt-[11svh] md:px-12 md:pb-12 xl:px-[6.2vw] ">
      <div>
        {/* Eyebrow */}
        <div className="flex items-center gap-5">
          <span className="h-px w-14 bg-[#F8F1E8]/30" />
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#F8F1E8]/80">
            Software Engineer <span className="mx-2 text-[#F8F1E8]/50">/</span>{" "}
            Creative Developer
          </p>
        </div>

        {/* Headline */}
        <h1 className="mt-8 font-display text-[clamp(3.25rem,min(7.2vw,15svh),8.5rem)] font-normal leading-[0.92] tracking-[-0.03em] text-[#F8F1E8]">
          Independent
          <br />
          Problem Solver.
        </h1>

        {/* Supporting statement */}
        <div className="mt-9 flex items-center gap-6">
          <span className="h-[2px] w-24 shrink-0 bg-[#F15C24]" />
          <p className="text-xs font-medium uppercase leading-relaxed tracking-[0.2em] text-[#F8F1E8] md:text-sm">
            Building digital
            <br />
            experiences that matter.
          </p>
        </div>

        {/* Faint accent line */}
        <span className="mt-5 block h-px w-16 bg-gradient-to-r from-[#F8F1E8]/30 to-transparent" />

        {/* Buttons */}
        <div className="mt-8 flex items-center gap-9">
          <Link
            href="#work"
            className="inline-flex h-12 items-center gap-2 rounded-full bg-[#F8F1E8] px-7 text-sm font-medium text-[#100C0A] transition-colors hover:bg-white"
          >
            View Work
            <ArrowUpRight size={15} strokeWidth={2} />
          </Link>
          <Link
            href="#about"
            className="text-sm font-medium text-[#F8F1E8] transition-opacity hover:opacity-70"
          >
            About Me
          </Link>
        </div>
      </div>

      <ul className="mt-16 grid grid-cols-1 gap-6 md:ml-auto md:w-[96%] md:grid-cols-3 md:gap-0">
        {services.map(({ icon: Icon, title, text }, i) => (
          <li
            key={title}
            className={`flex items-center justify-center gap-5 px-6 ${
              i > 0 ? "md:border-l md:border-[#F8F1E8]/20" : ""
            }`}
          >
            <Icon
              size={20}
              strokeWidth={1.25}
              className="shrink-0 text-[#F8F1E8]/90"
            />
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#F8F1E8]">
                {title}
              </p>
              <p className="mt-1 text-[0.8rem] text-[#F8F1E8]/65">{text}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-[3.9vw] hidden flex-col items-center gap-4 md:flex">
        <span className="rotate-180 text-[0.6rem] uppercase tracking-[0.3em] text-[#F8F1E8]/70 [writing-mode:vertical-rl]">
          Scroll
        </span>
        <span className="h-12 w-px bg-gradient-to-b from-[#F15C24] to-transparent" />
      </div>
    </section>
  );
}
