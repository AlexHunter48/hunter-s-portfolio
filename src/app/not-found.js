import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section
      className="
        relative z-10 flex min-h-[calc(100svh-5rem)] flex-col justify-center
        px-6 pb-12 pt-[clamp(5rem,11svh,8rem)]
        sm:px-8 md:px-12 xl:px-[6.2vw]
      "
    >
      <div className="flex items-center gap-4 sm:gap-5">
        <span className="h-px w-9 shrink-0 bg-[#F8F1E8]/30 sm:w-14" />
        <p className="text-[0.62rem] font-medium uppercase tracking-[0.16em] text-[#F8F1E8]/80 sm:text-xs sm:tracking-[0.2em]">
          Error
          <span className="mx-2 text-[#F8F1E8]/40">/</span>
          404
        </p>
      </div>

      <h1
        className="
          mt-8 max-w-[1000px]
          font-display font-normal
          text-[clamp(3.5rem,12vw,5rem)]
          leading-[0.91] tracking-[-0.045em]
          text-[#F8F1E8]
          sm:mt-10 sm:text-[clamp(4.5rem,9vw,6.5rem)]
          md:text-[clamp(5rem,min(7.2vw,15svh),8.5rem)]
          md:leading-[0.92] md:tracking-[-0.03em]
        "
      >
        Page not
        <br />
        found.
      </h1>

      <div className="mt-8 flex items-center gap-4 sm:mt-9 sm:gap-6">
        <span className="h-[2px] w-12 shrink-0 bg-[#F15C24] sm:w-24" />
        <p className="text-[0.65rem] font-medium uppercase leading-[1.7] tracking-[0.16em] text-[#F8F1E8] sm:text-sm sm:tracking-[0.2em]">
          The link may be broken
          <br />
          or the page may have moved.
        </p>
      </div>

      <div className="mt-8 flex items-center gap-7 sm:mt-9 sm:gap-9">
        <Link
          href="/"
          className="
            inline-flex h-11 items-center gap-2 rounded-full
            bg-[#F8F1E8] px-6
            text-xs font-medium text-[#100C0A]
            transition-colors duration-300
            hover:bg-white
            sm:h-12 sm:px-7 sm:text-sm
          "
        >
          Back Home
          <ArrowUpRight size={15} strokeWidth={2} />
        </Link>

        <Link
          href="/work"
          className="text-xs font-medium text-[#F8F1E8] transition-opacity duration-300 hover:opacity-60 sm:text-sm"
        >
          View Work
        </Link>
      </div>
    </section>
  );
}
