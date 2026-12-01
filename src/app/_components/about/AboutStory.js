export default function AboutStory() {
  return (
    <section className="border-y border-white/[0.07]">
      <div className="mx-auto grid max-w-[1440px] gap-12 px-6 py-20 sm:px-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24 lg:px-16 lg:py-28">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#F15C24]">
            01 / The person
          </span>

          <h2 className="mt-6 font-serif text-4xl leading-tight sm:text-5xl">
            Always curious.
            <br />
            Always building.
          </h2>
        </div>

        <div className="max-w-2xl space-y-6 text-sm leading-[2] text-[#B9ADA3] sm:text-base">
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
