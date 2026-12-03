"use client";

import { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Mail,
  Send,
  CheckCircle2,
} from "lucide-react";

import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";
import Link from "next/link";
import Footer from "../home/Footer";
import Image from "next/image";

const EMAIL = "opiaprosper64@gmail.com";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      formData.subject || `Message from ${formData.name}`,
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`,
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

    setSubmitted(true);
  };

  return (
    <section className="text-[#F5EEE6]">
      {/* Same container and side padding as the header and every other page */}
      <div className="mx-auto w-full max-w-[1920px] px-6 pb-20 pt-14 sm:px-8 sm:pb-24 sm:pt-20 md:px-12 lg:pt-24 xl:px-[6.2vw]">
        <div className="mb-14 grid items-center gap-10 sm:mb-20 sm:gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          {/* Left: Heading and introduction */}
          <div>
            <div className="mb-6 flex items-center gap-3 sm:mb-8">
              <span className="h-px w-11 shrink-0 bg-[#F15C24]" />
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#F15C24]">
                Get in touch
              </span>
            </div>

            <h1 className="font-serif text-[clamp(2.5rem,13vw,3rem)] leading-[1.08] tracking-tight sm:text-6xl md:text-7xl lg:text-[clamp(3.5rem,6.2vw,5.5rem)]">
              Let's start a{" "}
              <span className="text-[#F15C24]">conversation.</span>
            </h1>

            <p className="mt-7 max-w-xl text-[15px] leading-[1.9] text-[#B9ADA3] sm:text-base sm:leading-[2]">
              Have a project in mind, an interesting idea, or simply want to
              connect? I'd be happy to hear from you.
            </p>
          </div>

          <div className="relative mx-auto h-[280px] w-full max-w-[460px] sm:h-[360px] lg:h-[420px] lg:max-w-[520px] lg:translate-y-10">
            <Image
              src="/images/hourglass.webp"
              alt="Hourglass representing time and meaningful collaboration"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="grid gap-12 border-t border-white/10 pt-10 sm:gap-16 sm:pt-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14 xl:gap-24">
          <aside className="flex flex-col justify-between">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/40">
                Direct contact
              </span>

              <a
                href={`mailto:${EMAIL}`}
                className="group mt-6 flex w-fit max-w-full items-center gap-4 border-b border-white/15 pb-4 transition-colors hover:border-[#F15C24]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 transition-colors group-hover:border-[#F15C24]">
                  <Mail size={17} />
                </div>

                <span className="min-w-0 break-words text-sm sm:text-base">
                  {EMAIL}
                </span>

                <ArrowUpRight
                  size={16}
                  className="shrink-0 text-white/40 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F15C24]"
                />
              </a>
            </div>

            <div className="mt-12 sm:mt-16 lg:mt-32">
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/40">
                Find me elsewhere
              </span>

              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href="https://github.com/AlexHunter48"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex w-fit items-center gap-3 py-1.5 text-sm text-[#B9ADA3] transition-colors hover:text-[#F15C24]"
                >
                  <SiGithub size={17} />
                  GitHub
                  <ArrowUpRight size={14} />
                </Link>

                <Link
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="group flex w-fit items-center gap-3 py-1.5 text-sm text-[#B9ADA3] transition-colors hover:text-[#F15C24]"
                >
                  <FaLinkedinIn size={17} />
                  LinkedIn
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </div>

            <p className="mt-12 max-w-xs text-xs leading-[1.9] text-white/35 sm:mt-16">
              Good conversations can lead to unexpected places. I'm always open
              to hearing about interesting ideas and opportunities.
            </p>
          </aside>

          <section className="border border-white/10 bg-[#17110E] p-6 sm:p-9 xl:p-12">
            <div className="mb-8 flex items-center justify-between sm:mb-10">
              <span className="text-[10px] uppercase tracking-[0.25em] text-white/45">
                Send a message
              </span>

              <span className="text-[10px] uppercase tracking-[0.2em] text-[#F15C24]">
                01 — 04
              </span>
            </div>

            {submitted ? (
              <div className="flex min-h-[320px] flex-col items-center justify-center text-center sm:min-h-[400px]">
                <CheckCircle2 size={38} className="mb-6 text-[#F15C24]" />

                <h2 className="font-serif text-3xl">Your message is ready.</h2>

                <p className="mt-4 max-w-sm text-sm leading-7 text-[#B9ADA3]">
                  Your email application should open with your message prepared.
                  Send it there to complete the process.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-3 block text-xs text-white/55"
                    >
                      Your name
                    </label>

                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full border-b border-white/15 bg-transparent py-3 text-base text-white outline-none transition-colors placeholder:text-white/20 focus:border-[#F15C24] sm:text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-3 block text-xs text-white/55"
                    >
                      Email address
                    </label>

                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full border-b border-white/15 bg-transparent py-3 text-base text-white outline-none transition-colors placeholder:text-white/20 focus:border-[#F15C24] sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-3 block text-xs text-white/55"
                  >
                    Subject
                  </label>

                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What's on your mind?"
                    className="w-full border-b border-white/15 bg-transparent py-3 text-base text-white outline-none transition-colors placeholder:text-white/20 focus:border-[#F15C24] sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-3 block text-xs text-white/55"
                  >
                    Your message
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me a little about what you're thinking..."
                    className="w-full resize-none border-b border-white/15 bg-transparent py-3 text-base leading-7 text-white outline-none transition-colors placeholder:text-white/20 focus:border-[#F15C24] sm:text-sm"
                  />
                </div>

                <div className="flex flex-col gap-5 pt-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="max-w-xs text-[11px] leading-6 text-white/35">
                    I'll get back to you as soon as I can.
                  </p>

                  <button
                    type="submit"
                    className="group flex items-center justify-center gap-4 bg-[#F15C24] px-7 py-4 text-sm font-medium text-[#100C0A] transition-all hover:bg-[#ff713e]"
                  >
                    Send message
                    <ArrowUpRight
                      size={17}
                      className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
                    />
                  </button>
                </div>
              </form>
            )}
          </section>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-7 text-[10px] uppercase tracking-[0.2em] text-white/30 sm:mt-20 sm:flex-row sm:items-center sm:justify-between">
          <span>Alex — Portfolio</span>
        </div>
      </div>
    </section>
  );
}
