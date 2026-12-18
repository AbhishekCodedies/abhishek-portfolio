"use client";

import { GraduationCap, Calendar, MapPin, Award } from "lucide-react";
import { EDUCATION_ITEMS } from "@/data/portfolio";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function EducationSection() {
  return (
    <section id="education" className="scroll-mt-24 py-16 sm:py-20">
      <SectionHeading
        kicker="Education"
        title="Academic background in Computer Science."
        description="B.Tech in Computer Science Engineering from Chandigarh University alongside strong foundational schooling."
        icon={GraduationCap}
        accentClass="text-[#00D9E8] border-[#00D9E8]/30 bg-[#00D9E8]/10"
      />

      <div className="space-y-4">
        {EDUCATION_ITEMS.map((edu, idx) => (
          <Reveal key={edu.id} delay={idx * 0.05}>
            <div
              className={`group flex flex-col justify-between gap-4 rounded-[26px] border p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 sm:flex-row sm:items-center sm:p-7 ${
                edu.statusLabel
                  ? "border-[#36E6D2]/30 bg-gradient-to-r from-[#13233A]/95 via-[#101D32]/90 to-[#13233A]/85 hover:border-[#00D9E8]/50"
                  : "border-[#00D9E8]/18 bg-[#13233A]/80 hover:border-[#00D9E8]/35"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-lg font-semibold text-[#F8FAFC] sm:text-xl">
                    {edu.degree}
                  </h3>
                  {edu.statusLabel ? (
                    <span className="rounded-full border border-[#36E6D2]/35 bg-[#36E6D2]/15 px-3 py-0.5 font-mono text-[11px] font-semibold text-[#36E6D2]">
                      Status: {edu.statusLabel}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#00D9E8] sm:text-base">
                  {edu.institution}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-[#A9B8CA]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#A9B8CA]/70" aria-hidden="true" />
                    {edu.boardOrLocation}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-[#36E6D2]">
                    <Award className="h-3.5 w-3.5" aria-hidden="true" />
                    {edu.score}
                  </span>
                </div>
              </div>

              <div className="shrink-0">
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#00D9E8]/20 bg-[#080F1E]/80 px-3.5 py-2 font-mono text-xs font-medium text-[#F8FAFC]">
                  <Calendar className="h-3.5 w-3.5 text-[#00D9E8]" aria-hidden="true" />
                  {edu.duration}
                </span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
