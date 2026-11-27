export default function PerspectiveSection() {
  const principles = [
    {
      number: "01",
      title: "Understand the problem.",
      description:
        "Every meaningful solution begins with understanding the people, challenges and circumstances behind the problem.",
    },
    {
      number: "02",
      title: "Think beyond the obvious.",
      description:
        "I explore possibilities, question assumptions and look for better ways to approach complex challenges.",
    },
    {
      number: "03",
      title: "Build with intention.",
      description:
        "Technology is a means to an end. I focus on creating thoughtful, practical and reliable solutions that make a difference.",
    },
  ];

  return (
    <section
      id="perspective"
      className="relative z-10 border-y border-[#F8F1E8]/10 bg-[#160F0A]/65 px-6 py-24 backdrop-blur-[2px] sm:px-10 sm:py-28 lg:px-[7%] lg:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section introduction */}
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <div className="flex items-center gap-4">
              <span className="h-px w-9 bg-[#F15C24]" />

              <p className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-[#F8F1E8]/65">
                A way of thinking
              </p>
            </div>

            <h2 className="mt-8 max-w-[550px] font-display text-[clamp(3rem,6vw,5.5rem)] font-normal leading-[0.95] tracking-[-0.04em] text-[#F8F1E8]">
              The solution starts with{" "}
              <span className="text-[#C58A60]">the right question.</span>
            </h2>
          </div>

          <div className="flex flex-col justify-end lg:pb-2">
            <p className="max-w-[560px] text-base leading-[1.9] text-[#F8F1E8]/70 sm:text-lg">
              I believe good problem-solving goes beyond finding a technical
              answer. It means understanding what matters, seeing the bigger
              picture and creating something that genuinely serves a purpose.
            </p>

            <p className="mt-5 max-w-[520px] text-sm leading-[1.9] text-[#F8F1E8]/45">
              Software engineering gives me the tools to turn those ideas into
              something real.
            </p>
          </div>
        </div>

        {/* Principles */}
        <div className="mt-20 border-t border-[#F8F1E8]/15 sm:mt-24">
          {principles.map((principle) => (
            <div
              key={principle.number}
              className="grid gap-4 border-b border-[#F8F1E8]/15 py-8 sm:py-10 lg:grid-cols-[100px_1fr_1fr] lg:items-center lg:gap-8"
            >
              <span className="font-mono text-xs tracking-wider text-[#C58A60]">
                / {principle.number}
              </span>

              <h3 className="max-w-[420px] font-display text-2xl font-normal leading-tight text-[#F8F1E8] sm:text-3xl">
                {principle.title}
              </h3>

              <p className="max-w-[480px] text-sm leading-[1.85] text-[#F8F1E8]/60 sm:text-[0.9rem]">
                {principle.description}
              </p>
            </div>
          ))}
        </div>

        {/* Closing statement */}
        <div className="mt-12 flex items-center justify-between gap-6 sm:mt-16">
          <p className="max-w-[500px] font-display text-xl leading-relaxed text-[#F8F1E8]/75 sm:text-2xl">
            Technology matters most when it solves something that matters.
          </p>

          <span className="hidden h-px w-24 shrink-0 bg-[#C58A60]/50 sm:block lg:w-40" />
        </div>
      </div>
    </section>
  );
}
