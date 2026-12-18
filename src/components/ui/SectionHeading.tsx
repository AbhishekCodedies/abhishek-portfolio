"use client";

import { Reveal } from "@/components/ui/MotionPrimitives";
import type { LucideIcon } from "lucide-react";

interface SectionHeadingProps {
  kicker: string;
  title: string;
  description?: string;
  icon: LucideIcon;
  accentClass?: string;
}

export function SectionHeading({
  kicker,
  title,
  description,
  icon: Icon,
  accentClass = "text-[#00D9E8] border-[#00D9E8]/30 bg-[#00D9E8]/10",
}: SectionHeadingProps) {
  return (
    <Reveal className="mb-10 max-w-2xl">
      <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#00D9E8]/20 bg-[#101D32]/85 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#F8FAFC] backdrop-blur-md shadow-sm sm:text-[13px]">
        <span
          className={`flex h-5 w-5 items-center justify-center rounded-full border ${accentClass}`}
        >
          <Icon className="h-3 w-3" aria-hidden="true" />
        </span>
        <span>{kicker}</span>
      </div>
      <h2 className="text-2xl font-semibold tracking-tight text-[#F8FAFC] sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-sm leading-relaxed text-[#A9B8CA] sm:text-base">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
