"use client";

import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { PERSONAL_INFO } from "@/data/portfolio";

const GMAIL_COMPOSE_URL =
  "https://mail.google.com/mail/?view=cm&fs=1&to=abhishekcse556@gmail.com&su=Portfolio%20Inquiry%20-%20Abhishek%20Kumar";

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 py-14 sm:py-16">
      <Reveal>
        <div
          className="relative overflow-hidden rounded-[2rem] border border-[#00D9E8]/25 p-8 shadow-2xl shadow-black/45 backdrop-blur-xl sm:p-10 md:p-12"
          style={{
            background:
              "linear-gradient(135deg, rgba(0, 217, 232, 0.14) 0%, rgba(16, 29, 50, 0.94) 48%, rgba(19, 35, 58, 0.96) 100%)",
          }}
        >
          {/* Subtle top-left cyan/teal ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 h-64 w-64 rounded-full bg-[#00D9E8]/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-[#36E6D2]/12 blur-3xl"
          />

          <div className="relative z-10 max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#00D9E8] sm:text-[13px]">
              LET&apos;S BUILD SOMETHING TOGETHER
            </p>

            <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#F8FAFC] sm:text-3xl md:text-4xl">
              Have a project or opportunity in mind?
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#A9B8CA] sm:text-base">
              I&apos;m Abhishek Kumar, a Computer Science Engineering graduate
              interested in Software Development and Data Analytics. I&apos;m
              always open to discussing technology, innovative projects, career
              opportunities, and collaborations.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={GMAIL_COMPOSE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#F8FAFC] px-6 py-3 text-sm font-semibold text-[#080F1E] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#00D9E8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9E8]"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Get in Touch</span>
              </a>

              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#00D9E8]/25 bg-[#080F1E]/60 px-5 py-3 text-sm font-medium text-[#F8FAFC] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00D9E8]/55 hover:bg-[#13233A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9E8]"
              >
                <GithubIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-[#00D9E8]/25 bg-[#080F1E]/60 px-5 py-3 text-sm font-medium text-[#F8FAFC] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#00D9E8]/55 hover:bg-[#13233A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9E8]"
              >
                <LinkedinIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
