import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { AmbientOrbs } from "@/components/ui/MotionPrimitives";
import { Footer } from "@/components/layout/Footer";
import { ThankYouContent } from "@/components/sections/ThankYouContent";

export const metadata: Metadata = {
  title: "Thank You for Enrolling – AI Editing Lab | SkillBlaze",
  description:
    "Welcome to SkillBlaze AI Editing Lab: Mobile + Desktop. Watch your onboarding videos, access the course portal, and join the community.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ThankYouPage() {
  return (
    <div id="top" className="relative flex min-h-screen flex-col">
      <AmbientOrbs />

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050510]/85 backdrop-blur-lg">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="Back to AI Editing Lab course page"
            className="flex shrink-0 items-center rounded-lg focus-visible:outline-2 focus-visible:outline-[#25D9FF]"
          >
            <Image
              src={siteConfig.assets.logo}
              alt="SkillBlaze"
              width={680}
              height={178}
              preload={true}
              className="h-6 w-auto sm:h-7 lg:h-8"
            />
          </Link>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#10152E] px-3.5 py-2 text-xs font-semibold text-[#F8F8FF] transition-colors hover:border-[#25D9FF]/50 sm:text-sm"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Course Page</span>
          </Link>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        <ThankYouContent />
      </main>

      <Footer />
    </div>
  );
}
