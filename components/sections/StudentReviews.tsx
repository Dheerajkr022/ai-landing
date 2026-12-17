import { Star } from "lucide-react";
import { studentReviews, type StudentReview } from "@/lib/courseContent";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealSection } from "@/components/ui/MotionPrimitives";

function ReviewCard({ review }: { review: StudentReview }) {
  return (
    <article className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#10152E]/90 p-4 backdrop-blur-sm transition-colors hover:border-[#8B35FF]/45 sm:p-5">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div
            className="flex items-center gap-0.5 text-[#FFD45A]"
            aria-label="5 out of 5 stars"
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-3.5 w-3.5 fill-current"
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="rounded-full border border-[#25D9FF]/25 bg-[#080B22] px-2.5 py-0.5 text-[11px] font-medium text-[#25D9FF]">
            {review.tag}
          </span>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-[#F8F8FF]/90 sm:mt-3.5 sm:text-sm">
          &ldquo;{review.quote}&rdquo;
        </p>
      </div>

      <div className="mt-3.5 flex items-center gap-3 border-t border-white/10 pt-3 sm:mt-4 sm:pt-3.5">
        <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-white/20 bg-[#080B22] sm:h-10 sm:w-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={review.avatar}
            alt={`${review.name} portrait`}
            width={40}
            height={40}
            loading="lazy"
            className="h-full w-full scale-110 object-cover blur-[2px]"
          />
        </div>
        <div className="min-w-0">
          <p className="truncate text-xs font-semibold text-[#F8F8FF] sm:text-sm">
            {review.name}
          </p>
          <p className="truncate text-[11px] text-[#B8BCD1] sm:text-xs">
            {review.location}
          </p>
        </div>
      </div>
    </article>
  );
}

export function StudentReviews() {
  const rowOne = studentReviews.slice(0, 10);
  const rowTwo = studentReviews.slice(10, 20);

  return (
    <section className="border-y border-white/10 bg-[#080B22]/60 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealSection>
          <SectionHeading
            eyebrow="Learner Stories"
            title="What Students Say About Learning With Prashant Sir"
            description="Feedback from creators, beginners, and students building practical editing and AI video skills."
            accent="cyan"
          />
        </RevealSection>
      </div>

      {/* Responsive 2-Row Slow Marquee (Mobile + Laptop) */}
      <div className="marquee-mask mx-auto mt-10 max-w-[1600px] space-y-4 overflow-hidden py-1 sm:mt-12 sm:space-y-5">
        <div className="marquee-group overflow-hidden">
          <div className="animate-review-marquee-left flex w-max motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-4">
            <div className="flex shrink-0 items-stretch gap-4 pr-4 sm:gap-5 sm:pr-5 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0">
              {rowOne.map((review) => (
                <div
                  key={`m1-a-${review.id}`}
                  className="w-[275px] shrink-0 sm:w-[330px] lg:w-[370px]"
                >
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>
            <div
              aria-hidden="true"
              className="flex shrink-0 items-stretch gap-4 pr-4 sm:gap-5 sm:pr-5 motion-reduce:hidden"
            >
              {rowOne.map((review) => (
                <div
                  key={`m1-b-${review.id}`}
                  className="w-[275px] shrink-0 sm:w-[330px] lg:w-[370px]"
                >
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="marquee-group overflow-hidden">
          <div className="animate-review-marquee-right flex w-max motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-4">
            <div className="flex shrink-0 items-stretch gap-4 pr-4 sm:gap-5 sm:pr-5 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:pr-0">
              {rowTwo.map((review) => (
                <div
                  key={`m2-a-${review.id}`}
                  className="w-[275px] shrink-0 sm:w-[330px] lg:w-[370px]"
                >
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>
            <div
              aria-hidden="true"
              className="flex shrink-0 items-stretch gap-4 pr-4 sm:gap-5 sm:pr-5 motion-reduce:hidden"
            >
              {rowTwo.map((review) => (
                <div
                  key={`m2-b-${review.id}`}
                  className="w-[275px] shrink-0 sm:w-[330px] lg:w-[370px]"
                >
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
