"use client";

import type { ReactNode } from "react";
import { ArrowRight, AlertTriangle } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { siteConfig, isCheckoutConfigured } from "@/lib/siteConfig";
import { trackEvent, type CTALocation } from "@/components/analytics/events";

type EnrollButtonProps = {
  location: CTALocation;
  label?: ReactNode;
  ariaLabel?: string;
  variant?: "primary" | "yellow" | "secondary";
  size?: "sm" | "md" | "lg";
  className?: string;
  fullWidth?: boolean;
};

const sizeClasses = {
  sm: "px-4 py-2 text-sm gap-1.5",
  md: "px-6 py-3.5 text-sm sm:text-base gap-2",
  lg: "px-7 py-4 text-base sm:text-lg gap-2.5",
};

const variantClasses = {
  primary:
    "bg-gradient-to-r from-[#8B35FF] via-[#B44CFF] to-[#FF4FD8] text-[#F8F8FF] shadow-[0_8px_30px_rgba(139,53,255,0.38)] hover:shadow-[0_10px_36px_rgba(180,76,255,0.55)] border border-white/15",
  yellow:
    "bg-[#FFD45A] text-[#050510] font-bold shadow-[0_8px_30px_rgba(255,212,90,0.3)] hover:bg-[#ffe07d] border border-[#FFD45A]",
  secondary:
    "bg-[#10152E] text-[#F8F8FF] border border-[#25D9FF]/35 hover:border-[#25D9FF]/80 hover:bg-[#151c3d]",
};

export function EnrollButton({
  location,
  label = siteConfig.primaryCtaLabel,
  ariaLabel,
  variant = "primary",
  size = "md",
  className = "",
  fullWidth = false,
}: EnrollButtonProps) {
  const prefersReduced = useReducedMotion();
  const configured = isCheckoutConfigured();
  const isDev = process.env.NODE_ENV === "development";

  if (!configured) {
    return (
      <div className={fullWidth ? "w-full" : "inline-flex flex-col items-start gap-1.5"}>
        <button
          type="button"
          disabled
          aria-disabled="true"
          className={`inline-flex items-center justify-center rounded-xl font-semibold opacity-60 cursor-not-allowed bg-[#10152E] text-[#B8BCD1] border border-white/15 ${sizeClasses[size]} ${fullWidth ? "w-full" : ""} ${className}`}
        >
          <span>{label}</span>
        </button>
        {isDev ? (
          <span className="inline-flex items-center gap-1.5 text-xs text-[#FFD45A]">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            Dev warning: Set NEXT_PUBLIC_CHECKOUT_URL to enable checkout.
          </span>
        ) : null}
      </div>
    );
  }

  const handleClick = () => {
    trackEvent("click_enroll", { ctaLocation: location });
    trackEvent("begin_checkout", { ctaLocation: location });
  };

  return (
    <motion.a
      href={siteConfig.checkoutUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={handleClick}
      whileHover={prefersReduced ? undefined : { y: -1.5, scale: 1.01 }}
      whileTap={prefersReduced ? undefined : { scale: 0.985 }}
      transition={{ duration: 0.16 }}
      className={`group relative inline-flex items-center justify-center overflow-hidden rounded-xl font-semibold tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-[#25D9FF] ${sizeClasses[size]} ${variantClasses[variant]} ${fullWidth ? "w-full" : ""} ${className}`}
    >
      {variant !== "secondary" ? (
        <span
          aria-hidden="true"
          className={`animate-cta-shine pointer-events-none absolute inset-y-0 left-0 w-1/2 ${
            variant === "yellow"
              ? "bg-gradient-to-r from-transparent via-white/55 to-transparent"
              : "bg-gradient-to-r from-transparent via-white/30 to-transparent"
          }`}
        />
      ) : null}
      <span className="relative z-10">{label}</span>
      <ArrowRight
        className="relative z-10 h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </motion.a>
  );
}
