"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  BarChart3,
  Braces,
  Cpu,
  Database,
  Globe,
  Server,
  Sparkles,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES, type SkillCategory } from "@/data/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CATEGORY_ICONS: Record<string, typeof Braces> = {
  languages: Braces,
  frontend: Globe,
  backend: Server,
  databases: Database,
  analytics: BarChart3,
  tools: Wrench,
  "core-cs": Cpu,
};

const ACCENT_MAP: Record<
  SkillCategory["accent"],
  { border: string; iconBg: string; pill: string }
> = {
  cyan: {
    border: "hover:border-[#00D9E8]/45",
    iconBg: "border-[#00D9E8]/30 bg-[#00D9E8]/10 text-[#00D9E8]",
    pill: "border-[#00D9E8]/20 bg-[#101D32]/90 text-[#F8FAFC]",
  },
  mint: {
    border: "hover:border-[#36E6D2]/45",
    iconBg: "border-[#36E6D2]/30 bg-[#36E6D2]/10 text-[#36E6D2]",
    pill: "border-[#36E6D2]/20 bg-[#101D32]/90 text-[#F8FAFC]",
  },
  sky: {
    border: "hover:border-sky-400/45",
    iconBg: "border-sky-400/30 bg-sky-400/10 text-sky-300",
    pill: "border-sky-400/20 bg-[#101D32]/90 text-[#F8FAFC]",
  },
};

export function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const visibleCategories =
    selectedCategory === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === selectedCategory);

  return (
    <section id="skills" className="scroll-mt-24 py-16 sm:py-20">
      <SectionHeading
        kicker="Technical Skills"
        title="Software engineering, data analytics, and core CS."
        description="Structured technical capabilities across languages, backend APIs, business intelligence dashboards, and relational databases."
        icon={Sparkles}
        accentClass="text-[#00D9E8] border-[#00D9E8]/30 bg-[#00D9E8]/10"
      />

      {/* Interactive Filter Bar */}
      <div className="mb-8 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedCategory("all")}
          className={`rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all sm:text-sm ${
            selectedCategory === "all"
              ? "border-[#00D9E8]/45 bg-[#00D9E8]/15 text-[#00D9E8] shadow-sm"
              : "border-[#00D9E8]/15 bg-[#101D32]/80 text-[#A9B8CA] hover:border-[#00D9E8]/35 hover:text-[#F8FAFC]"
          }`}
        >
          All Categories ({SKILL_CATEGORIES.length})
        </button>
        {SKILL_CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setSelectedCategory(category.id)}
            className={`rounded-xl border px-3.5 py-2 text-xs font-medium transition-all sm:text-sm ${
              selectedCategory === category.id
                ? "border-[#00D9E8]/45 bg-[#00D9E8]/15 text-[#00D9E8] shadow-sm"
                : "border-[#00D9E8]/15 bg-[#101D32]/80 text-[#A9B8CA] hover:border-[#00D9E8]/35 hover:text-[#F8FAFC]"
            }`}
          >
            {category.title}
          </button>
        ))}
      </div>

      {/* Bento Grid of Skill Categories */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
        {visibleCategories.map((category, index) => {
          const Icon = CATEGORY_ICONS[category.id] ?? Braces;
          const accent = ACCENT_MAP[category.accent];
          const span =
            visibleCategories.length === 1
              ? "sm:col-span-2 lg:col-span-12"
              : (category.spanClass ?? "lg:col-span-4");

          return (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.03 }}
              className={span}
            >
              <div
                className={`group flex h-full flex-col justify-between rounded-[24px] border border-[#00D9E8]/18 bg-[#13233A]/85 p-6 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:bg-[#13233A] ${accent.border}`}
              >
                <div>
                  <div className="mb-4 flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${accent.iconBg}`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-[#F8FAFC] sm:text-lg">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[#A9B8CA]">
                        {category.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${accent.pill}`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
