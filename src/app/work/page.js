import Link from "next/link";
import Header from "../_components/shared/Header";

const projects = [
  {
    number: "01",
    name: "MyHome",
    description:
      "A property marketplace connecting owners directly with buyers and renters.",
    technologies: ["React", "Tailwind CSS", "Supabase"],
    href: "/work/myhome",
  },
  {
    number: "02",
    name: "Evently",
    description:
      "An event discovery and ticketing platform bringing people and experiences together.",
    technologies: ["Node.js", "Express", "MongoDB"],
    href: "/work/evently",
  },
  {
    number: "03",
    name: "Finora",
    description:
      "A personal finance platform for managing expenses, subscriptions and financial habits.",
    technologies: ["React", "Tailwind CSS", "Supabase"],
    href: "/work/finora",
  },
];

export default function WorkPage() {
  return (
    <main className="min-h-screen bg-[#160F0A] text-[#F8F1E8]">
      <Header />
      <section className="mx-auto max-w-[1440px] px-6 pb-24 pt-28 sm:px-10 lg:px-16 lg:pb-32 lg:pt-36">
        <div className="mb-20 max-w-3xl sm:mb-24">
          <div className="mb-7 flex items-center gap-4">
            <span className="h-px w-10 bg-[#F15C24]" />

            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-[#F15C24] sm:text-xs">
              Selected Work
            </span>
          </div>

          <h1 className="font-serif text-[clamp(3.5rem,8vw,7rem)] leading-[0.95] tracking-[-0.055em]">
            Things I&apos;ve{" "}
            <span className="italic text-[#F15C24]">built.</span>
          </h1>

          <p className="mt-7 max-w-xl text-sm leading-[1.9] text-[#B9ADA3] sm:text-base">
            A collection of ideas explored, problems approached and products
            brought to life.
          </p>
        </div>

        <div>
          <div className="mb-5 hidden grid-cols-[80px_1.1fr_1.4fr_150px] px-5 text-[10px] uppercase tracking-[0.2em] text-[#8F8177] md:grid">
            <span>No.</span>
            <span>Project</span>
            <span>About</span>
            <span className="text-right">Explore</span>
          </div>

          <div className="border-t border-[#6F5545]/50">
            {projects.map((project) => (
              <Link
                key={project.number}
                href={project.href}
                className="group relative block border-b border-[#6F5545]/50 px-3 py-9 transition-colors duration-300 hover:bg-[#211710]/70 sm:px-5 sm:py-11 lg:py-12"
              >
                <div className="grid items-center gap-5 md:grid-cols-[80px_1.1fr_1.4fr_150px]">
                  <span className="font-serif text-xl text-[#F15C24]">
                    {project.number}
                  </span>

                  <h2 className="font-serif text-4xl tracking-[-0.04em] transition-colors duration-300 group-hover:text-[#F15C24] sm:text-5xl lg:text-[4rem]">
                    {project.name}
                  </h2>

                  <div className="max-w-xl">
                    <p className="text-sm leading-[1.8] text-[#C6B9AE] sm:text-base">
                      {project.description}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-[9px] font-medium uppercase tracking-[0.17em] text-[#8F8177] sm:text-[10px]">
                      {project.technologies.map((technology, index) => (
                        <span
                          key={technology}
                          className="flex items-center gap-3"
                        >
                          {technology}
                          {index !== project.technologies.length - 1 && (
                            <span className="text-[#F15C24]">/</span>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-2 flex items-center justify-between text-sm font-medium text-[#F15C24] md:mt-0 md:justify-end">
                    <span className="md:hidden">Explore project</span>

                    <span className="flex items-center gap-2">
                      <span>View project</span>

                      <span className="inline-block text-lg transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1">
                        ↗
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 text-[10px] uppercase tracking-[0.2em] text-[#8F8177] sm:flex-row sm:items-center sm:justify-between">
          <span>Independent projects & explorations</span>
          <span>
            More to come<span className="text-[#F15C24]">.</span>
          </span>
        </div>
      </section>
    </main>
  );
}
