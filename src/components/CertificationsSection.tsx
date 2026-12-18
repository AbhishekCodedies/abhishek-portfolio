"use client";

import { Award, BadgeCheck, ExternalLink, Trophy } from "lucide-react";
import { ACHIEVEMENT_ITEMS, CERTIFICATION_ITEMS } from "@/data/portfolio";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function CertificationsSection() {
  return (
    <section id="certifications" className="scroll-mt-24 py-16 sm:py-20">
      <SectionHeading
        kicker="Certifications & Achievements"
        title="Verified training, coursework, and competitive milestones."
        description="Structured certifications in SQL, databases, data structures, and web development alongside competitive problem-solving and academic honors."
        icon={BadgeCheck}
        accentClass="text-[#36E6D2] border-[#36E6D2]/30 bg-[#36E6D2]/10"
      />

      {/* Certifications Grid */}
      <div className="grid gap-5 md:grid-cols-2">
        {CERTIFICATION_ITEMS.map((cert, idx) => (
          <Reveal key={cert.id} delay={idx * 0.05}>
            <div className="group flex h-full flex-col justify-between rounded-[26px] border border-[#00D9E8]/25 bg-gradient-to-br from-[#13233A]/95 via-[#101D32]/90 to-[#080F1E]/95 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#00D9E8]/50">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#00D9E8]/30 bg-[#00D9E8]/10 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider text-[#00D9E8]">
                    <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{cert.provider}</span>
                  </span>
                  {cert.year ? (
                    <span className="rounded-lg border border-white/15 bg-[#080F1E]/75 px-2.5 py-1 font-mono text-xs text-[#F8FAFC]">
                      {cert.year}
                    </span>
                  ) : null}
                </div>

                <h3 className="mt-4 text-lg font-semibold text-[#F8FAFC] sm:text-xl">
                  {cert.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A9B8CA]">
                  {cert.description}
                </p>
              </div>

              {cert.credentialUrl ? (
                <div className="mt-5 border-t border-white/10 pt-4">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00D9E8] transition-colors hover:text-[#36E6D2]"
                  >
                    <span>{cert.credentialLabel ?? "View Provider"}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              ) : null}
            </div>
          </Reveal>
        ))}
      </div>

      {/* Achievements Sub-grid */}
      <div className="mt-8">
        <Reveal>
          <div className="mb-4 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#A9B8CA]">
            <Trophy className="h-4 w-4 text-[#36E6D2]" aria-hidden="true" />
            <span>Key Achievements</span>
          </div>
        </Reveal>

        <div className="grid gap-4 md:grid-cols-3">
          {ACHIEVEMENT_ITEMS.map((ach, idx) => (
            <Reveal key={ach.id} delay={0.05 * idx}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[#00D9E8]/18 bg-[#13233A]/85 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-[#36E6D2]/40 hover:bg-[#13233A]">
                <div>
                  <div className="flex items-center gap-2 text-[#36E6D2]">
                    <Award className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span className="font-mono text-[11px] font-medium uppercase tracking-wider">
                      {ach.context}
                    </span>
                  </div>
                  <h3 className="mt-2.5 text-base font-semibold text-[#F8FAFC]">
                    {ach.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#A9B8CA] sm:text-sm">
                    {ach.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
