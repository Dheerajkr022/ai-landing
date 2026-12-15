"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";
import { padTwo, useOfferCountdown } from "@/lib/countdown";
import { EnrollButton } from "@/components/ui/EnrollButton";

const TEN_MINUTES_SECONDS = 600;

export function MobileStickyCTA() {
  const [visible, setVisible] = useState(false);
  const prefersReduced = useReducedMotion();
  const countdown = useOfferCountdown();

  useEffect(() => {
    const heroSentinel = document.getElementById("hero-cta-sentinel");
    const pricingSection = document.getElementById("pricing");
    const footerSection = document.getElementById("site-footer");

    if (!heroSentinel) return;

    let heroPassed = false;
    let pricingVisible = false;
    let footerVisible = false;

    const updateVisibility = () => {
      const menuOpen =
        document.documentElement.getAttribute("data-mobile-menu-open") === "true";
      setVisible(heroPassed && !pricingVisible && !footerVisible && !menuOpen);
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target === heroSentinel) {
            heroPassed =
              !entry.isIntersecting && entry.boundingClientRect.top < 0;
          } else if (entry.target === pricingSection) {
            pricingVisible = entry.isIntersecting;
          } else if (entry.target === footerSection) {
            footerVisible = entry.isIntersecting;
          }
        }
        updateVisibility();
      },
      { threshold: 0.05 },
    );

    const mutationObserver = new MutationObserver(updateVisibility);
    mutationObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-mobile-menu-open"],
    });

    intersectionObserver.observe(heroSentinel);
    if (pricingSection) intersectionObserver.observe(pricingSection);
    if (footerSection) intersectionObserver.observe(footerSection);

    return () => {
      intersectionObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  const isTimerActive = countdown.status === "active";
  const isTimerExpired = countdown.status === "expired";

  const timeString = isTimerActive
    ? [
        countdown.days > 0 ? `${padTwo(countdown.days)}d` : null,
        countdown.days > 0 || countdown.hours > 0
          ? `${padTwo(countdown.hours)}h`
          : null,
        `${padTwo(countdown.minutes)}m`,
        `${padTwo(countdown.seconds)}s`,
      ]
        .filter(Boolean)
        .join(" : ")
    : "";

  const compactTime = isTimerActive
    ? `${padTwo(countdown.hours * 60 + countdown.days * 1440 + countdown.minutes)}:${padTwo(countdown.seconds)}`
    : "";

  const progressRatio = isTimerActive
    ? Math.min(1, Math.max(0, countdown.totalSecondsLeft / TEN_MINUTES_SECONDS))
    : 0;

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          initial={prefersReduced ? false : { y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={prefersReduced ? undefined : { y: 80, opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-x-0 bottom-0 z-40 overflow-hidden border-t border-white/15 bg-[#050510]/95 px-3.5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-lg shadow-[0_-10px_40px_rgba(0,0,0,0.7)] sm:px-4 md:inset-x-auto md:bottom-4 md:left-1/2 md:w-[min(46rem,calc(100%-2rem))] md:-translate-x-1/2 md:rounded-2xl md:border md:px-5 md:py-3 md:shadow-[0_16px_50px_rgba(0,0,0,0.8)]"
        >
          {isTimerActive ? (
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] bg-white/10"
            >
              <div
                className="h-full origin-left bg-gradient-to-r from-[#FFD45A] via-[#FF4FD8] to-[#8B35FF] transition-transform duration-1000 ease-linear"
                style={{ transform: `scaleX(${progressRatio})` }}
              />
            </div>
          ) : null}

          <div className="mx-auto flex items-center justify-between gap-2.5 sm:gap-4">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <p className="truncate text-xs font-semibold text-[#F8F8FF] sm:text-sm">
                  {siteConfig.courseName}
                </p>
                <span className="hidden text-xs font-bold text-[#FFD45A] md:inline">
                  · {siteConfig.priceFormatted} One-time
                </span>
              </div>

              {isTimerActive ? (
                <div className="mt-0.5 flex items-center gap-1.5 text-xs">
                  <Clock
                    className="h-3.5 w-3.5 shrink-0 text-[#FFD45A]"
                    aria-hidden="true"
                  />
                  <span className="text-[#B8BCD1]">Expires in</span>
                  <span
                    aria-live="off"
                    className="rounded border border-[#FFD45A]/35 bg-[#10152E] px-1.5 py-0.5 font-mono text-[11px] font-bold text-[#FFD45A] tabular-nums sm:hidden"
                  >
                    {compactTime}
                  </span>
                  <span
                    aria-live="off"
                    className="hidden rounded border border-[#FFD45A]/35 bg-[#10152E] px-2 py-0.5 font-mono text-xs font-bold text-[#FFD45A] tabular-nums sm:inline"
                  >
                    {timeString}
                  </span>
                </div>
              ) : isTimerExpired ? (
                <p role="status" className="mt-0.5 text-xs text-[#B8BCD1]">
                  Offer window ended · Current pricing at checkout
                </p>
              ) : (
                <p className="text-xs font-bold text-[#FFD45A]">
                  {siteConfig.priceFormatted}{" "}
                  <span className="font-normal text-[#B8BCD1]">· One-time</span>
                </p>
              )}
            </div>

            <EnrollButton
              location="sticky"
              ariaLabel="Enrol Now – ₹897"
              label={
                <>
                  <span className="hidden sm:inline">Enrol Now – ₹897</span>
                  <span className="sm:hidden">Enrol ₹897</span>
                </>
              }
              size="sm"
              className="shrink-0 whitespace-nowrap"
            />
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
