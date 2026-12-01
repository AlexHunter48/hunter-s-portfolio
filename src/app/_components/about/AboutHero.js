import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function AboutHero() {
  return (
    <section className="relative mx-auto grid max-w-[1440px] items-center gap-14 px-6 pb-24 pt-20 sm:px-10 lg:grid-cols-2 lg:gap-20 lg:px-16 lg:pb-32 lg:pt-28">
      <div className="relative z-10 order-2 lg:order-1">
        <div className="mb-8 flex items-center gap-3">
          <span className="h-px w-10 bg-[#F15C24]" />
          <span className="text-[11px] uppercase tracking-[0.3em] text-[#C58A60]">
            A little about me
          </span>
        </div>

        <h1 className="font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl lg:text-[76px]">
          More than
          <br />
          just writing
          <br />
          <span className="text-[#F15C24]">code.</span>
        </h1>

        <p className="mt-9 max-w-xl text-base leading-[1.9] text-[#C4B9AF] sm:text-lg">
          Hi, I'm Alex. I'm a software engineer with a keen interest in
          technology, product development and the possibilities that come with
          building digital products. I'm always looking to expand my knowledge,
          explore new ideas and take on challenges that push me beyond what I
          already know.
        </p>

        {/* <p className="mt-5 max-w-xl text-sm leading-[1.9] text-[#A99D93] sm:text-base">
          I'm particularly interested in the intersection of technology,
          creativity and real-world problem-solving. I enjoy understanding how
          things work and building products that make a difference.
        </p> */}

        <div className="mt-10 flex flex-wrap gap-4">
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

        <div className="mt-12 flex items-center gap-4">
          <span className="h-px w-10 bg-[#F15C24]" />
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#8F8176]">
            Curiosity is where it begins.
          </span>
        </div>
      </div>

      <div className="relative order-1 mx-auto w-full max-w-[480px] lg:order-2 lg:ml-auto lg:max-w-[540px]">
        <div className="pointer-events-none absolute -right-8 -top-8 h-48 w-48 rounded-full bg-[#F15C24]/10 blur-[100px]" />

        <div className="relative aspect-[1019/1582] w-full overflow-hidden border border-[#6F5140]/30 bg-[#17110E]">
          <Image
            src="/alex-about.webp"
            alt="Alex Hunter"
            fill
            priority
            sizes="(max-width: 1024px) 90vw, 42vw"
            className="object-contain"
          />
        </div>

        <span className="absolute -bottom-4 -left-4 h-12 w-12 border-b border-l border-[#F15C24]/60" />

        <span className="absolute -right-4 -top-4 h-12 w-12 border-r border-t border-[#F15C24]/60" />
      </div>
    </section>
  );
}
