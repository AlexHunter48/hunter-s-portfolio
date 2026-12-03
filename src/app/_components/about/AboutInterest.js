const interests = [
  {
    number: "01",
    title: "Chess",
    description: "Strategy, patience and thinking several moves ahead.",
  },
  {
    number: "02",
    title: "Philosophy",
    description: "Questioning assumptions and exploring new perspectives.",
  },
  {
    number: "03",
    title: "Football",
    description: "Competition, teamwork and the beautiful game.",
  },
  {
    number: "04",
    title: "Business",
    description: "Understanding people, markets and valuable ideas.",
  },
];

export default function AboutInterests() {
  return (
    <section className="border-y border-white/[0.07] bg-[#15100D]">
      {/* Same container and side padding as the header and every other section */}
      <div className="mx-auto w-full max-w-[1920px] px-6 py-16 sm:px-8 sm:py-20 md:px-12 lg:py-28 xl:px-[6.2vw]">
        <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-14 lg:flex-row lg:items-end">
          <div>
            <span className="text-[10px] uppercase tracking-[0.3em] text-[#F15C24]">
              03 / Beyond the screen
            </span>

            <h2 className="mt-5 font-serif text-[clamp(2.25rem,12vw,3rem)] sm:text-6xl">
              Things I enjoy.
            </h2>
          </div>

          <p className="max-w-sm text-[15px] leading-[1.8] text-[#94877D] sm:text-sm">
            Technology is only one part of what makes me curious. These are some
            of the things that keep my mind moving.
          </p>
        </div>

        <div className="grid grid-cols-1 border-l border-t border-white/10 sm:grid-cols-2 xl:grid-cols-4">
          {interests.map((interest) => (
            <div
              key={interest.number}
              className="group border-b border-r border-white/10 p-7 transition-colors duration-300 hover:bg-[#201711] sm:p-9"
            >
              <span className="text-xs tracking-widest text-[#F15C24]">
                {interest.number}
              </span>

              <h3 className="mt-12 font-serif text-3xl transition-colors group-hover:text-[#F15C24]">
                {interest.title}
              </h3>

              <p className="mt-4 text-sm leading-[1.8] text-[#9F9288]">
                {interest.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
