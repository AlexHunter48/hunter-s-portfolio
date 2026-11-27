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
    <section
      className="
        relative z-10 flex flex-1 flex-col justify-between
        px-6 pb-12 pt-[clamp(5rem,11svh,8rem)]
        sm:px-8
        md:min-h-[calc(100svh-5rem)] md:px-12 md:pb-12
        xl:px-[6.2vw]
      "
    >
      {/* Main Hero Content */}
      <div className="w-full">
        {/* Eyebrow */}
        <div className="flex items-center gap-4 sm:gap-5">
          <span className="h-px w-9 shrink-0 bg-[#F8F1E8]/30 sm:w-14" />

          <p className="text-[0.62rem] font-medium uppercase tracking-[0.16em] text-[#F8F1E8]/80 sm:text-xs sm:tracking-[0.2em]">
            Software Engineer
            <span className="mx-2 text-[#F8F1E8]/40">/</span>
            Creative Developer
          </p>
        </div>

        {/* Headline */}
        <h1
          className="
            mt-8 max-w-[1000px]
            font-display font-normal
            text-[clamp(3.5rem,12vw,5rem)]
            leading-[0.91] tracking-[-0.045em]
            text-[#F8F1E8]
            sm:mt-10 sm:text-[clamp(4.5rem,9vw,6.5rem)]
            md:text-[clamp(5rem,min(7.2vw,15svh),8.5rem)]
            md:leading-[0.92] md:tracking-[-0.03em]
          "
        >
          Independent
          <br />
          Problem Solver.
        </h1>

        {/* Supporting Statement */}
        <div className="mt-8 flex items-center gap-4 sm:mt-9 sm:gap-6">
          <span className="h-[2px] w-12 shrink-0 bg-[#F15C24] sm:w-24" />

          <p className="text-[0.65rem] font-medium uppercase leading-[1.7] tracking-[0.16em] text-[#F8F1E8] sm:text-sm sm:tracking-[0.2em]">
            Building digital
            <br />
            experiences that matter.
          </p>
        </div>

        {/* Accent Line */}
        <span className="mt-5 block h-px w-14 bg-gradient-to-r from-[#F8F1E8]/30 to-transparent sm:w-16" />

        {/* Actions */}
        <div className="mt-8 flex items-center gap-7 sm:mt-9 sm:gap-9">
          <Link
            href="#work"
            className="
              inline-flex h-11 items-center gap-2 rounded-full
              bg-[#F8F1E8] px-6
              text-xs font-medium text-[#100C0A]
              transition-colors duration-300
              hover:bg-white
              sm:h-12 sm:px-7 sm:text-sm
            "
          >
            View Work
            <ArrowUpRight size={15} strokeWidth={2} />
          </Link>

          <Link
            href="#about"
            className="
              text-xs font-medium text-[#F8F1E8]
              transition-opacity duration-300
              hover:opacity-60
              sm:text-sm
            "
          >
            About Me
          </Link>
        </div>
      </div>

      {/* Services */}
      <ul
        className="
          mt-20 grid w-full grid-cols-1
          border-t border-[#F8F1E8]/15
          md:mt-16 md:ml-auto md:w-[96%]
          md:grid-cols-3 md:border-t-0
        "
      >
        {services.map(({ icon: Icon, title, text }, i) => (
          <li
            key={title}
            className={`
              flex items-center gap-5
              border-b border-[#F8F1E8]/15
              py-5
              md:justify-center md:border-b-0 md:px-5 md:py-0
              lg:gap-5 lg:px-6
              ${i > 0 ? "md:border-l md:border-[#F8F1E8]/20" : ""}
            `}
          >
            <Icon
              size={19}
              strokeWidth={1.25}
              className="shrink-0 text-[#F8F1E8]/90 sm:size-5"
            />

            <div>
              <p className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-[#F8F1E8] sm:text-xs">
                {title}
              </p>

              <p className="mt-1 text-[0.78rem] leading-relaxed text-[#F8F1E8]/65 sm:text-[0.8rem]">
                {text}
              </p>
            </div>
          </li>
        ))}
      </ul>

      {/* Scroll Indicator — Desktop */}
      <div className="absolute bottom-12 left-[3.9vw] hidden flex-col items-center gap-4 md:flex">
        <span className="rotate-180 text-[0.6rem] uppercase tracking-[0.3em] text-[#F8F1E8]/70 [writing-mode:vertical-rl]">
          Scroll
        </span>

        <span className="h-12 w-px bg-gradient-to-b from-[#F15C24] to-transparent" />
      </div>
    </section>
  );
}
