import { Code2, Server, Brain } from "lucide-react";

const technologyGroups = [
  {
    title: "Frontend",
    description: "Crafting intuitive digital experiences.",
    icon: Code2,
    technologies: [
      "JavaScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Redux",
      "React Query",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Backend",
    description: "Building the systems behind products.",
    icon: Server,
    technologies: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "MongoDB",
      "Supabase",
      "REST APIs",
      "JWT",
    ],
  },
  {
    title: "AI & Tools",
    description: "Exploring modern development workflows.",
    icon: Brain,
    technologies: [
      "AI-assisted development",
      "OpenAI",
      "Git",
      "GitHub",
      "Postman",
      "Vercel",
      "Render",
    ],
  },
];

export default function AboutTechnologies() {
  return (
    <section className="mx-auto w-full max-w-[1920px] px-6 py-16 sm:px-8 sm:py-24 md:px-12 lg:py-32 xl:px-[6.2vw]">
      <div className="mb-10 max-w-2xl sm:mb-16">
        <span className="text-[10px] uppercase tracking-[0.3em] text-[#F15C24]">
          04 / The toolkit
        </span>

        <h2 className="mt-6 font-serif text-[clamp(1.9rem,10.2vw,3rem)] leading-tight sm:text-6xl">
          Tools I use to
          <br />
          <span className="text-[#F15C24]">bring ideas to life.</span>
        </h2>

        <p className="mt-6 text-[15px] leading-[1.9] text-[#A99D93] sm:text-base">
          Technologies are tools, not the identity. I choose what helps solve
          the problem and build the product properly.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        {technologyGroups.map((group, index) => {
          const Icon = group.icon;

          return (
            <div
              key={group.title}
              className="border border-white/10 bg-[#15100D] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#F15C24]/40 sm:p-9 lg:p-7 xl:p-9"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center border border-[#F15C24]/30 text-[#F15C24]">
                  <Icon size={20} strokeWidth={1.5} />
                </span>

                <span className="text-xs tracking-widest text-[#74665C]">
                  0{index + 1}
                </span>
              </div>

              <h3 className="mt-9 font-serif text-3xl">{group.title}</h3>

              <p className="mt-3 text-sm text-[#8F8176]">{group.description}</p>

              <div className="mt-8 flex flex-wrap gap-2">
                {group.technologies.map((technology) => (
                  <span
                    key={technology}
                    className="border border-white/10 px-3 py-2 text-xs text-[#C4B9AF] transition-colors hover:border-[#F15C24]/50 hover:text-[#F15C24]"
                  >
                    {technology}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
