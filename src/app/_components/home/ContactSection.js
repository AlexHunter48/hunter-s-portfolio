import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

const contactLinks = [
  {
    label: "GitHub",
    href: "https://github.com/AlexHunter48",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/",
  },
];

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="relative z-10 overflow-hidden border-t border-[#F8F1E8]/10 bg-[#160F0A]/55 px-6 py-28 sm:px-10 sm:py-36 lg:px-[7%] lg:py-44"
    >
      <div className="relative mx-auto max-w-[1440px]">
        {/* Eyebrow */}
        <div className="flex items-center gap-4">
          <span className="h-px w-10 bg-[#F15C24]" />

          <span className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-[#F8F1E8]/60">
            The next conversation
          </span>
        </div>

        {/* Main Content */}
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <h2 className="max-w-[850px] font-display text-[clamp(3.5rem,8vw,8rem)] font-normal leading-[0.91] tracking-[-0.045em] text-[#F8F1E8]">
              Have something
              <br />
              worth <span className="text-[#C58A60]">solving?</span>
            </h2>

            <p className="mt-8 max-w-[470px] text-sm leading-[1.9] text-[#F8F1E8]/60 sm:text-base">
              Whether you have an idea, a challenging problem or simply want to
              explore what's possible, I'd be glad to hear from you.
            </p>
          </div>

          {/* Contact Action */}
          <div className="lg:justify-self-end lg:pb-2">
            <a
              href="mailto:hello@alexhunter.dev"
              className="group inline-flex items-center gap-4 border-b border-[#C58A60]/50 pb-4 text-[#F8F1E8] transition-colors duration-300 hover:border-[#F15C24]"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F8F1E8]/20 transition-all duration-300 group-hover:border-[#F15C24] group-hover:bg-[#F15C24]">
                <Mail size={17} strokeWidth={1.5} />
              </span>

              <span className="text-sm font-medium sm:text-base">
                Let's talk
              </span>

              <ArrowUpRight
                size={19}
                className="ml-4 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
              />
            </a>

            <div className="mt-5 flex items-center gap-6">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-xs text-[#F8F1E8]/50 transition-colors hover:text-[#C58A60]"
                >
                  {link.label}
                  <ArrowUpRight
                    size={12}
                    className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Row */}
        {/* <div className="mt-24 flex flex-col gap-8  pt-7 sm:mt-32 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[0.65rem] uppercase tracking-[0.18em] text-[#F8F1E8]/40">
            Open to meaningful collaborations
          </p>

          <div className="flex items-center gap-8">
            {contactLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-xs text-[#F8F1E8]/65 transition-colors hover:text-[#C58A60]"
              >
                {link.label}
                <ArrowUpRight
                  size={12}
                  className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            ))}
          </div>
        </div> */}
      </div>
    </section>
  );
}
