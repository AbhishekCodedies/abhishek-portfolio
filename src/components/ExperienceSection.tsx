"use client";

import { Briefcase, Calendar, MapPin } from "lucide-react";
import { EXPERIENCE_ITEMS } from "@/data/portfolio";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24 py-16 sm:py-20">
      <SectionHeading
        kicker="Experience & Training"
        title="Current internship, technical training, and engineering practice."
        description="Hands-on experience across business data analytics, full-stack web training, and algorithmic problem-solving."
        icon={Briefcase}
        accentClass="text-[#00D9E8] border-[#00D9E8]/30 bg-[#00D9E8]/10"
      />

      <div className="relative pl-6 sm:pl-8">
        {/* Vertical Timeline Rail */}
        <div
          aria-hidden="true"
          className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-[#36E6D2]/70 via-[#00D9E8]/40 to-transparent sm:left-[11px]"
        />

        <div className="space-y-8">
          {EXPERIENCE_ITEMS.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.06}>
              <article
                className={`group relative rounded-[28px] border p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 sm:p-8 ${
                  item.isCurrent
                    ? "border-[#36E6D2]/35 bg-gradient-to-br from-[#13233A]/95 via-[#101D32]/90 to-[#080F1E]/95 hover:border-[#36E6D2]/60"
                    : "border-[#00D9E8]/18 bg-[#13233A]/80 hover:border-[#00D9E8]/40 hover:bg-[#13233A]"
                }`}
              >
                {/* Timeline Node Dot */}
                <span
                  aria-hidden="true"
                  className={`absolute top-8 -left-[25px] flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#080F1E] transition-transform duration-300 group-hover:scale-125 group-hover:bg-white sm:-left-[29px] ${
                    item.isCurrent
                      ? "bg-[#36E6D2] shadow-[0_0_14px_rgba(54,230,210,0.85)]"
                      : "bg-[#00D9E8] shadow-[0_0_12px_rgba(0,217,232,0.65)]"
                  }`}
                />

                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span
                      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-wider ${
                        item.isCurrent
                          ? "border-[#36E6D2]/40 bg-[#36E6D2]/15 text-[#36E6D2]"
                          : "border-[#00D9E8]/25 bg-[#00D9E8]/10 text-[#00D9E8]"
                      }`}
                    >
                      {item.isCurrent ? (
                        <span className="relative flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#36E6D2] opacity-75" />
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#36E6D2]" />
                        </span>
                      ) : null}
                      <span>{item.type}</span>
                    </span>
                    <h3 className="mt-3 text-xl font-semibold text-[#F8FAFC] sm:text-2xl">
                      {item.role}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#00D9E8] sm:text-base">
                      {item.organization}
                    </p>
                  </div>

                  <div className="flex flex-col items-start gap-1.5 text-xs text-[#A9B8CA] sm:items-end">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono ${
                        item.isCurrent
                          ? "border-[#36E6D2]/30 bg-[#36E6D2]/10 text-[#36E6D2]"
                          : "border-white/10 bg-[#101D32]/85 text-[#F8FAFC]"
                      }`}
                    >
                      <Calendar
                        className={`h-3.5 w-3.5 ${
                          item.isCurrent ? "text-[#36E6D2]" : "text-[#00D9E8]"
                        }`}
                        aria-hidden="true"
                      />
                      {item.duration}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5 text-[#A9B8CA]/70" aria-hidden="true" />
                      {item.location}
                    </span>
                  </div>
                </div>

                {item.description ? (
                  <p className="mt-4 text-sm leading-relaxed text-[#F8FAFC]/90 sm:text-base">
                    {item.description}
                  </p>
                ) : null}

                {item.responsibilitiesLabel ? (
                  <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-wider text-[#A9B8CA]">
                    {item.responsibilitiesLabel}
                  </p>
                ) : null}

                <ul
                  className={`${
                    item.responsibilitiesLabel ? "mt-3" : "mt-5"
                  } space-y-2.5 text-sm leading-relaxed text-[#A9B8CA] sm:text-base`}
                >
                  {item.responsibilities.map((point, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                          item.isCurrent ? "bg-[#36E6D2]" : "bg-[#00D9E8]"
                        }`}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-[#00D9E8]/15 bg-[#101D32]/90 px-2.5 py-1 font-mono text-xs text-[#A9B8CA]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
