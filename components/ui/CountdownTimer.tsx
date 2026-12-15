"use client";

import { Clock, ShieldCheck } from "lucide-react";
import { padTwo, useOfferCountdown } from "@/lib/countdown";

export function CountdownTimer() {
  const countdown = useOfferCountdown();

  if (countdown.status === "unconfigured") {
    return (
      <div className="inline-flex items-center gap-2 rounded-xl border border-[#25D9FF]/25 bg-[#080B22]/80 px-4 py-2.5 text-sm text-[#B8BCD1]">
        <ShieldCheck className="h-4 w-4 shrink-0 text-[#25D9FF]" aria-hidden="true" />
        <span>One-time payment · Complete 14-module access with no upsells</span>
      </div>
    );
  }

  if (countdown.status === "loading") {
    return null;
  }

  if (countdown.status === "expired") {
    return (
      <div
        role="status"
        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#080B22] px-4 py-2.5 text-sm text-[#B8BCD1]"
      >
        <Clock className="h-4 w-4 shrink-0 text-[#FFD45A]" aria-hidden="true" />
        <span>The scheduled offer window has ended. Current pricing is shown at checkout.</span>
      </div>
    );
  }

  const units = [
    { label: "Days", value: padTwo(countdown.days) },
    { label: "Hours", value: padTwo(countdown.hours) },
    { label: "Mins", value: padTwo(countdown.minutes) },
    { label: "Secs", value: padTwo(countdown.seconds) },
  ];

  return (
    <div
      className="rounded-2xl border border-[#FFD45A]/30 bg-[#080B22]/90 p-4"
      aria-label={`Offer ends in ${countdown.days} days, ${countdown.hours} hours, ${countdown.minutes} minutes`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#B8BCD1]">
        <span className="inline-flex items-center gap-1.5 font-semibold tracking-wider text-[#FFD45A] uppercase">
          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
          Offer ends
        </span>
        {countdown.formattedLocalEnd ? (
          <span>{countdown.formattedLocalEnd}</span>
        ) : null}
      </div>

      <div aria-live="off" className="mt-3 grid grid-cols-4 gap-2 text-center">
        {units.map((u) => (
          <div
            key={u.label}
            className="rounded-xl border border-white/10 bg-[#10152E] px-2 py-2"
          >
            <div className="font-mono text-lg font-bold text-[#F8F8FF] sm:text-xl">
              {u.value}
            </div>
            <div className="text-[11px] text-[#B8BCD1]">{u.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
