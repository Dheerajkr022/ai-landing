"use client";

import { useState } from "react";
import {
  Lightbulb,
  ImagePlus,
  Video,
  Volume2,
  Film,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { shortFilmWorkflow } from "@/lib/courseContent";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealSection } from "@/components/ui/MotionPrimitives";
import { EnrollButton } from "@/components/ui/EnrollButton";

const stepIcons = [Lightbulb, ImagePlus, Video, Volume2, Film];

const stepAccents = [
  "border-[#25D9FF]/40 bg-[#25D9FF]/12 text-[#25D9FF]",
  "border-[#B44CFF]/40 bg-[#8B35FF]/20 text-[#d9a8ff]",
  "border-[#FF4FD8]/40 bg-[#FF4FD8]/12 text-[#ff9ce8]",
  "border-[#FFD45A]/40 bg-[#FFD45A]/12 text-[#FFD45A]",
  "border-[#25D9FF]/40 bg-gradient-to-br from-[#8B35FF]/25 to-[#25D9FF]/15 text-[#F8F8FF]",
];

export function ShortFilmWorkflow() {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeStep = shortFilmWorkflow[activeStepIndex] ?? shortFilmWorkflow[0];
  const ActiveIcon = stepIcons[activeStepIndex] ?? Film;
  const activeAccent = stepAccents[activeStepIndex] ?? stepAccents[0];

  const goPrev = () =>
    setActiveStepIndex((prev) =>
      prev === 0 ? shortFilmWorkflow.length - 1 : prev - 1,
    );

  const goNext = () =>
    setActiveStepIndex((prev) =>
      prev === shortFilmWorkflow.length - 1 ? 0 : prev + 1,
    );

  return (
    <section className="border-y border-white/10 bg-[#080B22]/60 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            eyebrow="AI Short-Film Creation Included"
            title="From First Prompt to Final AI Short Film"
            description="Follow a structured five-stage production pipeline inside Module 10 — turning an idea into planned shots, generated visuals, layered sound design, and a finished film."
            accent="purple"
          />
        </RevealSection>

        <div className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Interactive Pipeline Inspector + NLE Timeline Strip */}
          <div className="order-1 min-w-0 lg:order-2 lg:col-span-7">
            <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#050510] p-3.5 shadow-[0_24px_80px_rgba(139,53,255,0.18)] sm:p-6">
              <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-4">
                <div className="flex min-w-0 items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#25D9FF]"
                  />
                  <span className="truncate font-mono text-[11px] font-semibold tracking-wider text-[#B8BCD1] uppercase sm:text-xs">
                    Module 10 · Step {activeStep.step}/05
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous workflow step"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#10152E] text-[#F8F8FF] transition-colors hover:border-[#25D9FF]/50"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next workflow step"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-[#10152E] text-[#F8F8FF] transition-colors hover:border-[#25D9FF]/50"
                  >
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Active Stage Detail Card (fixed height across all 5 steps via grid stacking) */}
              <div className="mt-4 flex flex-col justify-between rounded-2xl border border-white/10 bg-gradient-to-br from-[#10152E] via-[#0B0F26] to-[#140e2e] p-4 sm:mt-5 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${activeAccent}`}
                      >
                        <ActiveIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="font-mono text-xs font-bold tracking-wider text-[#25D9FF] uppercase">
                          Stage {activeStep.step}
                        </p>
                        <p className="truncate text-xs font-medium text-[#FFD45A]">
                          {activeStep.moduleRef}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={goNext}
                      className="hidden shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-white/15 bg-[#050510]/70 px-3 py-1.5 text-xs font-medium whitespace-nowrap text-[#B8BCD1] transition-colors hover:border-[#25D9FF]/50 hover:text-[#F8F8FF] sm:inline-flex"
                    >
                      <span>
                        {activeStepIndex < shortFilmWorkflow.length - 1
                          ? `Next: ${shortFilmWorkflow[activeStepIndex + 1].shortLabel}`
                          : `Restart: ${shortFilmWorkflow[0].shortLabel}`}
                      </span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>

                  {/* Stack all 5 steps in one grid cell so container height never shifts */}
                  <div className="mt-5 grid">
                    {shortFilmWorkflow.map((step, idx) => {
                      const isCurrent = idx === activeStepIndex;
                      return (
                        <div
                          key={step.step}
                          aria-hidden={!isCurrent}
                          className={`col-start-1 row-start-1 transition-opacity duration-200 ${
                            isCurrent
                              ? "opacity-100"
                              : "pointer-events-none invisible opacity-0 select-none"
                          }`}
                        >
                          <h3 className="text-xl font-bold tracking-tight text-[#F8F8FF] sm:text-2xl">
                            {step.title}
                          </h3>
                          <p className="mt-2.5 text-sm leading-relaxed text-[#B8BCD1] sm:text-base">
                            {step.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-6">
                  <EnrollButton location="curriculum" size="md" />
                </div>
              </div>

              {/* Interactive NLE Timeline Track Strip */}
              <div className="mt-4 rounded-2xl border border-white/10 bg-[#080B22] p-2.5 sm:p-3">
                <div className="mb-2.5 flex min-w-0 items-center justify-between gap-2 text-xs">
                  <span className="min-w-0 truncate font-semibold text-[#F8F8FF]">
                    {activeStep.title}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] font-semibold text-[#FFD45A]">
                    Step {activeStep.step}/05
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-1 sm:gap-1.5">
                  {shortFilmWorkflow.map((step, idx) => {
                    const isCurrent = idx === activeStepIndex;
                    return (
                      <button
                        key={step.step}
                        type="button"
                        onClick={() => setActiveStepIndex(idx)}
                        className={`min-w-0 cursor-pointer rounded-xl border px-1 py-1.5 text-center transition-all sm:px-2.5 sm:py-2 ${
                          isCurrent
                            ? "border-[#25D9FF]/70 bg-gradient-to-r from-[#8B35FF]/40 to-[#25D9FF]/20 text-[#F8F8FF] shadow-[0_0_16px_rgba(37,217,255,0.2)]"
                            : "border-white/10 bg-[#10152E]/80 text-[#B8BCD1] hover:border-white/25 hover:text-[#F8F8FF]"
                        }`}
                      >
                        <div className="font-mono text-[10px] font-bold text-[#FFD45A]">
                          {step.step}
                        </div>
                        <div className="mt-0.5 truncate text-[10px] font-medium sm:text-[11px]">
                          {step.shortLabel}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Left: Vertical Step-by-Step Pipeline Selector (desktop only; mobile uses the interactive carousel card) */}
          <div className="hidden lg:block lg:order-1 lg:col-span-5">
            <div className="relative space-y-3">
              {shortFilmWorkflow.map((item, idx) => {
                const Icon = stepIcons[idx] ?? Film;
                const isSelected = idx === activeStepIndex;

                return (
                  <div
                    key={item.step}
                    className={`overflow-hidden rounded-2xl border transition-colors ${
                      isSelected
                        ? "border-[#8B35FF]/70 bg-[#10152E] shadow-[0_10px_35px_rgba(139,53,255,0.18)]"
                        : "border-white/10 bg-[#10152E]/65 hover:border-white/20"
                    }`}
                  >
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setActiveStepIndex(idx)}
                      className="flex w-full cursor-pointer items-start gap-3.5 p-4 text-left"
                    >
                      <span
                        className={`mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                          isSelected
                            ? "border-[#25D9FF]/50 bg-[#8B35FF]/25 text-[#25D9FF]"
                            : "border-white/10 bg-[#080B22] text-[#B8BCD1]"
                        }`}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-bold tracking-wider text-[#25D9FF] uppercase">
                            Step {item.step}
                          </span>
                          <span className="text-[11px] font-medium text-[#FFD45A]">
                            {item.moduleRef}
                          </span>
                        </div>

                        <h3 className="mt-1 text-base font-bold text-[#F8F8FF]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-[#B8BCD1]">
                          {item.description}
                        </p>
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
