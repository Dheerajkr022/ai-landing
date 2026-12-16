import Image from "next/image";
import { Check, Gift, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";
import { pricingInclusions } from "@/lib/courseContent";
import { SectionHeading, GlowCard } from "@/components/ui/SectionHeading";
import { EnrollButton } from "@/components/ui/EnrollButton";
import { CountdownTimer } from "@/components/ui/CountdownTimer";
import { RevealSection } from "@/components/ui/MotionPrimitives";

export function PricingSection() {
  return (
    <section id="pricing" className="scroll-mt-20 border-y border-white/10 bg-[#080B22]/60 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            eyebrow="Complete Course · One Payment · No Upsells"
            title="Get the Complete AI Editing Lab Course"
            description="Everything in AI Editing Lab: Mobile + Desktop is unlocked in a single payment — no hidden fees and no compulsory upgrades."
            accent="yellow"
          />
        </RevealSection>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          <RevealSection className="lg:col-span-7">
            <GlowCard
              highlight
              className="flex h-full flex-col justify-between p-6 sm:p-10"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-[#25D9FF] uppercase">
                      AI Editing Lab: Mobile + Desktop
                    </p>
                    <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-4xl font-extrabold tracking-tight text-[#FFD45A] sm:text-5xl">
                        {siteConfig.priceFormatted}
                      </span>
                      <span className="text-xl font-semibold text-[#B8BCD1]/75 line-through sm:text-2xl">
                        <span className="sr-only">Regular price </span>
                        {siteConfig.compareAtPriceFormatted}
                      </span>
                      <span className="text-sm font-medium text-[#B8BCD1]">
                        One-time payment
                      </span>
                    </div>
                  </div>

                  <span className="rounded-full border border-[#FFD45A]/35 bg-[#FFD45A]/15 px-3.5 py-1.5 text-xs font-bold tracking-wide text-[#FFD45A] uppercase">
                    Intro Price
                  </span>
                </div>

                <div className="mt-6">
                  <CountdownTimer />
                </div>

                <ul className="mt-7 space-y-3" aria-label="What is included">
                  {pricingInclusions.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm text-[#F8F8FF] sm:text-base"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#25D9FF]/15 text-[#25D9FF]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <EnrollButton
                  location="pricing"
                  variant="yellow"
                  size="lg"
                  fullWidth
                />
                <p className="mt-3 flex items-center justify-center gap-2 text-center text-xs text-[#B8BCD1] sm:text-sm">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-[#25D9FF]" aria-hidden="true" />
                  <span>
                    Verified Razorpay checkout · Course access details shown at checkout.
                  </span>
                </p>
              </div>
            </GlowCard>
          </RevealSection>

          <RevealSection delay={0.1} className="flex flex-col gap-6 lg:col-span-5">
            <div className="relative flex flex-col items-start gap-4 overflow-hidden rounded-2xl border border-[#FFD45A]/55 bg-gradient-to-br from-[#231908] via-[#10152E] to-[#190f2e] p-5 shadow-[0_0_45px_rgba(255,212,90,0.16)] sm:flex-row sm:items-center sm:gap-5 sm:p-6">
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#FFD45A] via-[#FF4FD8] to-[#8B35FF]"
              />
              <div className="w-28 shrink-0 overflow-hidden rounded-xl border border-[#FFD45A]/45 bg-[#050510] shadow-[0_12px_30px_rgba(255,212,90,0.22)]">
                <Image
                  src={siteConfig.assets.ebookCover}
                  alt="The Art of Video Editing: From Cuts to Stories free eBook cover"
                  width={512}
                  height={768}
                  sizes="112px"
                  className="h-auto w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD45A] px-3 py-1 text-[11px] font-extrabold tracking-wider text-[#050510] uppercase shadow-[0_4px_16px_rgba(255,212,90,0.35)]">
                  <Gift className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Free With Course</span>
                </div>
                <h3 className="mt-2.5 text-lg font-bold text-[#F8F8FF] sm:text-xl">
                  The Art of Video Editing eBook
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#F8F8FF]/85">
                  &ldquo;From Cuts to Stories&rdquo; — included{" "}
                  <span className="font-semibold text-[#FFD45A]">100% free</span>{" "}
                  at no extra cost with your enrollment.
                </p>
              </div>
            </div>

            <GlowCard className="flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#FFD45A] uppercase">
                  Verified Credential
                </p>
                <h3 className="mt-1 text-lg font-bold text-[#F8F8FF]">
                  Certificate of Completion
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#B8BCD1]">
                  Earn your official SkillBlaze AI Editing Lab Certificate upon completing the course modules.
                </p>
              </div>

              <div className="mt-4 overflow-hidden rounded-xl border border-white/15 bg-[#050510]">
                <Image
                  src={siteConfig.assets.certificateSample}
                  alt="Sample SkillBlaze AI Editing Lab Certificate of Completion"
                  width={1536}
                  height={1024}
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="h-auto w-full object-cover"
                />
              </div>
            </GlowCard>
          </RevealSection>
        </div>
      </div>
    </section>
  );
}
