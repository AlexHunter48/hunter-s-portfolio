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
      className="relative z-10 overflow-hidden border-t border-[#F8F1E8]/10 bg-[#160F0A]/55 py-24 sm:py-32 lg:py-44"
    >
      {/* Same container and side padding as Header, Hero, SelectedWork and About */}
      <div className="relative mx-auto w-full max-w-[1920px] px-6 sm:px-8 md:px-12 xl:px-[6.2vw]">
        {/* Eyebrow */}
        <div className="flex items-center gap-4">
          <span className="h-px w-10 shrink-0 bg-[#F15C24]" />

          <span className="text-[0.65rem] font-medium uppercase tracking-[0.22em] text-[#F8F1E8]/60">
            The next conversation
          </span>
        </div>

        {/* Main Content */}
        <div className="mt-10 grid gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:items-end">
          <div>
            <h2 className="max-w-[850px] font-display text-[clamp(2.6rem,14.5vw,3.5rem)] font-normal leading-[0.91] tracking-[-0.045em] text-[#F8F1E8] sm:text-[clamp(3.5rem,8vw,8rem)]">
              Have something
              <br />
              worth <span className="text-[#C58A60]">solving?</span>
            </h2>

            <p className="mt-8 max-w-[470px] text-sm leading-[1.9] text-[#F8F1E8]/70 sm:text-base xl:text-[#F8F1E8]/60">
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

            <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 py-2 text-xs text-[#F8F1E8]/50 transition-colors hover:text-[#C58A60]"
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
      </div>
    </section>
  );
}
