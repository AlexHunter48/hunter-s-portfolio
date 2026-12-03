"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import ThemeToggle from "@/app/_components/theme/Theme";

const navigation = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

const EMAIL = "hello@alexhunter.dev";

const socials = [
  { label: "GitHub", href: "https://github.com/AlexHunter48" },
  { label: "LinkedIn", href: "https://www.linkedin.com/" },
];

const hairlines = [
  {
    d: "M-20 360 C 60 290, 130 420, 210 350 S 340 250, 420 300",
    opacity: 0.35,
    delay: 0,
  },
  {
    d: "M-20 400 C 70 330, 150 470, 235 390 S 350 290, 420 340",
    opacity: 0.22,
    delay: 120,
  },
  {
    d: "M-20 440 C 80 370, 170 520, 260 430 S 360 330, 420 380",
    opacity: 0.14,
    delay: 240,
  },
];

const EASE_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";
const EASE_IN_OUT = "cubic-bezier(0.76, 0, 0.24, 1)";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [reduced, setReduced] = useState(false);
  const pathname = usePathname();
  const buttonRef = useRef(null);
  const firstLinkRef = useRef(null);
  const wasOpen = useRef(false);

  const k = reduced ? 0 : 1;
  const close = () => setOpen(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = (e) => setReduced(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.documentElement.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (open) {
      wasOpen.current = true;
      const id = requestAnimationFrame(() =>
        firstLinkRef.current?.focus({ preventScroll: true }),
      );
      return () => cancelAnimationFrame(id);
    }
    if (wasOpen.current) {
      wasOpen.current = false;
      buttonRef.current?.focus({ preventScroll: true });
    }
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e) => e.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const overlayStyle = {
    clipPath: open
      ? "circle(150vmax at calc(100% - var(--cx)) 46px)"
      : "circle(0px at calc(100% - var(--cx)) 46px)",
    visibility: open ? "visible" : "hidden",
    transition: `clip-path ${900 * k}ms ${EASE_IN_OUT}, visibility 0s linear ${
      open ? 0 : 900 * k
    }ms`,
  };

  const rise = (order) => ({
    transform: open ? "translateY(0)" : "translateY(112%)",
    transition: `transform ${(open ? 900 : 300) * k}ms ${
      open ? EASE_OUT : EASE_IN_OUT
    } ${(open ? 400 + order * 90 : 0) * k}ms, color 300ms ease`,
  });

  const fade = (order) => ({
    opacity: open ? 1 : 0,
    transform: open ? "translateY(0)" : "translateY(14px)",
    transition: `opacity ${(open ? 700 : 200) * k}ms ease ${
      (open ? 450 + order * 90 : 0) * k
    }ms, transform ${(open ? 900 : 200) * k}ms ${EASE_OUT} ${
      (open ? 450 + order * 90 : 0) * k
    }ms`,
  });

  const draw = (order) => ({
    transform: open ? "scaleX(1)" : "scaleX(0)",
    transition: `transform ${(open ? 1100 : 250) * k}ms ${EASE_OUT} ${
      (open ? 350 + order * 90 : 0) * k
    }ms`,
  });

  return (
    <header className="relative z-30 w-full">
      <div className="relative z-50 mx-auto flex w-full max-w-[1920px] items-center justify-between px-6 pt-6 sm:px-8 md:px-12 xl:px-[6.2vw]">
        <Link
          href="/"
          onClick={close}
          className="font-display text-[1.75rem] leading-none tracking-[0.01em] text-[#F8F1E8]"
        >
          ALEX HUNTER<span className="ml-1 text-[#F15C24]">.</span>
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[0.8rem] font-medium uppercase tracking-[0.2em] text-[#F8F1E8] transition-colors hover:text-[#F15C24]"
            >
              {item.label}
            </Link>
          ))}
          <span aria-hidden className="h-7 w-px bg-[#F8F1E8]/20" />
          {/* <ThemeToggle /> */}
        </nav>

        <div className="flex items-center gap-3 md:hidden">
          {/* <ThemeToggle /> */}

          <button
            ref={buttonRef}
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className="relative flex h-11 w-11 items-center justify-center text-[#F8F1E8]"
          >
            <span
              aria-hidden
              className="absolute left-1/2 top-1/2 block h-[1.5px] bg-current transition-[transform,width] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
              style={{
                width: 24,
                transform: `translate(-50%, ${open ? 0 : -4}px) rotate(${open ? 45 : 0}deg)`,
              }}
            />
            <span
              aria-hidden
              className="absolute left-1/2 top-1/2 block h-[1.5px] bg-current transition-[transform,width] duration-500 ease-[cubic-bezier(0.76,0,0.24,1)]"
              style={{
                width: open ? 24 : 16,
                transform: `translate(calc(-50% + ${open ? 0 : 4}px), ${open ? 0 : 4}px) rotate(${open ? -45 : 0}deg)`,
              }}
            />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!open}
        style={overlayStyle}
        className="fixed inset-x-0 top-0 z-40 h-[100dvh] bg-[#100C0A]/[0.96] [--cx:46px] sm:[--cx:54px] md:hidden"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -right-1/4 -top-[10%] h-[60vh] w-[60vh] rounded-full bg-[#F15C24]/[0.09] blur-[100px]" />
          <div className="absolute -bottom-20 -left-24 h-72 w-72 rounded-full bg-[#C58A60]/[0.08] blur-[90px]" />

          <svg
            viewBox="0 0 400 520"
            preserveAspectRatio="xMidYMax slice"
            fill="none"
            className="absolute inset-x-0 bottom-0 h-[62%] w-full"
          >
            {hairlines.map((line) => (
              <path
                key={line.d}
                d={line.d}
                pathLength="1"
                stroke="#C58A60"
                strokeOpacity={line.opacity}
                strokeWidth="1"
                strokeLinecap="round"
                style={{
                  strokeDasharray: "1",
                  strokeDashoffset: open ? "0" : "1",
                  transition: `stroke-dashoffset ${(open ? 1800 : 300) * k}ms ${EASE_OUT} ${
                    (open ? 500 + line.delay : 0) * k
                  }ms`,
                }}
              />
            ))}
          </svg>
        </div>

        <div className="relative h-full overflow-y-auto overscroll-contain">
          <div className="flex min-h-full flex-col px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-28 sm:px-8">
            <div className="flex items-center gap-3" style={fade(0)}>
              <span className="h-px w-10 shrink-0 bg-[#F15C24]" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#C58A60]">
                Navigation
              </span>
            </div>

            <nav aria-label="Mobile" className="mt-8">
              <ul>
                {navigation.map((item, i) => {
                  const active = item.href === pathname;

                  return (
                    <li key={item.label} className="relative">
                      <span
                        aria-hidden
                        className="absolute inset-x-0 top-0 h-px origin-left bg-[#F8F1E8]/15"
                        style={draw(i)}
                      />

                      <Link
                        ref={i === 0 ? firstLinkRef : undefined}
                        href={item.href}
                        onClick={close}
                        className="group flex items-center gap-4 py-4 outline-none sm:py-5"
                      >
                        <span
                          className="w-7 shrink-0 text-[0.7rem] tracking-[0.2em] text-[#F15C24]"
                          style={fade(i)}
                        >
                          0{i + 1}
                        </span>

                        <span className="block overflow-hidden py-[0.06em]">
                          <span
                            className={`block font-display text-[clamp(2.25rem,min(13vw,10.5svh),4.75rem)] leading-[1.1] tracking-[-0.02em] group-hover:text-[#F15C24] group-focus-visible:text-[#F15C24] group-active:text-[#F15C24] ${
                              active ? "text-[#F15C24]" : "text-[#F8F1E8]"
                            }`}
                            style={rise(i)}
                          >
                            {item.label}
                          </span>
                        </span>

                        <span className="ml-auto" style={fade(i + 1)}>
                          <ArrowUpRight
                            size={22}
                            strokeWidth={1.25}
                            className="text-[#F8F1E8]/30 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F15C24] group-focus-visible:text-[#F15C24]"
                          />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <span
                aria-hidden
                className="block h-px origin-left bg-[#F8F1E8]/15"
                style={draw(navigation.length)}
              />
            </nav>

            <div className="mt-auto pt-14">
              <div style={fade(navigation.length + 1)}>
                <span className="text-[10px] uppercase tracking-[0.25em] text-white/40">
                  Get in touch
                </span>

                <a
                  href={`mailto:${EMAIL}`}
                  onClick={close}
                  className="group mt-4 flex w-fit max-w-full items-center gap-3 border-b border-[#C58A60]/40 pb-2 text-[15px] text-[#F8F1E8] transition-colors hover:border-[#F15C24]"
                >
                  <span className="min-w-0 break-words">{EMAIL}</span>
                  <ArrowUpRight
                    size={16}
                    className="shrink-0 text-white/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#F15C24]"
                  />
                </a>
              </div>

              <div
                className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-1"
                style={fade(navigation.length + 2)}
              >
                {socials.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 py-2 text-xs text-[#F8F1E8]/60 transition-colors hover:text-[#C58A60]"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={12}
                      className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                ))}
              </div>

              <p
                className="mt-6 text-[11px] tracking-wide text-[#F8F1E8]/35"
                style={fade(navigation.length + 3)}
              >
                Designed & built with intention
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
