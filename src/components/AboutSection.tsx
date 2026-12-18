"use client";

import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  Compass,
  GraduationCap,
  Share2,
  User,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { PERSONAL_INFO } from "@/data/portfolio";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function AboutSection() {
  const { currentInternshipSummary } = PERSONAL_INFO;

  return (
    <section id="about" className="scroll-mt-24 py-16 sm:py-20">
      <SectionHeading
        kicker="About Me"
        title="Bento overview of my background, training, and focus."
        description="Combining Computer Science Engineering fundamentals with hands-on software development and business data analytics."
        icon={User}
        accentClass="text-[#00D9E8] border-[#00D9E8]/30 bg-[#00D9E8]/10"
      />

      {/* 5-Card Interactive Bento Grid */}
      <div className="grid gap-5 lg:grid-cols-12">
        {/* CARD 1: About Me (Wide Span) */}
        <Reveal className="lg:col-span-7">
          <div className="group flex h-full flex-col justify-between rounded-[26px] border border-[#00D9E8]/20 bg-[#13233A]/85 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#00D9E8]/45 sm:p-8">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-lg border border-[#00D9E8]/25 bg-[#00D9E8]/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#00D9E8]">
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                <span>About Me</span>
              </div>

              <h3 className="text-xl font-semibold text-[#F8FAFC] sm:text-2xl">
                {PERSONAL_INFO.name} — {PERSONAL_INFO.headline}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#A9B8CA] sm:text-base">
                {PERSONAL_INFO.aboutBio}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
              {PERSONAL_INFO.professionalInterests.slice(4).map((extra) => (
                <span
                  key={extra}
                  className="rounded-lg border border-[#00D9E8]/20 bg-[#101D32] px-3 py-1 font-mono text-xs text-[#A9B8CA]"
                >
                  {extra}
                </span>
              ))}
              <span className="rounded-lg border border-[#36E6D2]/25 bg-[#36E6D2]/10 px-3 py-1 font-mono text-xs text-[#36E6D2]">
                200+ DSA Problems
              </span>
            </div>
          </div>
        </Reveal>

        {/* CARD 2: Education */}
        <Reveal delay={0.05} className="lg:col-span-5">
          <div className="group flex h-full flex-col justify-between rounded-[26px] border border-[#00D9E8]/20 bg-gradient-to-br from-[#13233A]/95 to-[#101D32]/90 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#36E6D2]/45 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-lg border border-[#36E6D2]/25 bg-[#36E6D2]/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#36E6D2]">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Education</span>
                </span>
                <span className="rounded-full border border-[#36E6D2]/30 bg-[#36E6D2]/15 px-3 py-1 font-mono text-[11px] font-semibold text-[#36E6D2]">
                  Status: Graduated
                </span>
              </div>

              <h3 className="mt-5 text-lg font-semibold text-[#F8FAFC] sm:text-xl">
                {PERSONAL_INFO.degreeShort}
              </h3>
              <p className="mt-1.5 text-sm font-medium text-[#00D9E8]">
                {PERSONAL_INFO.university}
              </p>
              <p className="mt-1 text-xs text-[#A9B8CA]">
                Mohali, Punjab · Aug 2022 – June 2026
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between rounded-2xl border border-[#00D9E8]/15 bg-[#080F1E]/70 px-4 py-3">
              <span className="text-xs font-medium text-[#A9B8CA]">
                Cumulative Grade Point Average
              </span>
              <span className="font-mono text-base font-bold text-[#F8FAFC]">
                7.34 CGPA
              </span>
            </div>
          </div>
        </Reveal>

        {/* CARD 3: Current Internship */}
        <Reveal delay={0.08} className="lg:col-span-6">
          <div className="group flex h-full flex-col justify-between rounded-[26px] border border-[#36E6D2]/25 bg-gradient-to-br from-[#13233A]/90 via-[#101D32]/90 to-[#080F1E]/95 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#36E6D2]/50 sm:p-7">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 rounded-lg border border-[#36E6D2]/30 bg-[#36E6D2]/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#36E6D2]">
                  <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Current Internship</span>
                </span>
                <span className="font-mono text-[11px] font-medium text-[#00D9E8]">
                  {currentInternshipSummary.location}
                </span>
              </div>

              <h3 className="mt-4 text-lg font-semibold text-[#F8FAFC] sm:text-xl">
                {currentInternshipSummary.role}
              </h3>
              <p className="mt-1 text-sm font-medium text-[#00D9E8]">
                {currentInternshipSummary.company}
              </p>
              <p className="mt-1.5 text-xs font-medium text-[#36E6D2]">
                {currentInternshipSummary.status}
              </p>
            </div>

            <div className="mt-5 border-t border-white/10 pt-4">
              <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#A9B8CA]">
                Work &amp; Learning Areas
              </p>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {currentInternshipSummary.areas.map((area) => (
                  <div
                    key={area}
                    className="flex items-center gap-2 text-xs text-[#F8FAFC]/90"
                  >
                    <CheckCircle2
                      className="h-3.5 w-3.5 shrink-0 text-[#36E6D2]"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* CARD 4: Professional Interests */}
        <Reveal delay={0.11} className="lg:col-span-3">
          <div className="group flex h-full flex-col justify-between rounded-[26px] border border-[#00D9E8]/20 bg-[#13233A]/85 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#00D9E8]/45">
            <div>
              <span className="inline-flex items-center gap-2 rounded-lg border border-[#00D9E8]/25 bg-[#00D9E8]/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#00D9E8]">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Interests</span>
              </span>

              <h3 className="mt-4 text-lg font-semibold text-[#F8FAFC]">
                Professional Interests
              </h3>

              <ul className="mt-4 space-y-2.5">
                {PERSONAL_INFO.professionalInterests.slice(0, 4).map((interest) => (
                  <li
                    key={interest}
                    className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-[#101D32]/80 px-3 py-2 text-xs font-medium text-[#F8FAFC]"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00D9E8]"
                    />
                    <span>{interest}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* CARD 5: Connect With Me */}
        <Reveal delay={0.14} className="lg:col-span-3">
          <div className="group flex h-full flex-col justify-between rounded-[26px] border border-[#00D9E8]/20 bg-gradient-to-br from-[#13233A]/90 to-[#101D32]/90 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#00D9E8]/45">
            <div>
              <span className="inline-flex items-center gap-2 rounded-lg border border-[#00D9E8]/25 bg-[#00D9E8]/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#00D9E8]">
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Connect</span>
              </span>

              <h3 className="mt-4 text-lg font-semibold text-[#F8FAFC]">
                Connect With Me
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#A9B8CA]">
                Explore my repositories or connect directly on LinkedIn.
              </p>
            </div>

            <div className="mt-5 space-y-2.5">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-white/15 bg-[#080F1E]/75 px-3.5 py-2.5 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#00D9E8]/50 hover:bg-[#080F1E]"
              >
                <span className="inline-flex items-center gap-2">
                  <GithubIcon className="h-4 w-4 text-[#00D9E8]" aria-hidden="true" />
                  <span>GitHub</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#A9B8CA]" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-xl border border-[#00D9E8]/25 bg-[#00D9E8]/10 px-3.5 py-2.5 text-xs font-semibold text-[#00D9E8] transition-colors hover:border-[#00D9E8]/55 hover:bg-[#00D9E8]/20"
              >
                <span className="inline-flex items-center gap-2">
                  <LinkedinIcon className="h-4 w-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
