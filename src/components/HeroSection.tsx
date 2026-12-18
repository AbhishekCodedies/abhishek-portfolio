"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  FolderGit2,
  GraduationCap,
  Terminal,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { PERSONAL_INFO } from "@/data/portfolio";

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PERSONAL_INFO.headlineRoles.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section
      id="top"
      className="relative pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* LEFT SIDE: Split-Screen Portrait Showcase */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center lg:col-span-5 lg:items-start"
        >
          <div className="group relative w-full max-w-[340px] sm:max-w-[370px] lg:max-w-[400px]">
            {/* Subtle Ambient Cyan Glow */}
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-[36px] bg-gradient-to-br from-[#00D9E8]/25 via-[#36E6D2]/15 to-transparent blur-2xl transition-opacity duration-500 group-hover:opacity-95"
            />

            {/* Large Rounded Rectangular Portrait Frame */}
            <div className="relative overflow-hidden rounded-[28px] border border-[#00D9E8]/30 bg-[#13233A]/90 p-2 shadow-2xl shadow-black/50 backdrop-blur-xl transition-all duration-300 group-hover:-translate-y-1 group-hover:border-[#00D9E8]/55">
              <div className="relative aspect-[1024/995] w-full overflow-hidden rounded-[22px]">
                <Image
                  src={PERSONAL_INFO.profileImage}
                  alt="Abhishek Kumar — Software Developer and Data Analyst"
                  fill
                  priority
                  sizes="(max-width: 640px) 340px, (max-width: 1024px) 370px, 400px"
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[22px] ring-1 ring-inset ring-white/10"
                />
              </div>

              {/* Subtle Status Bar Integrated Below Portrait */}
              <div className="mt-2.5 flex items-center justify-between gap-2 rounded-2xl border border-[#00D9E8]/15 bg-[#080F1E]/80 px-3.5 py-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#36E6D2] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#36E6D2]" />
                  </span>
                  <span className="truncate text-xs font-medium text-[#F8FAFC]">
                    {PERSONAL_INFO.availabilityBadge}
                  </span>
                </div>
                <span className="shrink-0 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#00D9E8]">
                  New Delhi
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE: Split-Screen Identity, Headline & Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-center lg:col-span-7 lg:text-left"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#00D9E8]/25 bg-[#101D32]/90 px-3.5 py-1.5 font-mono text-xs font-medium text-[#00D9E8] backdrop-blur-md">
            <Terminal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{PERSONAL_INFO.headline}</span>
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-[54px] lg:leading-[1.1]">
            {PERSONAL_INFO.name}
          </h1>

          {/* Animated Professional Role Highlight */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
            <span className="text-sm font-medium text-[#A9B8CA] sm:text-base">
              Focused on
            </span>
            <div className="relative inline-flex h-8 min-w-[205px] items-center justify-center overflow-hidden rounded-lg border border-[#00D9E8]/30 bg-[#13233A]/90 px-3 font-mono text-sm font-semibold text-[#36E6D2] lg:justify-start">
              <AnimatePresence mode="wait">
                <motion.span
                  key={PERSONAL_INFO.headlineRoles[roleIndex]}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                >
                  {PERSONAL_INFO.headlineRoles[roleIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </div>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A9B8CA] sm:text-[17px] lg:mx-0 mx-auto">
            {PERSONAL_INFO.heroIntro}
          </p>

          {/* Education Summary Pill */}
          <div className="mt-5 inline-flex flex-wrap items-center justify-center gap-2.5 rounded-2xl border border-[#00D9E8]/20 bg-[#13233A]/75 px-4 py-2.5 text-xs sm:text-sm lg:justify-start">
            <GraduationCap
              className="h-4 w-4 shrink-0 text-[#00D9E8]"
              aria-hidden="true"
            />
            <span className="font-medium text-[#F8FAFC]">
              {PERSONAL_INFO.degreeShort}
            </span>
            <span className="text-[#A9B8CA]/60">·</span>
            <span className="text-[#A9B8CA]">{PERSONAL_INFO.university}</span>
            <span className="rounded-md border border-[#36E6D2]/30 bg-[#36E6D2]/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#36E6D2]">
              Graduated
            </span>
          </div>

          {/* 4 Required Action Buttons */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#00D9E8] to-[#36E6D2] px-5 py-3 text-sm font-semibold text-[#080F1E] shadow-lg shadow-[#00D9E8]/20 transition-all hover:-translate-y-0.5 hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9E8]"
            >
              <FolderGit2 className="h-4 w-4" aria-hidden="true" />
              <span>View Projects</span>
              <ArrowDown
                className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={PERSONAL_INFO.resumeUrl}
              download={PERSONAL_INFO.resumeFilename}
              className="inline-flex items-center gap-2 rounded-xl border border-[#00D9E8]/30 bg-[#13233A]/90 px-5 py-3 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#00D9E8]/60 hover:bg-[#101D32] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9E8]"
            >
              <Download className="h-4 w-4 text-[#00D9E8]" aria-hidden="true" />
              <span>Download Resume</span>
            </a>

            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abhishek Kumar GitHub Profile"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#101D32]/85 px-4 py-3 text-sm font-medium text-[#F8FAFC] transition-all hover:-translate-y-0.5 hover:border-[#00D9E8]/45 hover:bg-[#13233A]"
            >
              <GithubIcon className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#A9B8CA]" aria-hidden="true" />
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Abhishek Kumar LinkedIn Profile"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#00D9E8]/25 bg-[#00D9E8]/[0.08] px-4 py-3 text-sm font-medium text-[#00D9E8] transition-all hover:-translate-y-0.5 hover:border-[#00D9E8]/55 hover:bg-[#00D9E8]/15"
            >
              <LinkedinIcon className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
