import Image from "next/image";
import { Check } from "lucide-react";

import { SiReact, SiTailwindcss, SiSupabase, SiLeaflet } from "react-icons/si";

const discoveryFeatures = [
  "Advanced search and filters",
  "Rich property cards with images",
  "Verified property owners",
  "Multiple property types",
];

const locationFeatures = [
  "Map-based property discovery",
  "Flood-risk insights",
  "Nearby amenities and landmarks",
  "A more informed property search",
];

const communicationFeatures = [
  "Real-time chat powered by Supabase",
  "Property-linked conversations",
  "Direct communication between users",
];

const technologies = [
  {
    name: "React",
    icon: SiReact,
    color: "#61DAFB",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "#06B6D4",
  },
  {
    name: "Supabase",
    icon: SiSupabase,
    color: "#3ECF8E",
  },
  {
    name: "Leaflet",
    icon: SiLeaflet,
    color: "#199900",
  },
];

function SectionHeading({ children }) {
  return (
    <div className="mb-3 flex items-center gap-3">
      <span className="h-[3px] w-6 shrink-0 bg-[#F15C24]" />
      <h2 className="font-display text-[1.65rem] leading-none tracking-[-0.035em] text-[#F8F1E8] sm:text-[2rem]">
        {children}
      </h2>
    </div>
  );
}

function FeatureList({ items }) {
  return (
    <ul className="mt-5 space-y-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-3 text-xs leading-relaxed text-[#F8F1E8]/85 sm:text-sm"
        >
          <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-[#F15C24] text-[#160F0A]">
            <Check size={12} strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function ProjectImage({ src, alt, className = "" }) {
  return (
    <div className="relative flex w-full items-center justify-center overflow-hidden rounded-xl">
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={900}
        className="h-auto w-full object-contain object-center"
        sizes="(max-width: 768px) 100vw, 50vw"
      />
    </div>
  );
}

export default function ProjectOverview() {
  return (
    <section className="relative px-6 sm:px-10 lg:px-[7%]">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid items-center gap-7 border-b border-[#F8F1E8]/15 py-6 md:grid-cols-[1fr_0.8fr_1fr] md:gap-7">
          <div>
            <SectionHeading>The opportunity</SectionHeading>

            <p className="text-xs leading-[1.7] text-[#F8F1E8]/85 sm:text-sm">
              Finding the right property can be unnecessarily complicated.
              Fragmented listings, limited information and reliance on
              intermediaries often make the process difficult for both property
              seekers and owners.
            </p>
          </div>

          <ProjectImage
            src="/opportunity.webp"
            alt="Contemporary residential property"
            className="aspect-[1.65/1]"
          />

          <div>
            <SectionHeading>The solution</SectionHeading>

            <p className="text-xs leading-[1.7] text-[#F8F1E8]/85 sm:text-sm">
              MyHome brings property discovery, listing management and direct
              communication into one cohesive platform, giving users the tools
              to explore properties, make informed decisions and connect with
              owners.
            </p>
          </div>
        </div>

        <div className="grid items-center gap-7 border-b border-[#F8F1E8]/15 py-6 lg:grid-cols-[0.48fr_1.52fr] lg:gap-10">
          <div>
            <SectionHeading>Property discovery</SectionHeading>

            <p className="text-xs leading-[1.7] text-[#F8F1E8]/80 sm:text-sm">
              A clean, intuitive browsing experience that helps users find the
              right property faster, with powerful search, filters and verified
              listings.
            </p>

            <FeatureList items={discoveryFeatures} />
          </div>

          <ProjectImage
            src="/property-discovery.webp"
            alt="MyHome property listings and search interface"
            className="aspect-[1.65/1]"
          />
        </div>

        <div className="grid items-center gap-7 border-b border-[#F8F1E8]/15 py-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <ProjectImage
            src="/location-map.webp"
            alt="MyHome interactive property map"
            className="aspect-[1.65/1]"
          />

          <div>
            <SectionHeading>Location intelligence</SectionHeading>

            <p className="text-xs leading-[1.7] text-[#F8F1E8]/80 sm:text-sm">
              An interactive map and location insights that help users explore
              properties in context and make more informed decisions.
            </p>

            <FeatureList items={locationFeatures} />
          </div>
        </div>

        <div className="grid items-center gap-7 border-b border-[#F8F1E8]/15 py-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          <div>
            <SectionHeading>Real-time communication</SectionHeading>

            <p className="text-xs leading-[1.7] text-[#F8F1E8]/80 sm:text-sm">
              A built-in messaging experience that allows interested buyers and
              renters to connect directly with property owners, ask questions
              and move forward with enquiries.
            </p>

            <FeatureList items={communicationFeatures} />
          </div>

          <ProjectImage
            src="/messaging.webp"
            alt="MyHome messaging interface showing a conversation between a property seeker and an owner"
            className="aspect-[1.65/1]"
          />
        </div>

        <div className="grid gap-8 py-7 md:grid-cols-[1fr_1fr] md:gap-10">
          <div>
            <SectionHeading>Tech stack</SectionHeading>

            <div className="grid grid-cols-2 gap-3">
              {technologies.map((tech) => {
                const Icon = tech.icon;

                return (
                  <div
                    key={tech.name}
                    className="flex items-center gap-3 rounded-lg border border-white/[0.08] bg-white/[0.025] px-4 py-4 transition-all duration-300 hover:border-[#F15C24]/30 hover:bg-white/[0.045]"
                  >
                    <Icon size={23} color={tech.color} className="shrink-0" />

                    <span className="text-sm font-medium text-[#E9DED3]">
                      {tech.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border-t border-[#F8F1E8]/15 pt-7 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            <SectionHeading>The impact</SectionHeading>

            <p className="mt-4 max-w-[510px] text-xs leading-[1.8] text-[#F8F1E8]/80 sm:text-sm">
              A functional, user-focused property marketplace that brings
              together property discovery, location intelligence and direct
              communication in one seamless experience.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
