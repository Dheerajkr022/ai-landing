import Image from "next/image";
import { Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

const essentialPolicies = siteConfig.legalLinks.filter((link) =>
  ["Terms & Conditions", "Refund Policy", "Privacy Policy", "Contact Us"].includes(
    link.label,
  ),
);

export function Footer() {
  return (
    <footer
      id="site-footer"
      className="border-t border-white/10 bg-[#050510] pt-10 pb-24 md:pb-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex items-center rounded-lg focus-visible:outline-2 focus-visible:outline-[#25D9FF]"
            >
              <Image
                src={siteConfig.assets.logo}
                alt="SkillBlaze"
                width={680}
                height={178}
                className="h-7 w-auto"
              />
            </a>
            <p className="text-xs text-[#B8BCD1] sm:text-sm">
              AI Editing Lab: Mobile + Desktop · One-Time {siteConfig.priceFormatted}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#B8BCD1] sm:text-sm">
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F8F8FF]"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#25D9FF]" aria-hidden="true" />
              <span>{siteConfig.contact.email}</span>
            </a>
            <a
              href={siteConfig.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#F8F8FF]"
            >
              <MessageCircle className="h-4 w-4 shrink-0 text-[#FFD45A]" aria-hidden="true" />
              <span>{siteConfig.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-5 text-xs text-[#B8BCD1] sm:flex-row">
          <p>© SkillBlaze. Made With Love in India.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
            {essentialPolicies.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#F8F8FF]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
