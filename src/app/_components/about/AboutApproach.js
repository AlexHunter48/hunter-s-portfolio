import Image from "next/image";

export default function AboutApproach() {
  return (
    <section className="mx-auto w-full max-w-[1920px] px-6 py-16 sm:px-8 sm:py-20 md:px-12 lg:py-32 xl:px-[6.2vw]">
      <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-2 lg:gap-14 xl:gap-20">
        {/* Chess visual */}
        <div className="relative overflow-hidden border border-white/10 bg-[#17110E]">
          <Image
            src="/pawn.webp"
            alt="A chess pawn looking into a mirror and seeing a king"
            width={1200}
            height={960}
            sizes="(max-width: 1023px) 100vw, 50vw"
            className="h-auto w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#100C0A]/70 via-transparent to-transparent" />

          <span className="absolute bottom-4 left-4 right-4 text-[10px] uppercase tracking-[0.3em] text-white/80 sm:bottom-6 sm:left-6 sm:right-6">
            Potential is already in you.
          </span>
        </div>

        {/* Mindset */}
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#F15C24]">
            02 / The mindset
          </span>

          <div className="mt-6 max-w-lg space-y-5 sm:mt-8">
            <p className="text-[15px] leading-[1.9] text-[#B9ADA3] sm:text-base sm:leading-[2]">
              I believe much of what we're capable of is shaped by what we're
              willing to put into it. Potential gives us somewhere to begin, but
              it's consistency, patience and dedication that make the
              difference.
            </p>

            <p className="text-[15px] leading-[1.9] text-[#B9ADA3] sm:text-base sm:leading-[2]">
              I'm a firm believer in continuous growth. There's always something
              to learn, something to improve and another way to challenge
              yourself. I don't think becoming better is a destination; it's a
              decision you keep making.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
