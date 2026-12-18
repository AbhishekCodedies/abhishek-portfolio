"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, Download } from "lucide-react";
import { NAV_ITEMS, PERSONAL_INFO } from "@/data/portfolio";

export function Navbar() {
  const [activeSection, setActiveSection] = useState<string>("#about");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const sectionIds = NAV_ITEMS.map((item) => item.href.replace("#", ""));
      let current = "#about";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 180) {
            current = `#${id}`;
          }
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    const id = href.replace("#", "");
    setActiveSection(href);
    setTimeout(() => {
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.replaceState(null, "", href);
      }
    }, 60);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 flex flex-col items-center px-4 pt-3 sm:pt-4">
      <nav
        aria-label="Primary Navigation"
        className={`flex w-full max-w-6xl items-center justify-between rounded-2xl border px-4 py-2.5 transition-all duration-300 backdrop-blur-xl ${
          scrolled
            ? "border-[#00D9E8]/25 bg-[#101D32]/90 shadow-2xl shadow-black/50"
            : "border-[#00D9E8]/15 bg-[#101D32]/70 shadow-lg shadow-black/30"
        }`}
      >
        {/* Brand Monogram */}
        <a
          href="#top"
          onClick={(e) => handleNavClick(e, "#top")}
          className="group flex items-center gap-2.5 rounded-xl px-1.5 py-1 text-sm font-semibold text-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9E8]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#00D9E8]/35 bg-gradient-to-br from-[#00D9E8]/20 to-[#36E6D2]/15 font-mono text-xs font-bold text-[#00D9E8] transition-transform group-hover:scale-105">
            {PERSONAL_INFO.initials}
          </span>
          <span className="hidden tracking-tight sm:inline">
            {PERSONAL_INFO.name}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.href;
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative rounded-xl px-3.5 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#00D9E8] ${
                    isActive
                      ? "text-[#00D9E8]"
                      : "text-[#A9B8CA] hover:bg-white/[0.06] hover:text-[#F8FAFC]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-xl border border-[#00D9E8]/30 bg-[#00D9E8]/10"
                    />
                  )}
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right Actions */}
        <div className="flex items-center gap-2">
          <a
            href={PERSONAL_INFO.resumeUrl}
            download={PERSONAL_INFO.resumeFilename}
            className="hidden items-center gap-1.5 rounded-xl border border-[#00D9E8]/35 bg-[#00D9E8]/10 px-3.5 py-2 text-xs font-semibold text-[#00D9E8] transition-all hover:border-[#36E6D2]/60 hover:bg-[#00D9E8]/20 sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#00D9E8]/20 bg-[#13233A]/80 text-[#F8FAFC] transition-colors hover:bg-[#13233A] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="mt-2 w-full max-w-6xl overflow-hidden rounded-2xl border border-[#00D9E8]/25 bg-[#101D32]/95 p-3 shadow-2xl backdrop-blur-2xl lg:hidden"
          >
            <ul className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                      activeSection === item.href
                        ? "border border-[#00D9E8]/30 bg-[#00D9E8]/10 text-[#00D9E8]"
                        : "text-[#A9B8CA] hover:bg-white/[0.06] hover:text-[#F8FAFC]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-2.5 border-t border-white/10 pt-2.5 sm:hidden">
              <a
                href={PERSONAL_INFO.resumeUrl}
                download={PERSONAL_INFO.resumeFilename}
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#00D9E8]/35 bg-[#00D9E8]/10 px-4 py-2.5 text-sm font-semibold text-[#00D9E8]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
