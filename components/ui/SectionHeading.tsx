import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  accent = "cyan",
}: {
  eyebrow?: string;
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
  accent?: "cyan" | "purple" | "yellow";
}) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  const badgeColor =
    accent === "yellow"
      ? "border-[#FFD45A]/30 bg-[#FFD45A]/10 text-[#FFD45A]"
      : accent === "purple"
        ? "border-[#B44CFF]/35 bg-[#8B35FF]/15 text-[#d9a8ff]"
        : "border-[#25D9FF]/30 bg-[#25D9FF]/10 text-[#25D9FF]";

  return (
    <div className={`max-w-3xl ${alignClass}`}>
      {eyebrow ? (
        <p
          className={`mb-3 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold tracking-wider uppercase ${badgeColor}`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2 className="text-2xl font-bold tracking-tight text-[#F8F8FF] sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-[#B8BCD1] sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function GlowCard({
  children,
  className = "",
  highlight = false,
}: {
  children: ReactNode;
  className?: string;
  highlight?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl bg-[#10152E]/90 backdrop-blur-sm transition-colors duration-200 ${
        highlight
          ? "border border-[#8B35FF]/50 shadow-[0_0_40px_rgba(139,53,255,0.16)]"
          : "border border-white/10 hover:border-white/20"
      } ${className}`}
    >
      {children}
    </div>
  );
}
