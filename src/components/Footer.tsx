import { Sparkles } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#00D9E8]/15 py-8 text-xs text-[#A9B8CA] sm:text-sm">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p>
          © {year} {PERSONAL_INFO.name}. All rights reserved.
        </p>
        <p className="inline-flex items-center gap-1.5 text-[#A9B8CA]">
          <Sparkles className="h-3.5 w-3.5 text-[#00D9E8]" aria-hidden="true" />
          <span>Built with Next.js, TypeScript, Tailwind CSS & Framer Motion</span>
        </p>
      </div>
    </footer>
  );
}
