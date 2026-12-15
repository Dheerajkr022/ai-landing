import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/siteConfig";
import { AnalyticsProvider } from "@/components/analytics/AnalyticsProvider";
import { MotionConfigWrapper } from "@/components/ui/MotionPrimitives";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["500", "700"],
});

export const viewport: Viewport = {
  themeColor: "#050510",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: "AI Editing Lab – Master Video Editing with AI | SkillBlaze",
  description:
    "Master practical video editing and AI creative workflows across desktop (Premiere Pro, DaVinci Resolve, Filmora) and mobile (VN Editor, Insta Edits). 14 modules, 150+ lessons, 21+ hours for ₹897 one-time.",
  alternates: {
    canonical: "/ai-editing-lab",
  },
  openGraph: {
    type: "website",
    title: "AI Editing Lab – Master Video Editing with AI | SkillBlaze",
    description:
      "14 modules, 150+ lessons, 21+ hours of practical video editing and AI workflows across mobile and desktop. One-time ₹897 payment with no upsells.",
    siteName: "SkillBlaze",
    images: [
      {
        url: "/images/skillblaze/hero-studio.jpg",
        width: 1672,
        height: 941,
        alt: "SkillBlaze AI Editing Lab: Mobile + Desktop",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Editing Lab – Master Video Editing with AI | SkillBlaze",
    description:
      "Learn practical video editing and AI workflows across mobile and desktop in 14 structured modules (150+ lessons) for a one-time ₹897 payment.",
    images: ["/images/skillblaze/hero-studio.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#050510] text-[#F8F8FF] selection:bg-[#8B35FF]/40 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[#FFD45A] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#050510]"
        >
          Skip to main content
        </a>
        <AnalyticsProvider />
        <MotionConfigWrapper>{children}</MotionConfigWrapper>
      </body>
    </html>
  );
}
