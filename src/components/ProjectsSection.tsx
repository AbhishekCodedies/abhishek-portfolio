"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart3,
  CheckCircle2,
  Eye,
  ExternalLink,
  Film,
  FolderGit2,
  Vote,
  X,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import { FEATURED_PROJECTS, type ProjectItem } from "@/data/portfolio";
import { Reveal } from "@/components/ui/MotionPrimitives";
import { SectionHeading } from "@/components/ui/SectionHeading";

const CARD_GRADIENTS: Record<ProjectItem["accent"], string> = {
  cyan: "from-[#00D9E8]/20 via-[#101D32]/95 to-[#36E6D2]/15",
  mint: "from-[#36E6D2]/20 via-[#101D32]/95 to-[#00D9E8]/15",
  sky: "from-sky-400/20 via-[#101D32]/95 to-[#00D9E8]/15",
};

const BADGE_GLOWS: Record<ProjectItem["accent"], string> = {
  cyan: "border-[#00D9E8]/35 text-[#00D9E8] bg-[#080F1E]/90",
  mint: "border-[#36E6D2]/35 text-[#36E6D2] bg-[#080F1E]/90",
  sky: "border-sky-400/35 text-sky-300 bg-[#080F1E]/90",
};

const PROJECT_ICONS: Record<ProjectItem["iconName"], typeof Film> = {
  film: Film,
  dashboard: BarChart3,
  vote: Vote,
};

const emptySubscribe = () => () => {};

export function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  const modalContent = (
    <AnimatePresence>
      {activeProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[28px] border border-[#00D9E8]/25 bg-[#101D32] p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
              className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#13233A] text-[#A9B8CA] transition-colors hover:text-[#F8FAFC]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#00D9E8]">
              {activeProject.category}
            </span>
            <h3
              id="project-modal-title"
              className="mt-2 pr-10 text-2xl font-bold text-[#F8FAFC]"
            >
              {activeProject.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-[#A9B8CA]">
              {activeProject.shortDescription}
            </p>

            <div className="mt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#A9B8CA]">
                Core Capabilities
              </h4>
              <ul className="mt-2.5 space-y-2 text-sm text-[#F8FAFC]">
                {activeProject.focusAreas.map((area, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#36E6D2]"
                      aria-hidden="true"
                    />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              <div className="flex flex-wrap gap-1.5">
                {activeProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#00D9E8]/20 bg-[#13233A] px-2.5 py-1 font-mono text-xs text-[#A9B8CA]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {activeProject.liveUrl ? (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#00D9E8] to-[#36E6D2] px-4 py-2 text-xs font-semibold text-[#080F1E] transition-all hover:brightness-110"
                  >
                    <span>{activeProject.liveLabel ?? "Live Demo"}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
                {activeProject.githubUrl ? (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#13233A] px-4 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#00D9E8]/45"
                  >
                    <GithubIcon className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub Repository</span>
                  </a>
                ) : null}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <section id="projects" className="scroll-mt-24 py-16 sm:py-20">
      <SectionHeading
        kicker="Featured Projects"
        title="Selected machine learning, analytics, and software projects."
        description="Real-world applications spanning content-based machine learning recommendations, business KPI dashboards, and C++ systems engineering."
        icon={FolderGit2}
        accentClass="text-[#00D9E8] border-[#00D9E8]/30 bg-[#00D9E8]/10"
      />

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {FEATURED_PROJECTS.map((project, idx) => {
          const ProjectIcon = PROJECT_ICONS[project.iconName];
          return (
            <Reveal key={project.id} delay={idx * 0.06} className="h-full">
              <article className="group flex h-full flex-col justify-between rounded-[28px] border border-[#00D9E8]/18 bg-gradient-to-b from-[#13233A]/95 to-[#101D32]/90 p-5 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1.5 hover:border-[#00D9E8]/45 hover:shadow-2xl hover:shadow-[#00D9E8]/10 sm:p-6">
                <div>
                  {/* Project Thumbnail / Visual Header */}
                  <div
                    className={`relative flex h-44 flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-[#00D9E8]/15 bg-gradient-to-br ${CARD_GRADIENTS[project.accent]}`}
                  >
                    <div
                      aria-hidden="true"
                      className="bg-engineering-grid absolute inset-0 opacity-60"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute -top-10 -left-10 h-32 w-32 rounded-full bg-[#00D9E8]/15 blur-2xl transition-transform duration-500 group-hover:scale-125"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-[#36E6D2]/15 blur-2xl transition-transform duration-500 group-hover:scale-125"
                    />
                    <div
                      className={`relative flex h-12 w-12 items-center justify-center rounded-2xl border shadow-lg backdrop-blur-md transition-transform duration-300 group-hover:scale-110 ${BADGE_GLOWS[project.accent]}`}
                    >
                      <ProjectIcon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <span
                      className={`relative rounded-xl border px-3.5 py-1.5 font-mono text-[11px] font-semibold tracking-[0.16em] shadow-lg backdrop-blur-md ${BADGE_GLOWS[project.accent]}`}
                    >
                      {project.badgeText}
                    </span>
                  </div>

                  {/* Category & Title */}
                  <div className="mt-5 flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-wider text-[#00D9E8]">
                      {project.category}
                    </span>
                    <ProjectIcon
                      className="h-4 w-4 shrink-0 text-[#A9B8CA]"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#F8FAFC] transition-colors group-hover:text-[#00D9E8]">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#A9B8CA]">
                    {project.shortDescription}
                  </p>
                </div>

                <div className="mt-6">
                  {/* Tech Stack Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#00D9E8]/15 bg-[#080F1E]/75 px-2.5 py-1 font-mono text-[11px] text-[#A9B8CA]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-4">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#00D9E8] to-[#36E6D2] px-3.5 py-2 text-xs font-semibold text-[#080F1E] shadow-md shadow-[#00D9E8]/20 transition-all hover:-translate-y-0.5 hover:brightness-110"
                      >
                        <span>{project.liveLabel ?? "Live Demo"}</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : null}

                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#080F1E]/70 px-3.5 py-2 text-xs font-medium text-[#F8FAFC] transition-all hover:-translate-y-0.5 hover:border-[#00D9E8]/45 hover:bg-[#080F1E]"
                      >
                        <GithubIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>GitHub Repository</span>
                      </a>
                    ) : null}

                    {project.showViewProject ? (
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#00D9E8]/25 bg-[#080F1E]/70 px-3.5 py-2 text-xs font-medium text-[#F8FAFC] transition-all hover:-translate-y-0.5 hover:border-[#00D9E8]/55 hover:bg-[#080F1E]"
                      >
                        <Eye className="h-3.5 w-3.5 text-[#00D9E8]" aria-hidden="true" />
                        <span>View Project</span>
                      </button>
                    ) : null}
                  </div>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      {/* Project Details Modal */}
      {mounted ? createPortal(modalContent, document.body) : null}
    </section>
  );
}
