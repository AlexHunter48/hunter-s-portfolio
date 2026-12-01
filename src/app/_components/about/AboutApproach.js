import Image from "next/image";

export default function AboutApproach() {
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-24 sm:px-10 lg:px-16 lg:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        {/* Chess visual */}
        <div className="relative overflow-hidden border border-white/10 bg-[#17110E]">
          <Image
            src="/pawn.webp"
            alt="A chess pawn looking into a mirror and seeing a king"
            width={1200}
            height={960}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="h-auto w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-[#100C0A]/70 via-transparent to-transparent" />

          <span className="absolute bottom-6 left-6 text-[10px] uppercase tracking-[0.3em] text-white/80">
            Potential is already in you.
          </span>
        </div>

        {/* Mindset */}
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#F15C24]">
            02 / The mindset
          </span>

          <div className="mt-8 max-w-lg space-y-5">
            <p className="text-sm leading-[2] text-[#B9ADA3] sm:text-base">
              I believe much of what we're capable of is shaped by what we're
              willing to put into it. Potential gives us somewhere to begin, but
              it's consistency, patience and dedication that make the
              difference.
            </p>

            <p className="text-sm leading-[2] text-[#B9ADA3] sm:text-base">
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
