export const siteConfig = {
  brandName: "SkillBlaze",
  courseName: "AI Editing Lab",
  courseFullTitle: "AI Editing Lab: Mobile + Desktop",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://www.skillblaze.net",
  checkoutUrl:
    process.env.NEXT_PUBLIC_CHECKOUT_URL?.trim() ||
    "https://rzp.io/rzp/AI-editing-lab",
  offerEndsAt: process.env.NEXT_PUBLIC_OFFER_ENDS_AT?.trim() || "",
  offerLoopMinutes: Number(process.env.NEXT_PUBLIC_OFFER_LOOP_MINUTES ?? "10") || 0,
  currency: "INR" as const,
  priceValue: 897,
  priceFormatted: "₹897",
  compareAtPriceFormatted: "₹1,397",
  primaryCtaLabel: "Enrol Now – ₹897",
  secondaryCtaLabel: "Explore Course Content",
  analytics: {
    gtmId: process.env.NEXT_PUBLIC_GTM_ID?.trim() || "",
    ga4Id: process.env.NEXT_PUBLIC_GA4_ID?.trim() || "",
    metaPixelId: process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || "1390810052334049",
  },
  contact: {
    email: "skillblaze.ai@gmail.com",
    phoneDisplay: "+91 99208 99207",
    whatsappUrl:
      "https://api.whatsapp.com/send?phone=9920899207&text=Hi%20SkillBlazeTeam%20requesting%20a%20callback.%20Thanks.",
    whatsappEnrolledUrl:
      "https://api.whatsapp.com/send?phone=9920899207&text=Hello%20I%20have%20enrolled%20in%20AI%20Editing%20Lab%20My%20Name%20is%20%3A%20",
    whatsappLiveClassesUrl:
      "https://api.whatsapp.com/send?phone=9920899207&text=Hello%20I%20have%20enrolled%20in%20AI%20Editing%20Lab.%20I%20am%20interested%20in%20Live%20Classes.%20My%20Name%20is%20%3A%20",
    whatsappCommunityUrl: "https://chat.whatsapp.com/KXaNoYlPt4K379rXbvNwjd",
    coursePortalUrl:
      "https://www.skillblaze.net/challenge-page/ai-editing-lab?programId=69e7a6ec-c84b-4586-bfeb-b7ea73f05c36",
  },
  socialLinks: [
    { label: "YouTube", href: "https://www.youtube.com/@SkillBlazeAI" },
    { label: "Instagram", href: "https://www.instagram.com/skillblazeai" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/skillblazeai/" },
    { label: "Facebook", href: "https://www.facebook.com/SkillBlazeAI/" },
    { label: "X", href: "https://x.com/skillblazeai" },
  ],
  legalLinks: [
    { label: "Contact Us", href: "https://www.skillblaze.net/contact-us" },
    { label: "Terms & Conditions", href: "https://www.skillblaze.net/terms-and-conditions" },
    { label: "Refund Policy", href: "https://www.skillblaze.net/refund-policy" },
    { label: "Privacy Policy", href: "https://www.skillblaze.net/privacy-policy" },
    { label: "Shipping & Delivery", href: "https://www.skillblaze.net/shipping-and-delivery" },
    { label: "SkillBlaze FAQ", href: "https://www.skillblaze.net/faq" },
  ],
  platformLinks: [
    { label: "SkillBlaze Home", href: "https://www.skillblaze.net" },
    { label: "All Courses", href: "https://www.skillblaze.net/courses" },
    { label: "Free Preview", href: "https://www.skillblaze.net/free-preview" },
    { label: "Blogs", href: "https://www.skillblaze.net/blog" },
  ],
  navLinks: [
    { label: "Course", href: "#course" },
    { label: "What You'll Learn", href: "#what-youll-learn" },
    { label: "Projects", href: "#projects" },
    { label: "Instructor", href: "#instructor" },
    { label: "FAQ", href: "#faq" },
  ],
  assets: {
    logo: "/images/skillblaze/skillblaze-logo.png",
    heroStudio: "/images/skillblaze/hero-studio.jpg",
    courseThumbnail: "/images/skillblaze/course-thumbnail.png",
    instructorPortrait: "/images/skillblaze/instructor-prashaant.jpg",
    certificateSample: "/images/skillblaze/certificate-sample.jpg",
    ebookCover: "/images/skillblaze/ebook-cover.png",
    heroVideo: {
      poster: "/images/skillblaze/poster-hero-video.jpg",
      src: "https://video.wixstatic.com/video/b02035_6d770c42f54b41d78dc7d0c35f094639/480p/mp4/file.mp4",
      title: "AI Editing Lab Showreel Video",
    },
    introVideo: {
      poster: "/images/skillblaze/poster-intro.jpg",
      src: "https://video.wixstatic.com/video/b02035_8ed1438992a84cceb5b2c222adef7940/480p/mp4/file.mp4",
      title: "AI Editing Lab Course Intro Video",
    },
  },
} as const;

export function isCheckoutConfigured(): boolean {
  return Boolean(siteConfig.checkoutUrl && /^https?:\/\//i.test(siteConfig.checkoutUrl));
}
