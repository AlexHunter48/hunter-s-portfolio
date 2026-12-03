import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function AboutHero() {
  return (
    <section className="relative">
      {/* Same container and side padding as the header and every other section */}
      <div className="mx-auto grid w-full max-w-[1920px] items-center gap-10 px-6 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-12 md:grid-cols-2 md:px-12 lg:gap-16 lg:pb-28 lg:pt-14 xl:gap-20 xl:px-[6.2vw]">
        {/* Text: second on phones, left on tablets and up */}
        <div className="relative z-10 order-2 md:order-1">
          <div className="mb-6 flex items-center gap-3 md:mb-8">
            <span className="h-px w-10 shrink-0 bg-[#F15C24]" />
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#C58A60]">
              A little about me
            </span>
          </div>

          <h1 className="font-serif text-[clamp(2.25rem,12vw,3rem)] leading-[1.05] tracking-tight sm:text-6xl md:text-[clamp(2.5rem,5.4vw,3.25rem)] lg:text-[clamp(3rem,5.3vw,4.75rem)]">
            More than
            <br />
            just writing
            <br />
            <span className="text-[#F15C24]">code.</span>
          </h1>

          <p className="mt-7 max-w-xl text-[15px] leading-[1.8] text-[#C4B9AF] sm:text-base md:mt-9 lg:text-lg lg:leading-[1.9]">
            Hi, I'm Alex. I'm a software engineer with a keen interest in
            technology, product development and the possibilities that come with
            building digital products. I'm always looking to expand my
            knowledge, explore new ideas and take on challenges that push me
            beyond what I already know.
          </p>

          <div className="mt-8 flex flex-wrap gap-4 md:mt-10">
            <Link
              href="/work"
              className="group inline-flex items-center gap-3 rounded-full bg-[#F15C24] px-7 py-4 text-sm font-semibold text-[#160D08] transition-all duration-300 hover:-translate-y-1 hover:bg-[#FF713E]"
            >
              View works
              <ArrowUpRight
                size={17}
                className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-full border border-[#75665B]/60 px-7 py-4 text-sm text-[#F8F1E8] transition-all duration-300 hover:-translate-y-1 hover:border-[#F15C24] hover:text-[#F15C24]"
            >
              Contact
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-4 md:mt-12">
            <span className="h-px w-10 shrink-0 bg-[#F15C24]" />
            <span className="text-[11px] uppercase tracking-[0.25em] text-[#8F8176] md:text-[10px]">
              Curiosity is where it begins.
            </span>
          </div>
        </div>

        {/* Photo: first on phones, right on tablets and up */}
        <div className="relative order-1 mx-auto w-full max-w-[480px] md:order-2 md:mx-0 md:ml-auto md:max-w-none md:w-[min(100%,540px,max(240px,calc((100svh_-_175px)_*_0.644)))]">
          <div className="pointer-events-none absolute -right-4 -top-8 h-48 w-48 rounded-full bg-[#F15C24]/10 blur-[100px] sm:-right-8" />

          <div className="relative aspect-[1019/1582] w-full overflow-hidden border border-[#6F5140]/30 bg-[#17110E]">
            <Image
              src="/alex-about.webp"
              alt="Alex Hunter"
              fill
              priority
              sizes="(max-width: 767px) 90vw, 42vw"
              className="object-contain"
            />
          </div>

          <span className="absolute -bottom-4 -left-4 h-12 w-12 border-b border-l border-[#F15C24]/60" />

          <span className="absolute -right-4 -top-4 h-12 w-12 border-r border-t border-[#F15C24]/60" />
        </div>
      </div>
    </section>
  );
}
