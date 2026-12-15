# SkillBlaze – AI Editing Lab Landing Page Redesign
## CRO-focused website implementation brief

## 1. Project objective

Redesign the existing SkillBlaze AI Editing Lab landing page into a premium, modern, high-conversion sales page.

The current page already contains useful course information, but its presentation is visually crowded, the text is difficult to scan, sections compete for attention, and the primary purchase journey is not prominent enough. Keep the existing course offer and information architecture, but reorganize and rewrite the presentation for clarity, trust, and conversion.

**Primary business goal:** increase completed course purchases.
**Primary CTA:** Enrol Now / Get Instant Access.
**Offer shown in the supplied reference:** ₹897 one-time payment.
**Audience:** people interested in learning AI tools, video editing, short-form content creation, and practical creative skills. Do not invent demographic claims.

Do not build a generic SaaS landing page. This is a direct-response course sales page.

---

## 2. Mandatory technology stack

- Next.js (latest stable version available in the project; App Router)
- React
- TypeScript
- Tailwind CSS
- Framer Motion for purposeful UI and scroll animations
- Lucide React for icons
- Use reusable, accessible React components
- Use a payment-provider checkout URL supplied by the project owner; do not fabricate a payment integration or payment URL

Use Server Components by default. Add `"use client"` only to components that require state, browser APIs, animation, or interaction.

---

## 3. Visual direction and design system

### Overall look
Create a premium, cinematic, futuristic creative-learning aesthetic. The page should feel like a high-quality AI/video production product, not a cheap template or an over-decorated gaming page.

### Colour palette
- Main background: near-black `#050510`
- Secondary background: deep navy `#080B22`
- Elevated cards: `#10152E`
- Electric purple: `#8B35FF`
- Neon violet: `#B44CFF`
- Cyan: `#25D9FF`
- Magenta: `#FF4FD8`
- Main text: `#F8F8FF`
- Secondary text: `#B8BCD1`
- Offer/highlight accent: warm yellow `#FFD45A`

Use gradients sparingly for emphasis, borders, CTA surfaces, and atmospheric lighting. Maintain strong text contrast and readable font sizes.

### Typography
Use a modern geometric sans-serif such as Geist or Inter. Use a clear hierarchy:
- Large, concise hero headline
- Short supporting copy
- Strong section headings
- Readable body copy
- Clearly differentiated labels, price, and CTA text

Avoid excessive all-caps, multiple competing typefaces, tiny text, and text placed over visually noisy backgrounds.

### Background and effects
- Deep navy/black base with subtle radial purple and cyan glows
- Soft blurred gradient orbs, low-opacity grid/noise texture, and restrained light streaks
- Subtle neon edge treatment on selected cards
- Smooth hover transitions and restrained glow
- Avoid constant flashing, excessive particles, heavy blur, and effects that reduce readability

---

## 4. CRO principles – non-negotiable

1. Every section must support the purchase decision: explain value, demonstrate the course, build trust, handle objections, or present the offer.
2. Keep one primary CTA label consistent throughout the page: **Enrol Now – ₹897** (or a shorter consistent variant such as **Get Instant Access**).
3. Repeat the primary CTA at logical decision points, not after every small block.
4. Make the price, one-time payment model, included content, and next step easy to understand.
5. Show real course previews, project screenshots, instructor information, and genuine student proof where available.
6. Do not fabricate testimonials, student counts, ratings, placement claims, earnings claims, accreditation, or guarantees.
7. Do not use fake countdowns, fake stock counters, fake visitor notifications, or reset timers that mislead visitors.
8. Keep the page fast, mobile-first, accessible, and easy to navigate.
9. Use concise copy and short paragraphs. Make important benefits scannable.
10. Make the checkout action obvious and minimize distractions around the purchase CTA.

---

## 5. Recommended page structure and content

### A. Announcement strip
A slim top strip for a real offer or course announcement.
- Example: “AI Editing Lab – Complete Course Access”
- Only show a deadline or limited-time claim if it is genuine and configured by the owner.

### B. Header / navigation
- SkillBlaze logo on the left
- Anchor links: Course, What You’ll Learn, Projects, Instructor, FAQ
- Primary CTA on the right: “Enrol Now – ₹897”
- On mobile, use a compact menu and keep a clear purchase CTA visible.
- Header can become sticky after scrolling, without covering content.

### C. Hero section – above the fold
This is the most important conversion section.

Suggested eyebrow:
“SKILLBLAZE PRESENTS · AI EDITING LAB”

Suggested headline:
**Master Video Editing. Create More with AI.**

Suggested supporting copy:
“Learn practical video editing and AI-powered creative workflows in one complete course. Explore tools, build projects, and develop skills you can use across today’s content platforms.”

Show three short proof/value points only where supported by the existing offer:
- Complete course in one payment
- Practical, project-based learning
- AI and video editing workflows

Use the existing course/showreel visual as the hero media. Prefer a real course preview or project montage over generic stock imagery. Add a clear play control and poster image; do not autoplay audio.

Primary CTA: **Enrol Now – ₹897**
Secondary CTA: **Explore Course Content**

Under the CTA, show a compact reassurance line only if accurate, such as “One-time payment · Course access details shown at checkout.” Do not promise lifetime access unless confirmed.

### D. Course outcome / value proposition
Heading: **Everything You Need to Start Creating**

Explain the practical value of learning editing and AI-assisted creation. Use 3–4 benefit cards with simple icons and concise descriptions. Avoid vague claims such as “become an expert instantly.”

### E. AI in action – examples
Retain the existing content categories visible in the reference:
- Indian Epic / mythology-style visuals
- Art / creative visuals
- Cinematic or action-style visuals
- AI-generated character or object visuals

Use actual existing examples from the course. Present them in a clean responsive image/video gallery with short captions. Do not claim every example is a student result unless verified.

### F. What’s included / complete course
Make the course contents easy to scan. Retain and organize the existing topics visible in the reference:
- Prompting and creative planning
- AI image and video generation
- Mobile video editing
- Desktop video editing
- AI short-film creation

Use a clear curriculum layout with module names, short descriptions, and optional expand/collapse details. Preserve exact module names and lesson details from the current source content where available. Do not invent lesson counts or course duration.

### G. AI short-film creation workflow
Retain the existing workflow concepts and present them as a visual step-by-step sequence:
1. Idea to planning
2. Image generation / visual creation
3. Image-to-video generation
4. Sound design and SFX
5. Editing and final assembly
6. AI image/video generation workflow or final output stage, matching the actual course curriculum

Use the exact sequence and labels from the existing course materials if they differ. Each step should have a thumbnail or representative visual and one short explanatory line.

### H. Course introduction / preview
Include the existing course intro video.
- Large video preview with play button
- Short heading: “See How the Course Works”
- CTA below the preview
- Lazy-load the video and use a poster image

### I. Learning journey
Retain the four-stage learning journey shown in the current page, with its actual stage/module names:
- Foundation / creative thinking
- Desktop editing
- Mobile editing
- Practical projects

Display as a connected timeline on desktop and a vertical step list on mobile. Confirm exact stage labels and module ranges against the current course before publishing.

### J. Project showcase
Retain the existing project examples:
- Complete AI Short Film
- AI Documentary
- Chrome Key
- Masking
- Motion and Planner Tracking

Use a polished image grid with consistent aspect ratios. Clicking a project can open a lightbox or video preview. Add concise captions. Only use real course/project assets.

### K. Instructor section
Retain the instructor information and photo from the existing page:
**Prashant C. Rawal** (verify exact spelling and credentials with the owner before publishing).

Use a professional instructor portrait, a short verified bio, relevant experience, and the teaching approach. Do not invent years of experience, client names, awards, certifications, or professional credentials. If the existing bio is too small or unclear in the screenshot, retrieve the exact copy from the current website or owner rather than guessing.

### L. Offer / pricing section
This is the main decision section. Give it a strong visual treatment without making the page feel spammy.

Suggested heading:
**Get the Complete AI Editing Lab Course**

Display:
- One-time price: **₹897**
- Clearly state what the payment includes, using only verified inclusions
- No upsell messaging if the offer truly has no upsell
- A prominent “Enrol Now – ₹897” button
- A short, accurate checkout reassurance line

The reference image presents “One Payment”, “Complete Course”, “No Upsells”, and a ₹897 sale price. Retain these claims only after confirming they remain accurate. If the old price is shown as a crossed-out price, verify that it is a genuine former selling price and not an invented anchor price.

### M. Countdown timer / urgency
Add a countdown component only for a real, owner-configured offer deadline.

Requirements:
- Deadline must come from a configurable environment variable or CMS/admin setting, for example `NEXT_PUBLIC_OFFER_ENDS_AT`.
- Display days, hours, minutes, and seconds in a compact accessible timer.
- Use the visitor’s local display format while calculating against the fixed configured timestamp.
- When the deadline expires, stop the timer and replace the urgency message with a truthful fallback. Do not reset the timer automatically.
- Do not create a fake evergreen countdown or imply that the price will rise if that is not true.
- If no verified deadline is configured, hide the countdown and use a non-time-based value message instead.
- Keep the offer price and CTA visible even when the timer is hidden.

### N. FAQ
Retain the existing FAQ section and its actual questions/answers. The screenshot’s FAQ text is too small to reliably transcribe, so retrieve the exact FAQ copy from the live page or existing content source. Do not invent answers about:
- Course duration
- Access validity
- Refunds
- Software requirements
- Device compatibility
- Certificate eligibility
- Support
- Updates
- Payment methods

Use accessible accordion rows with keyboard support and clear open/close states. Consider keeping the first relevant question open only if it improves usability.

### O. Final CTA
A concise closing section:
**Ready to Create with AI?**
“Explore the complete AI Editing Lab course and start learning practical creative workflows.”
CTA: **Enrol Now – ₹897**

### P. Footer
Retain verified SkillBlaze contact details, email, social links, legal links, and business information from the existing site. Do not invent contact details or social URLs.

---

## 6. Conversion and interaction requirements

### CTA behaviour
- All primary CTA buttons must lead to the same verified checkout destination.
- Make the checkout URL configurable, e.g. `NEXT_PUBLIC_CHECKOUT_URL`.
- If the URL is not configured, show a development-only warning and do not render a broken purchase link in production.
- Use clear hover, focus, active, and disabled states.
- On mobile, add a sticky bottom purchase bar after the hero CTA scrolls out of view. Ensure it does not cover FAQ controls or footer content.

### Sticky CTA
- Show only after the visitor scrolls past the hero CTA.
- Include concise offer label and ₹897 price.
- Respect safe-area insets on mobile.
- Provide enough bottom padding to prevent content being hidden behind it.
- Hide or adapt it when the main pricing CTA is already visible.

### Video and gallery
- Use real course videos and project media supplied by the owner.
- Lazy-load below-the-fold media.
- Provide descriptive alt text and captions.
- Avoid autoplay with sound.
- Use poster images and play buttons.

### Motion
Use Framer Motion for:
- Hero text entrance (subtle fade/slide)
- Staggered card reveals
- Section reveal on scroll
- Soft gradient/orb movement
- CTA hover/tap feedback
- Gallery/lightbox transitions

Motion should be lightweight and purposeful. Respect `prefers-reduced-motion` and disable non-essential movement for those visitors.

---

## 7. Analytics and conversion tracking

Prepare clean tracking hooks for Google Tag Manager, GA4, and Meta Pixel. Do not hardcode real IDs; use environment variables or the existing GTM installation.

Track these events:
- `view_item` or a clearly named course page view
- `view_course_content`
- `play_course_preview`
- `view_project`
- `click_enroll`
- `begin_checkout` when the checkout flow actually starts
- `purchase` only after a confirmed purchase event from the payment provider

Recommended event parameters:
- `course_name: "AI Editing Lab"`
- `currency: "INR"`
- `value: 897` (only while this is the active price)
- `cta_location` (hero, sticky, curriculum, pricing, final)
- `page_variant` if A/B testing is implemented

Avoid firing duplicate events on rerenders. Use a single analytics utility and test events in GTM Preview, GA4 DebugView, and Meta Events Manager.

Suggested environment variables:
- `NEXT_PUBLIC_GTM_ID`
- `NEXT_PUBLIC_META_PIXEL_ID`
- `NEXT_PUBLIC_GA4_ID` (only if using direct GA4 rather than routing through GTM)
- `NEXT_PUBLIC_CHECKOUT_URL`
- `NEXT_PUBLIC_OFFER_ENDS_AT`

Do not expose secret API keys in `NEXT_PUBLIC_` variables.

---

## 8. Performance, SEO, and accessibility

### Performance
- Use Next.js Image for optimized images.
- Prefer WebP/AVIF assets where supported.
- Lazy-load below-the-fold images and videos.
- Avoid oversized animation libraries or unnecessary client components.
- Set explicit image dimensions/aspect ratios to prevent layout shift.
- Optimize fonts and avoid loading too many weights.
- Aim for strong Core Web Vitals, especially on mid-range Android devices and mobile networks.

### SEO
- Page title: `AI Editing Lab – Master Video Editing with AI | SkillBlaze`
- Write a concise, accurate meta description based on the real course offer.
- Use one H1, logical H2/H3 hierarchy, canonical URL, Open Graph metadata, and descriptive image alt text.
- Add Course structured data only if all required facts are verified. Never invent ratings, reviews, provider details, or course duration.

### Accessibility
- Semantic HTML and landmarks
- Keyboard-accessible navigation, accordion, gallery, and CTA controls
- Visible focus indicators
- Sufficient text/background contrast
- Meaningful alt text
- Reduced-motion support
- Timer announced accessibly without announcing every second to screen readers

---

## 9. Responsive design requirements

Design mobile-first and test at:
- 360px
- 390px
- 430px
- 768px
- 1024px
- 1440px and wider

On mobile:
- Hero headline must remain readable without excessive line breaks.
- CTA must be visible early.
- Avoid two-column layouts that make cards too narrow.
- Use horizontal carousels only where they improve browsing; do not hide essential content inside them.
- Keep pricing, offer details, and purchase CTA easy to find.
- Ensure sticky CTA and mobile menu do not overlap.

---

## 10. Suggested component architecture

```text
app/
  layout.tsx
  page.tsx
  globals.css
components/
  layout/
    AnnouncementBar.tsx
    Header.tsx
    Footer.tsx
    MobileStickyCTA.tsx
  sections/
    HeroSection.tsx
    ValueProposition.tsx
    AIExamples.tsx
    CourseCurriculum.tsx
    ShortFilmWorkflow.tsx
    CoursePreview.tsx
    LearningJourney.tsx
    ProjectShowcase.tsx
    InstructorSection.tsx
    PricingSection.tsx
    FAQSection.tsx
    FinalCTA.tsx
  ui/
    Button.tsx
    GlowCard.tsx
    SectionHeading.tsx
    CountdownTimer.tsx
    Accordion.tsx
    VideoPreview.tsx
    ProjectLightbox.tsx
  analytics/
    AnalyticsProvider.tsx
    events.ts
  lib/
    siteConfig.ts
    courseContent.ts
```

Keep content and configuration separate from layout components so the owner can update course information, price, checkout link, and offer deadline without editing multiple components.

---

## 11. Content and asset migration checklist

Before implementation, inspect the existing SkillBlaze landing page and collect the actual:
- Logo and brand assets
- Hero/showreel media
- AI example images/videos
- Ebook cover
- Certificate image
- Course module names and lesson details
- Course intro video
- Learning journey stage names
- Project showcase images/videos
- Instructor photo and verified bio
- Exact current price and any valid former price
- Exact FAQ questions and answers
- Contact details, email, social links, policies
- Checkout/payment URL
- Any real offer expiry date

The supplied screenshot is a visual reference, not a reliable source for tiny text. Where the screenshot is unreadable, retrieve the exact text from the live website or ask the owner. Do not replace missing source details with invented copy.

---

## 12. QA and acceptance criteria

The redesign is complete only when:
- All existing important course content is retained and presented clearly.
- The hero communicates what the course is and shows the ₹897 offer.
- Every purchase CTA leads to the same verified checkout.
- Countdown uses a real fixed deadline and does not reset.
- No fake testimonials, false scarcity, fabricated credentials, or unsupported promises appear.
- Sticky mobile CTA works without obscuring content.
- FAQ and navigation work by mouse, touch, and keyboard.
- All media is optimized and lazy-loaded appropriately.
- Analytics events fire once and contain correct parameters.
- Page is responsive at all target widths.
- Reduced-motion preferences are respected.
- No broken links, placeholder images, console errors, or layout shifts remain.
- SEO metadata and accessibility basics are implemented.
- The page is tested on a real mobile viewport and a desktop viewport.

---

## 13. Implementation instruction to the developer / AI coding agent

First inspect the existing website and its assets. Reuse the existing brand identity and course content wherever possible. Then implement the new page using Next.js, React, TypeScript, Tailwind CSS, and Framer Motion.

Prioritize conversion clarity over decorative effects. Build a strong hero and pricing journey, make the course tangible through real previews and projects, establish trust with verified instructor/course information, and handle objections through the existing FAQ.

Do not remove useful content simply to make the page shorter. Reorganize it into a clear narrative:

**Attention → Course value → Demonstration → Curriculum → Proof → Instructor trust → Offer → Objection handling → Purchase.**

Deliver clean, reusable, production-ready code with responsive layouts, analytics hooks, accessible interactions, and clear setup instructions in the project README.
