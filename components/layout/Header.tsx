"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { siteConfig } from "@/lib/siteConfig";
import { EnrollButton } from "@/components/ui/EnrollButton";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("#course");
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = siteConfig.navLinks.map((l) => l.href.replace("#", ""));
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 },
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.documentElement.setAttribute("data-mobile-menu-open", "true");
      document.body.style.overflow = "hidden";
    } else {
      document.documentElement.removeAttribute("data-mobile-menu-open");
      document.body.style.overflow = "";
    }
    return () => {
      document.documentElement.removeAttribute("data-mobile-menu-open");
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
          scrolled
            ? "border-white/12 bg-[#050510]/92 backdrop-blur-lg shadow-[0_8px_32px_rgba(0,0,0,0.45)]"
            : "border-white/5 bg-[#050510]/75 backdrop-blur-md"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <a
            href="#top"
            onClick={() => setMobileOpen(false)}
            aria-label="SkillBlaze AI Editing Lab home"
            className="flex min-w-0 shrink-0 items-center gap-2 rounded-lg focus-visible:outline-2 focus-visible:outline-[#25D9FF]"
          >
            <Image
              src={siteConfig.assets.logo}
              alt="SkillBlaze"
              width={680}
              height={178}
              preload={true}
              className="h-6 w-auto sm:h-7 lg:h-8"
            />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-3.5 md:flex lg:gap-6"
          >
            {siteConfig.navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`whitespace-nowrap rounded-lg px-2 py-1 text-[13px] font-medium transition-colors lg:text-sm ${
                    isActive
                      ? "bg-white/8 text-[#25D9FF]"
                      : "text-[#B8BCD1] hover:text-[#F8F8FF]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
            <EnrollButton
              location="header"
              ariaLabel="Enrol Now – ₹897"
              label={
                <>
                  <span className="hidden lg:inline">Enrol Now – ₹897</span>
                  <span className="lg:hidden">Enrol ₹897</span>
                </>
              }
              size="sm"
              className="whitespace-nowrap"
            />

            <button
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-[#10152E] text-[#F8F8FF] transition-colors hover:border-white/30 md:hidden"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-white/5"
        >
          <div
            className="h-full origin-left bg-gradient-to-r from-[#25D9FF] via-[#8B35FF] to-[#FF4FD8] transition-transform duration-150"
            style={{ transform: `scaleX(${scrollProgress})` }}
          />
        </div>

        <AnimatePresence>
          {mobileOpen ? (
            <motion.nav
              id="mobile-nav-drawer"
              aria-label="Mobile navigation"
              initial={prefersReduced ? false : { opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-white/10 bg-[#080B22]/98 backdrop-blur-xl md:hidden"
            >
              <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
                {siteConfig.navLinks.map((link) => {
                  const isActive = activeSection === link.href;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-3 text-base font-medium transition-colors ${
                        isActive
                          ? "bg-[#8B35FF]/20 text-[#25D9FF]"
                          : "text-[#F8F8FF] hover:bg-white/5"
                      }`}
                    >
                      <span>{link.label}</span>
                    </a>
                  );
                })}

                <div className="mt-3 border-t border-white/10 pt-4">
                  <EnrollButton location="header" fullWidth size="md" />
                </div>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>

      {mobileOpen ? (
        <div
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 top-16 z-30 bg-[#050510]/65 backdrop-blur-xs md:hidden"
        />
      ) : null}
    </>
  );
}
