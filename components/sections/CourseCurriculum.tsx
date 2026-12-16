"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, PlayCircle, Check } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  curriculumHighlights,
  curriculumModules,
  curriculumToolsMarquee,
  type CurriculumModule,
} from "@/lib/courseContent";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EnrollButton } from "@/components/ui/EnrollButton";
import { trackEvent } from "@/components/analytics/events";

type StageFilter =
  | "All"
  | "Foundation"
  | "Desktop Tools"
  | "Mobile Tools"
  | "Practical Projects";

const INITIAL_VISIBLE_COUNT = 3;

const stageFilters: StageFilter[] = [
  "All",
  "Foundation",
  "Desktop Tools",
  "Mobile Tools",
  "Practical Projects",
];

const stageBadgeColors: Record<CurriculumModule["stage"], string> = {
  Foundation: "border-[#25D9FF]/30 bg-[#25D9FF]/10 text-[#25D9FF]",
  "Desktop Tools": "border-[#8B35FF]/35 bg-[#8B35FF]/15 text-[#d9a8ff]",
  "Mobile Tools": "border-[#FF4FD8]/35 bg-[#FF4FD8]/15 text-[#ff9ce8]",
  "Practical Projects": "border-[#FFD45A]/35 bg-[#FFD45A]/15 text-[#FFD45A]",
};

export function CourseCurriculum() {
  const [selectedStage, setSelectedStage] = useState<StageFilter>("All");
  const [openModule, setOpenModule] = useState<string | null>(null);
  const [showAllModules, setShowAllModules] = useState(false);
  const prefersReduced = useReducedMotion();

  const filteredModules =
    selectedStage === "All"
      ? curriculumModules
      : curriculumModules.filter((m) => m.stage === selectedStage);

  const canCollapse =
    selectedStage === "All" && filteredModules.length > INITIAL_VISIBLE_COUNT;

  const visibleModules =
    canCollapse && !showAllModules
      ? filteredModules.slice(0, INITIAL_VISIBLE_COUNT)
      : filteredModules;

  const remainingCount = filteredModules.length - INITIAL_VISIBLE_COUNT;

  const handleToggleModule = (modNumber: string) => {
    trackEvent("view_course_content", {
      itemName: `Module ${modNumber}`,
      onceKey: `view_curriculum_${modNumber}`,
    });
    setOpenModule((prev) => (prev === modNumber ? null : modNumber));
  };

  const handleToggleShowAll = () => {
    const next = !showAllModules;
    setShowAllModules(next);
    if (next) {
      trackEvent("view_course_content", {
        itemName: "Expand All Modules",
        onceKey: "expand_all_modules",
      });
    }
  };

  return (
    <section id="curriculum" className="scroll-mt-20 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Complete 14-Module Curriculum"
          title="What’s Included in AI Editing Lab"
          description={
            <>
              <strong className="font-semibold text-[#25D9FF]">14 modules</strong>,{" "}
              <strong className="font-semibold text-[#FFD45A]">150+ video lessons</strong>, and{" "}
              <strong className="font-semibold text-[#d9a8ff]">21+ hours of learning</strong>{" "}
              covering creative foundations, desktop tools, mobile editing, and complete{" "}
              <strong className="font-semibold text-[#25D9FF]">AI projects</strong>.
            </>
          }
        />

        <div className="marquee-mask mt-8 space-y-3 overflow-hidden py-1">
          {/* Row 1: Core Topics (slow left marquee) */}
          <div className="marquee-group overflow-hidden">
            <div className="animate-marquee-left flex w-max motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-2">
              <div className="flex shrink-0 items-center gap-3 pr-3 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0">
                {curriculumHighlights.map((topic) => (
                  <span
                    key={`row1-a-${topic}`}
                    className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/12 bg-[#10152E]/95 px-4 py-2 text-xs font-medium text-[#F8F8FF] sm:text-sm"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#25D9FF]" aria-hidden="true" />
                    <span>{topic}</span>
                  </span>
                ))}
              </div>
              <div
                aria-hidden="true"
                className="flex shrink-0 items-center gap-3 pr-3 motion-reduce:hidden"
              >
                {curriculumHighlights.map((topic) => (
                  <span
                    key={`row1-b-${topic}`}
                    className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-white/12 bg-[#10152E]/95 px-4 py-2 text-xs font-medium text-[#F8F8FF] sm:text-sm"
                  >
                    <Check className="h-3.5 w-3.5 shrink-0 text-[#25D9FF]" aria-hidden="true" />
                    <span>{topic}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Row 2: Software & Practical Projects (slow right marquee) */}
          <div className="marquee-group overflow-hidden">
            <div className="animate-marquee-right flex w-max motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-2">
              <div className="flex shrink-0 items-center gap-3 pr-3 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0">
                {curriculumToolsMarquee.map((item) => (
                  <span
                    key={`row2-a-${item}`}
                    className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#8B35FF]/25 bg-[#080B22]/95 px-4 py-2 text-xs font-medium text-[#B8BCD1] sm:text-sm"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B44CFF]"
                    />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
              <div
                aria-hidden="true"
                className="flex shrink-0 items-center gap-3 pr-3 motion-reduce:hidden"
              >
                {curriculumToolsMarquee.map((item) => (
                  <span
                    key={`row2-b-${item}`}
                    className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-[#8B35FF]/25 bg-[#080B22]/95 px-4 py-2 text-xs font-medium text-[#B8BCD1] sm:text-sm"
                  >
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#B44CFF]"
                    />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter curriculum by learning stage"
          className="mt-10 flex flex-wrap justify-center gap-2"
        >
          {stageFilters.map((stage) => {
            const active = selectedStage === stage;
            return (
              <button
                key={stage}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  setSelectedStage(stage);
                  if (stage === "All") {
                    setShowAllModules(false);
                  }
                  trackEvent("view_course_content", {
                    itemName: `Filter: ${stage}`,
                    onceKey: "view_curriculum_tab",
                  });
                }}
                className={`cursor-pointer rounded-xl px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#8B35FF] text-[#F8F8FF] shadow-[0_4px_20px_rgba(139,53,255,0.4)]"
                    : "border border-white/10 bg-[#10152E]/80 text-[#B8BCD1] hover:border-white/25 hover:text-[#F8F8FF]"
                }`}
              >
                {stage}
              </button>
            );
          })}
        </div>

        <div className="mt-8 space-y-3">
          {visibleModules.map((mod) => {
            const isOpen = openModule === mod.number;
            const panelId = `module-panel-${mod.number}`;
            const triggerId = `module-trigger-${mod.number}`;

            return (
              <div
                key={mod.number}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  isOpen
                    ? "border-[#8B35FF]/55 bg-[#10152E]"
                    : "border-white/10 bg-[#10152E]/70 hover:border-white/20"
                }`}
              >
                <h3>
                  <button
                    id={triggerId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => handleToggleModule(mod.number)}
                    className="flex w-full cursor-pointer flex-col gap-3 px-5 py-4 text-left sm:flex-row sm:items-center sm:justify-between sm:px-6 sm:py-5"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${stageBadgeColors[mod.stage]}`}
                        >
                          {mod.stage}
                        </span>
                        <span className="text-xs font-medium text-[#B8BCD1]">
                          {mod.stepCount} {mod.stepCount === 1 ? "lesson" : "lessons"}
                        </span>
                      </div>
                      <p className="text-base font-semibold text-[#F8F8FF] sm:text-lg">
                        {mod.title}
                      </p>
                      <p className="text-sm text-[#B8BCD1]">{mod.summary}</p>
                    </div>

                    <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#25D9FF]">
                      <span>{isOpen ? "Hide lessons" : "View lessons"}</span>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.22 }}
                      className="overflow-hidden"
                    >
                      <ul className="grid gap-2 border-t border-white/10 px-5 py-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-3">
                        {mod.lessons.map((lesson) => (
                          <li
                            key={lesson}
                            className="flex items-start gap-2 rounded-xl border border-white/5 bg-[#080B22]/80 px-3 py-2 text-xs text-[#B8BCD1] sm:text-sm"
                          >
                            <PlayCircle
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#B44CFF]"
                              aria-hidden="true"
                            />
                            <span>{lesson}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {canCollapse ? (
          <div className="mt-6 flex flex-col items-center justify-center gap-2 text-center">
            <button
              type="button"
              onClick={handleToggleShowAll}
              aria-expanded={showAllModules}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#25D9FF]/35 bg-[#10152E] px-5 py-3 text-sm font-semibold text-[#F8F8FF] transition-colors hover:border-[#25D9FF]/70 hover:bg-[#171f42]"
            >
              {showAllModules ? (
                <>
                  <span>Show Less (Modules 1–3)</span>
                  <ChevronUp className="h-4 w-4 text-[#25D9FF]" aria-hidden="true" />
                </>
              ) : (
                <>
                  <span>Read More · Show All {remainingCount} Remaining Modules (4–14)</span>
                  <ChevronDown className="h-4 w-4 text-[#25D9FF]" aria-hidden="true" />
                </>
              )}
            </button>
            {!showAllModules ? (
              <p className="text-xs text-[#B8BCD1]">
                Includes Premiere Pro, DaVinci Resolve, Filmora, VN Editor, Insta Edits &amp; 5 Practical Projects
              </p>
            ) : null}
          </div>
        ) : null}

        <div className="mt-10 flex flex-col items-center justify-center gap-3 text-center">
          <p className="text-sm text-[#B8BCD1]">
            All 14 modules and 150+ lessons unlock together — no hidden upgrades.
          </p>
          <EnrollButton location="curriculum" size="md" />
        </div>
      </div>
    </section>
  );
}
