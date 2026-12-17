# SkillBlaze – AI Editing Lab Landing Page

CRO-focused redesign of the **SkillBlaze AI Editing Lab: Mobile + Desktop** course landing page, built with Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, and Lucide React.

## Features

- **Verified Course Content (`lib/courseContent.ts`)**: All 14 modules (150+ lessons), 4-stage learning journey, 5-step AI short-film workflow, AI showcase videos, 5 practical project previews, instructor credentials for **Prashaant C Raval**, free eBook & certificate bonuses, and all 14 FAQs collected directly from `skillblaze.net`.
- **Conversion-First Narrative**: Hero with above-the-fold ₹897 offer and course preview → Value proposition → AI in Action gallery → Filterable 14-module curriculum → AI short-film workflow → Course intro video → 4-stage learning journey → 5 project showcase lightbox previews → Instructor trust → Pricing & bonuses → FAQ accordion → Final CTA.
- **Sticky Mobile CTA**: Appears on mobile once the hero CTA scrolls out of view and automatically hides when the pricing or footer sections are visible.
- **Configurable Checkout & Real Countdown**:
  - `NEXT_PUBLIC_CHECKOUT_URL`: Optional override for the checkout URL; defaults directly to the verified Razorpay link (`https://rzp.io/rzp/AI-editing-lab`) without needing `.env.local`.
  - `NEXT_PUBLIC_OFFER_ENDS_AT`: Optional fixed ISO 8601 deadline timestamp (takes precedence if set).
  - `NEXT_PUBLIC_OFFER_LOOP_MINUTES`: Rolling countdown duration in minutes (`10` by default when `NEXT_PUBLIC_OFFER_ENDS_AT` is blank); automatically reloads the page and resets the timer when it reaches zero.
- **Analytics Hooks (`components/analytics/`)**: Unified GTM / GA4 / Meta Pixel tracking (`view_item`, `view_course_content`, `play_course_preview`, `view_project`, `click_enroll`, `begin_checkout`) with duplicate-fire prevention.
- **Accessibility & Reduced Motion**: Keyboard-accessible accordions, tabs, and video lightbox (`Escape` to close), semantic landmarks, visible focus rings, screen-reader-safe countdown (`aria-live="off"`), and `MotionConfig reducedMotion="user"`.

## Local Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. *(Optional)* Configure environment variables only if you want to customize analytics IDs or override the default Razorpay checkout link / 10-minute timer (`cp .env.example .env.local`):
   Variables:
   - `NEXT_PUBLIC_CHECKOUT_URL` — Payment checkout link (`https://rzp.io/rzp/AI-editing-lab`)
   - `NEXT_PUBLIC_OFFER_ENDS_AT` — Optional fixed ISO timestamp (e.g. `2026-12-31T23:59:59+05:30`)
   - `NEXT_PUBLIC_GTM_ID` — Optional Google Tag Manager ID
   - `NEXT_PUBLIC_GA4_ID` — Optional GA4 Measurement ID (when not using GTM)
   - `NEXT_PUBLIC_META_PIXEL_ID` — Optional Meta Pixel ID
   - `NEXT_PUBLIC_SITE_URL` — Canonical site URL (default `https://www.skillblaze.net`)

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Build and lint for production:
   ```bash
   npm run lint
   npm run build
   npm start
   ```

## Project Structure

```text
app/
  layout.tsx
  page.tsx
  ai-editing-lab/
    page.tsx
  thank-you/
    page.tsx
  ael-thankyou/
    page.tsx
  globals.css
components/
  analytics/
    AnalyticsProvider.tsx
    events.ts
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
    Accordion.tsx
    CountdownTimer.tsx
    EnrollButton.tsx
    MotionPrimitives.tsx
    ProjectLightbox.tsx
    SectionHeading.tsx
    VideoPreview.tsx
lib/
  siteConfig.ts
  courseContent.ts
public/images/skillblaze/
```
