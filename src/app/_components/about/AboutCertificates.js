import { ArrowUpRight, Award } from "lucide-react";

export default function AboutCertificates() {
  return (
    <section className="border-t border-white/10">
      {/* Same container and side padding as the header and every other section */}
      <div className="mx-auto w-full max-w-[1920px] px-6 py-16 sm:px-8 sm:py-24 md:px-12 lg:py-28 xl:px-[6.2vw]">
        <div className="mb-10 sm:mb-12">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#F15C24]">
            05 / Learning & growth
          </span>

          <h2 className="mt-5 font-serif text-[clamp(2.25rem,12.3vw,3rem)] sm:text-6xl">
            Certifications.
          </h2>

          <p className="mt-5 max-w-lg text-[15px] leading-[1.8] text-[#A99D93] sm:text-sm">
            Always learning, always improving. A few milestones along the way.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {[1, 2].map((item) => (
            <div
              key={item}
              className="flex min-h-[180px] items-center justify-between border border-dashed border-[#75665B]/50 p-7 transition-colors hover:border-[#F15C24]/60 sm:p-9"
            >
              <div>
                <Award size={23} className="text-[#F15C24]" />

                <p className="mt-6 text-sm text-[#C4B9AF]">
                  Certificate coming soon
                </p>

                <p className="mt-2 text-[13px] text-[#75665B] sm:text-xs">
                  A new learning milestone.
                </p>
              </div>

              <span className="text-xs text-[#75665B]">0{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
