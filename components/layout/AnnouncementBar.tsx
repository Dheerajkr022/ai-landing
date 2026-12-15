import { ArrowRight, Clapperboard } from "lucide-react";
import { heroContent } from "@/lib/courseContent";

export function AnnouncementBar() {
  return (
    <div className="border-b border-white/10 bg-[#080B22] px-3 py-2 text-center text-xs font-medium text-[#B8BCD1] sm:px-4 sm:text-sm">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-2.5 gap-y-1">
        <span className="inline-flex items-center gap-1.5">
          <Clapperboard
            className="h-3.5 w-3.5 shrink-0 text-[#FFD45A]"
            aria-hidden="true"
          />
          <span className="sm:hidden">
            AI Editing Lab · 14 Modules · ₹897 One-Time
          </span>
          <span className="hidden sm:inline">{heroContent.announcementText}</span>
        </span>
        <a
          href="#pricing"
          className="inline-flex items-center gap-1 font-semibold text-[#25D9FF] transition-colors hover:text-[#F8F8FF]"
        >
          <span>View Offer</span>
          <ArrowRight className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
