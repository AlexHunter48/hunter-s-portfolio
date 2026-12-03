import Image from "next/image";
import Link from "next/link";
import { projects } from "./projects";

function ArrowUpRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="h-[15px] w-[15px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    >
      <path
        d="M7 17L17 7M7 7H17V17"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function ProjectCard({ project, index }) {
  const featured = index === 0;

  return (
    <Link
      href={project.href}
      aria-label={`View ${project.title} project`}
      className={`group relative block overflow-hidden rounded-[10px] border border-[#8D6748]/25 bg-[#21160F] outline-none transition-colors duration-300 hover:border-[#C47A42]/60 focus-visible:ring-2 focus-visible:ring-[#C47A42] focus-visible:ring-offset-4 focus-visible:ring-offset-[#100C0A] ${
        featured ? "sm:col-span-2 lg:col-span-1" : ""
      }`}
    >
      {/* Project image */}
      <div
        className={`relative aspect-[1.85/1] overflow-hidden lg:aspect-[2.15/1] ${
          featured ? "sm:aspect-[2.6/1]" : "sm:aspect-[2.1/1]"
        }`}
      >
        <Image
          src={project.image}
          alt={`${project.title} project preview`}
          fill
          priority={index === 0}
          sizes={
            featured
              ? "(max-width: 1023px) 100vw, 33vw"
              : "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          }
          className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.045]"
        />

        {/* Stronger shade on small cards so the text stays readable */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#100A06]/95 via-[#100A06]/45 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-75 xl:via-[#100A06]/25" />

        <div className="absolute inset-0 bg-[#A65322]/[0.06] mix-blend-color" />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 sm:p-[17px]">
          <div className="min-w-0">
            <span className="mb-1.5 block text-[9px] font-medium uppercase tracking-[0.2em] text-[#E4A06C]">
              {project.category}
            </span>

            <h3 className="font-sans text-[17px] font-medium tracking-[-0.035em] text-[#F5EDE3] sm:text-[18px]">
              {project.title}
            </h3>

            <p className="mt-0.5 text-xs leading-relaxed text-[#E0D4C7]/85">
              {project.description}
            </p>
          </div>

          {/* Arrow */}
          <span className="mb-0.5 flex h-[31px] w-[31px] shrink-0 items-center justify-center rounded-full border border-[#F5EDE3]/65 text-[#F5EDE3] transition-all duration-300 group-hover:border-[#E18A4D] group-hover:bg-[#E18A4D] group-hover:text-[#160D08]">
            <ArrowUpRight />
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function SelectedWork() {
  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="relative border-t border-[#8D6748]/15 bg-transparent"
    >
      {/* Same container and side padding as the Header and Hero, so the left edges line up */}
      <div className="mx-auto w-full max-w-[1920px] px-6 py-12 sm:px-8 sm:py-14 md:px-12 xl:px-[6.2vw] xl:py-10">
        <div className="grid grid-cols-1 gap-8 xl:grid-cols-[0.78fr_3fr] xl:items-center xl:gap-9">
          <div className="flex flex-wrap items-start justify-between gap-x-5 gap-y-3 xl:block">
            <div>
              <span className="mb-3 block text-[9px] font-medium uppercase tracking-[0.24em] text-[#C47A42] xl:hidden">
                01 / Selected projects
              </span>

              <h2
                id="selected-work-heading"
                className="font-serif text-[34px] leading-none tracking-[-0.045em] text-[#F4EADF] sm:text-[39px] xl:text-[36px]"
              >
                Selected Work
              </h2>

              <p className="mt-4 max-w-[240px] text-pretty text-[13px] leading-[1.7] text-[#BDB0A3] sm:max-w-[300px] xl:max-w-[220px]">
                A few problems I've recently worked on.
              </p>

              <div className="mt-7 hidden h-px w-10 bg-[#806044]/60 xl:block" />
            </div>

            <Link
              href="/work"
              className="group -mr-2 mt-1 flex shrink-0 items-center gap-2 px-2 py-2 text-[11px] text-[#D6C7B7] transition-colors hover:text-[#E69A60] xl:hidden"
            >
              All projects
              <ArrowUpRight />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-[22px]">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>

        <div className="mt-5 hidden justify-end xl:flex">
          <Link
            href="/work"
            className="group flex items-center gap-2 text-[10px] text-[#BDB0A3] transition-colors hover:text-[#E69A60]"
          >
            View All Projects
            <ArrowUpRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
