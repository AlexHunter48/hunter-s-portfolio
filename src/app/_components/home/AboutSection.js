import Image from "next/image";
import Link from "next/link";

function UnderstandIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className="h-10 w-10 sm:h-11 sm:w-11"
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="10" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="30" cy="18" r="10" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="24" cy="29" r="10" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

function BuildIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className="h-10 w-10 sm:h-11 sm:w-11"
      aria-hidden="true"
    >
      <path
        d="M24 3.5L41 13.2V33L24 43L7 33V13.2L24 3.5Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 13.5L24 23L40.5 13.5M24 23V42.5"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function RefineIcon() {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className="h-10 w-10 sm:h-11 sm:w-11"
      aria-hidden="true"
    >
      <path
        d="M3 13C9 13 9 7 15 7C21 7 21 13 27 13C33 13 33 7 39 7C42 7 44 9 45 10"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M3 24C9 24 9 18 15 18C21 18 21 24 27 24C33 24 33 18 39 18C42 18 44 20 45 21"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M3 35C9 35 9 29 15 29C21 29 21 35 27 35C33 35 33 29 39 29C42 29 44 31 45 32"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

const principles = [
  {
    title: "Understand",
    description: "I start with the real problem, not just the solution.",
    Icon: UnderstandIcon,
  },
  {
    title: "Build",
    description: "I design and develop practical, scalable systems.",
    Icon: BuildIcon,
  },
  {
    title: "Refine",
    description: "I iterate, improve and obsess over the details.",
    Icon: RefineIcon,
  },
];
export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative mt-20 border-b border-[#8D6748]/20 bg-transparent py-14 sm:py-16 xl:py-[26px]"
    >
      {/* Same container and side padding as Header, Hero and SelectedWork */}
      <div className="mx-auto w-full max-w-[1920px] px-6 sm:px-8 md:px-12 xl:px-[6.2vw]">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-[1.08fr_0.98fr_1.12fr]">
          {/* Courtyard photograph */}
          <div className="relative aspect-[4/3] overflow-hidden sm:aspect-[16/9] md:col-span-2 md:aspect-[2.3/1] xl:col-span-1 xl:aspect-auto xl:min-h-[320px]">
            <Image
              src="/about-courtyard.webp"
              alt="A sunlit courtyard with an olive tree, terracotta vessel and sculptural architecture"
              fill
              sizes="(max-width: 1279px) 100vw, 34vw"
              className="object-cover object-center transition-transform duration-1000 hover:scale-[1.025]"
            />

            {/* Subtle image treatment */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#100C0A]/10 to-transparent" />
          </div>

          {/* About introduction */}
          <div className="flex flex-col justify-center py-10 md:py-10 md:pr-8 xl:px-10 xl:py-9">
            <div className="mb-5 flex items-center gap-3">
              <span className="text-[9px] font-medium uppercase tracking-[0.24em] text-[#E0D4C7]">
                About
              </span>

              <span className="h-px w-10 bg-[#806044]/70" />
            </div>

            <h2
              id="about-heading"
              className="max-w-[350px] font-serif text-[clamp(28px,8vw,38px)] leading-[1.08] tracking-[-0.045em] text-[#F4EADF] md:text-[clamp(26px,3.6vw,36px)] xl:text-[clamp(28px,2.2vw,34px)]"
            >
              A builder, a thinker,
              <br /> and a problem solver.
            </h2>

            <p className="mt-5 max-w-[360px] text-[13px] leading-[1.75] text-[#C3B7AA] sm:text-[14px] xl:text-[13px] 2xl:text-[14px]">
              I'm a software engineer who enjoys turning complex ideas into
              simple, useful products. I care about design, systems and the
              human problems behind the code.
            </p>

            <Link
              href="/about"
              className="group mt-4 inline-flex w-fit items-center gap-2 py-2 text-[11px] text-[#F1E6D9] transition-colors duration-300 hover:text-[#E69A60]"
            >
              More About Me
              <svg
                viewBox="0 0 20 20"
                fill="none"
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                aria-hidden="true"
              >
                <path
                  d="M5 15L15 5M6 5H15V14"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          {/* My approach (with its divider) */}
          <div className="relative flex flex-col justify-center pt-10 md:py-10 md:pl-10 xl:py-9 xl:pl-10 xl:pr-8">
            <div className="absolute left-0 right-0 top-0 h-px bg-[#806044]/35 md:bottom-[10%] md:left-0 md:right-auto md:top-[10%] md:h-auto md:w-px" />

            <div className="mb-7 flex items-center gap-3 xl:mb-6">
              <span className="text-[9px] font-medium uppercase tracking-[0.24em] text-[#E0D4C7]">
                My Approach
              </span>
            </div>

            <div className="space-y-7 sm:space-y-8 xl:space-y-6">
              {principles.map(({ title, description, Icon }, index) => (
                <div
                  key={title}
                  className="group flex items-center gap-5 sm:gap-6"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center transition-colors duration-300 ${
                      index === 0
                        ? "text-[#DCA16F]"
                        : "text-[#E5D8C8]/90 group-hover:text-[#DCA16F]"
                    }`}
                  >
                    <Icon />
                  </div>

                  <div>
                    <h3 className="text-[14px] font-medium tracking-[-0.02em] text-[#F2E9DF]">
                      {title}
                    </h3>

                    <p className="mt-1 max-w-[280px] text-xs leading-[1.65] text-[#BDB0A3]">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
