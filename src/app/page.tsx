import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { EducationSection } from "@/components/EducationSection";
import { CertificationsSection } from "@/components/CertificationsSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#080F1E] text-[#F8FAFC]">
      {/* Ambient Navy & Cyan Mesh + Subtle Engineering Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="bg-engineering-grid absolute inset-0 opacity-45" />
        <div className="absolute -top-44 -left-36 h-[500px] w-[500px] rounded-full bg-[#00D9E8]/12 blur-[140px]" />
        <div className="absolute top-[22%] -right-40 h-[460px] w-[460px] rounded-full bg-[#36E6D2]/10 blur-[140px]" />
        <div className="absolute bottom-[-180px] left-1/3 h-[440px] w-[540px] rounded-full bg-[#101D32]/80 blur-[140px]" />
      </div>

      <Navbar />

      <main className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <EducationSection />
        <CertificationsSection />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
}
