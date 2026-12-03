export default function AboutStory() {
  return (
    <section className="border-y border-white/[0.07]">
      <div className="mx-auto grid w-full max-w-[1920px] gap-10 px-6 py-16 sm:gap-12 sm:px-8 sm:py-20 md:px-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:py-28 xl:grid-cols-[0.7fr_1.3fr] xl:gap-24 xl:px-[6.2vw]">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#F15C24]">
            01 / The person
          </span>

          <h2 className="mt-6 font-serif text-[clamp(1.9rem,9vw,2.25rem)] leading-tight sm:text-5xl lg:text-4xl xl:text-5xl">
            Always curious.
            <br />
            Always building.
          </h2>
        </div>

        <div className="max-w-2xl space-y-6 text-[15px] leading-[1.9] text-[#B9ADA3] sm:text-base sm:leading-[2]">
          <p>
            I enjoy understanding how things work, identifying problems worth
            solving and exploring different ways to approach them.
          </p>

          <p>
            My interest in technology grew from a desire to turn ideas into
            something tangible. Today, I enjoy working across different parts of
            a product, from thinking through the user experience to designing
            and building the systems behind it.
          </p>

          <p>
            For me, software engineering is more than writing code. It's a way
            to think, experiment and bring useful things into existence.
          </p>
        </div>
      </div>
    </section>
  );
}
