import Image from "next/image";
import { Check, ArrowUpRight } from "lucide-react";
import { SiReact, SiTailwindcss, SiNodedotjs, SiMongodb } from "react-icons/si";

const features = [
  "Track income and expenses",
  "Monitor total inflow and outflow",
  "View your financial position",
  "Understand spending patterns",
];

const subscriptionFeatures = [
  "Keep subscriptions in one place",
  "Monitor renewal dates and costs",
  "Track multiple subscription services",
  "Stay aware of upcoming payments",
];

const watchdogFeatures = [
  "Automated subscription reminders",
  "Email notifications before renewal",
  "Clear renewal dates and amounts",
  "Reduce unexpected payment interruptions",
];

function SectionHeading({ children }) {
  return (
    <h2 className="flex items-center gap-3 font-display text-2xl sm:text-3xl text-[#F4E9DE]">
      <span className="h-[3px] w-6 shrink-0 bg-[#F15C24]" />
      {children}
    </h2>
  );
}

function FeatureList({ items }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-center gap-3 text-sm sm:text-[15px] text-[#C8BDB4]"
        >
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F15C24]">
            <Check size={12} strokeWidth={3} className="text-[#160F0A]" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function ProjectImage({
  src,
  alt,
  className = "",
  imageClassName = "",
  priority = false,
}) {
  return (
    <div className={`relative w-full ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 768px) 100vw, 50vw"
        className={`object-contain ${imageClassName}`}
      />
    </div>
  );
}

const techStack = [
  {
    name: "React",
    icon: SiReact,
    color: "text-[#61DAFB]",
  },
  {
    name: "Tailwind CSS",
    icon: SiTailwindcss,
    color: "text-[#38BDF8]",
  },
  {
    name: "Node.js",
    icon: SiNodedotjs,
    color: "text-[#83CD29]",
  },
  {
    name: "MongoDB",
    icon: SiMongodb,
    color: "text-[#47A248]",
  },
];

export default function Story() {
  return (
    <section className="relative">
      {/* Same container and side padding as the header and every other page */}
      <div className="mx-auto w-full max-w-[1920px] px-6 sm:px-8 md:px-12 xl:px-[6.2vw]">
        <div className="grid grid-cols-1 gap-10 border-b border-[#493126] py-10 lg:grid-cols-2 lg:gap-16 lg:py-12">
          <div>
            <SectionHeading>The opportunity</SectionHeading>

            <p className="mt-4 max-w-xl text-[15px] leading-7 text-[#C8BDB4]">
              Managing money across daily expenses and recurring subscriptions
              can quickly become overwhelming, often leading to missed payments
              and unnecessary charges.
            </p>
          </div>

          <div>
            <SectionHeading>The solution</SectionHeading>

            <p className="mt-4 max-w-xl text-[15px] leading-7 text-[#C8BDB4]">
              Finora brings transaction tracking, subscription management and
              timely renewal reminders into one simple platform, giving users
              more clarity and control over their finances.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-8 border-b border-[#493126] py-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 lg:py-12">
          <div>
            <SectionHeading>Transaction tracking</SectionHeading>

            <p className="mt-4 max-w-md text-[15px] leading-7 text-[#C8BDB4]">
              A clear view of your financial activity, helping you understand
              income, expenses and your overall financial position.
            </p>

            <FeatureList items={features} />
          </div>

          <ProjectImage
            src="/transactions2.webp"
            alt="Finora transaction dashboard showing income, expenses and net position"
            className="aspect-[1.65/1] max-h-[340px]"
          />
        </div>

        {/* Subscription management: text first on phones and iPad, image left on desktop */}
        <div className="grid grid-cols-1 items-center gap-8 border-b border-[#493126] py-10 lg:grid-cols-[1fr_0.9fr] lg:gap-14 lg:py-12">
          <div className="order-2 flex justify-center lg:order-1">
            <ProjectImage
              src="/subscriptions.webp"
              alt="Finora subscription dashboard showing upcoming recurring payments"
              className="aspect-[1.05/1] w-full max-w-[490px]"
            />
          </div>

          <div className="order-1 lg:order-2">
            <SectionHeading>Subscription management</SectionHeading>

            <p className="mt-4 max-w-xl text-[15px] leading-7 text-[#C8BDB4]">
              A dedicated space for recurring payments, bringing subscription
              services, renewal dates and payment amounts together so users can
              keep track of their commitments.
            </p>

            <FeatureList items={subscriptionFeatures} />
          </div>
        </div>

        <div className="relative grid grid-cols-1 items-center gap-6 overflow-hidden border-b border-[#493126] py-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8 lg:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 top-1/2 h-[380px] w-[500px] -translate-y-1/2 rounded-full bg-[#9B3D13]/10 blur-[110px]"
          />

          <div className="relative z-10">
            <SectionHeading>Finora Watchdog</SectionHeading>

            <p className="mt-4 max-w-xl text-[15px] leading-7 text-[#C8BDB4]">
              A reminder system designed to keep upcoming subscription renewals
              from catching users off guard. Finora Watchdog sends timely
              notifications with the service name, renewal amount and payment
              date.
            </p>

            <FeatureList items={watchdogFeatures} />
          </div>

          <div className="relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="absolute h-[75%] w-[75%] rounded-full bg-[#B94D1D]/15 blur-[90px]"
            />

            <ProjectImage
              src="/watchdog.webp"
              alt="Finora Watchdog subscription renewal reminder displayed on a smartphone"
              className="relative z-10 aspect-[1.15/1] w-full max-w-[540px]"
              imageClassName="object-contain"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 py-10 lg:grid-cols-[1fr_0.95fr] lg:gap-12 lg:py-12">
          <div>
            <SectionHeading>Tech stack</SectionHeading>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2 min-[1400px]:grid-cols-4">
              {techStack.map(({ name, icon: Icon, color }) => (
                <div
                  key={name}
                  className="flex items-center gap-3 rounded-xl border border-[#493126] bg-[#211710]/60 px-3 py-4"
                >
                  <Icon size={23} className={`shrink-0 ${color}`} />
                  <span className="min-w-0 text-xs text-[#D8CCC2] sm:text-sm">
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:border-l lg:border-[#493126] lg:pl-10">
            <SectionHeading>The impact</SectionHeading>

            <p className="mt-4 text-[15px] leading-7 text-[#C8BDB4]">
              Finora brings transaction tracking, subscription management and
              renewal reminders into one personal finance experience, giving
              users a clearer picture of their spending and more control over
              recurring financial commitments.
            </p>
          </div>
        </div>

        <div className="border-t border-[#493126]" />
      </div>
    </section>
  );
}
