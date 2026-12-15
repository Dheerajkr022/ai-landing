"use client";

import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { siteConfig } from "@/lib/siteConfig";

export type OfferCountdownState =
  | { status: "unconfigured" }
  | { status: "loading" }
  | {
      status: "active";
      days: number;
      hours: number;
      minutes: number;
      seconds: number;
      totalSecondsLeft: number;
      formattedLocalEnd: string;
    }
  | {
      status: "expired";
      formattedLocalEnd: string;
    };

const STORAGE_KEY = "skillblaze_offer_cycle_ends_at";
const emptySubscribe = () => () => {};

let memoryCycleTargetMs: number | null = null;
let reloadScheduled = false;

export function padTwo(n: number): string {
  return String(n).padStart(2, "0");
}

function getOrCreateLoopTarget(durationMs: number, forceReset = false): number {
  const now = Date.now();
  if (typeof window === "undefined") return now + durationMs;

  if (!forceReset) {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = Number(raw);
        if (Number.isFinite(parsed) && parsed > now && parsed <= now + durationMs + 5000) {
          memoryCycleTargetMs = parsed;
          return parsed;
        }
      }
    } catch {
      // Ignore storage access restrictions
    }

    if (memoryCycleTargetMs && memoryCycleTargetMs > now) {
      return memoryCycleTargetMs;
    }
  }

  const nextTarget = now + durationMs;
  memoryCycleTargetMs = nextTarget;
  try {
    window.localStorage.setItem(STORAGE_KEY, String(nextTarget));
  } catch {
    // Ignore storage access restrictions
  }
  return nextTarget;
}

export function useOfferCountdown(): OfferCountdownState {
  const rawDeadline = siteConfig.offerEndsAt;
  const parsedFixedTarget = rawDeadline ? Date.parse(rawDeadline) : NaN;
  const hasFixedDeadline = Number.isFinite(parsedFixedTarget);
  const loopDurationMs =
    !hasFixedDeadline && siteConfig.offerLoopMinutes > 0
      ? siteConfig.offerLoopMinutes * 60 * 1000
      : 0;
  const isLoopMode = !hasFixedDeadline && loopDurationMs > 0;
  const isEnabled = hasFixedDeadline || isLoopMode;

  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [tickState, setTickState] = useState<{
    nowMs: number;
    targetMs: number;
  } | null>(null);

  useEffect(() => {
    if (!isEnabled) return;

    let intervalId: number | undefined;

    const resolveTarget = () =>
      hasFixedDeadline
        ? parsedFixedTarget
        : getOrCreateLoopTarget(loopDurationMs);

    const tick = () => {
      const current = Date.now();
      const target = resolveTarget();

      if (isLoopMode && current >= target) {
        if (!reloadScheduled) {
          reloadScheduled = true;
          getOrCreateLoopTarget(loopDurationMs, true);
          window.location.reload();
        }
        return;
      }

      setTickState({ nowMs: current, targetMs: target });

      if (hasFixedDeadline && current >= target && intervalId !== undefined) {
        window.clearInterval(intervalId);
        intervalId = undefined;
      }
    };

    const initialTimer = window.setTimeout(tick, 0);
    intervalId = window.setInterval(tick, 1000);

    return () => {
      window.clearTimeout(initialTimer);
      if (intervalId !== undefined) window.clearInterval(intervalId);
    };
  }, [isEnabled, hasFixedDeadline, parsedFixedTarget, isLoopMode, loopDurationMs]);

  const activeTargetMs = tickState?.targetMs ?? null;

  const formattedLocalEnd = useMemo(() => {
    if (!isClient || !activeTargetMs) return "";
    try {
      return new Intl.DateTimeFormat(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      }).format(new Date(activeTargetMs));
    } catch {
      return "";
    }
  }, [isClient, activeTargetMs]);

  if (!isEnabled) {
    return { status: "unconfigured" };
  }

  if (!isClient || !tickState) {
    return { status: "loading" };
  }

  const diff = tickState.targetMs - tickState.nowMs;
  if (diff <= 0) {
    return { status: "expired", formattedLocalEnd };
  }

  const totalSecondsLeft = Math.floor(diff / 1000);
  const days = Math.floor(totalSecondsLeft / 86400);
  const hours = Math.floor((totalSecondsLeft % 86400) / 3600);
  const minutes = Math.floor((totalSecondsLeft % 3600) / 60);
  const seconds = totalSecondsLeft % 60;

  return {
    status: "active",
    days,
    hours,
    minutes,
    seconds,
    totalSecondsLeft,
    formattedLocalEnd,
  };
}
