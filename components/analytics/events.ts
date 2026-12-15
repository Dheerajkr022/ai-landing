import { siteConfig } from "@/lib/siteConfig";

export type CTALocation =
  | "announcement"
  | "header"
  | "hero"
  | "curriculum"
  | "preview"
  | "pricing"
  | "final"
  | "sticky";

export type AnalyticsEventName =
  | "view_item"
  | "view_course_content"
  | "play_course_preview"
  | "view_project"
  | "click_enroll"
  | "begin_checkout";

type EventPayload = {
  course_name: string;
  currency: string;
  value: number;
  cta_location?: CTALocation;
  item_name?: string;
  page_variant?: string;
};

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
  }
}

const firedOnce = new Set<string>();

function dispatchToProviders(eventName: AnalyticsEventName, payload: EventPayload) {
  if (typeof window === "undefined") return;

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...payload,
    });
  }

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);
  }

  if (typeof window.fbq === "function") {
    if (eventName === "view_item") {
      window.fbq("track", "ViewContent", {
        content_name: payload.course_name,
        currency: payload.currency,
        value: payload.value,
      });
    } else if (eventName === "begin_checkout") {
      window.fbq("track", "InitiateCheckout", {
        content_name: payload.course_name,
        currency: payload.currency,
        value: payload.value,
      });
    } else {
      window.fbq("trackCustom", eventName, payload);
    }
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  options?: {
    ctaLocation?: CTALocation;
    itemName?: string;
    pageVariant?: string;
    onceKey?: string;
  },
) {
  if (typeof window === "undefined") return;

  if (options?.onceKey) {
    if (firedOnce.has(options.onceKey)) return;
    firedOnce.add(options.onceKey);
  }

  const payload: EventPayload = {
    course_name: siteConfig.courseName,
    currency: siteConfig.currency,
    value: siteConfig.priceValue,
    ...(options?.ctaLocation ? { cta_location: options.ctaLocation } : {}),
    ...(options?.itemName ? { item_name: options.itemName } : {}),
    ...(options?.pageVariant ? { page_variant: options.pageVariant } : {}),
  };

  dispatchToProviders(eventName, payload);
}
