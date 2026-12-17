import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { GoogleG, ReviewsCarousel, Stars } from "./ReviewsCarousel";
import { getGoogleReviews, type Review } from "@/lib/google-reviews";
import { testimonials } from "@/lib/content";

function ratingWord(r: number) {
  if (r >= 4.5) return "Excellent";
  if (r >= 4) return "Very good";
  if (r >= 3.5) return "Good";
  return "Rated";
}

/**
 * Client reviews. Pulls live reviews from Google (lib/google-reviews.ts) when the Places API is configured;
 * otherwise shows the testimonials from lib/content.ts in the same design, without Google branding.
 */
export async function GoogleReviews({
  eyebrow,
  title = "What our clients",
  highlight = "say about us.",
  lead = "Employers and candidates across the UAE trust 3S HR Consulting to find the right people and get HR right.",
}: {
  eyebrow?: string;
  title?: string;
  highlight?: string;
  lead?: string;
} = {}) {
  const google = await getGoogleReviews();

  // Google returns at most 5 reviews, so the testimonials from lib/content.ts are added after them
  // (skipping anyone who already appears in the Google list).
  const fromGoogle: Review[] = (google?.reviews ?? []).map((r) => ({ ...r, google: true }));
  const seen = new Set(fromGoogle.map((r) => r.author.trim().toLowerCase()));
  const own: Review[] = testimonials
    .filter((t) => !seen.has(t.name.trim().toLowerCase()))
    .map((t) => ({ author: t.name, rating: t.rating ?? 5, when: t.role, text: t.quote, google: false }));
  const reviews = [...fromGoogle, ...own];

  return (
    <section className="relative overflow-hidden bg-mist py-24">
      <div className="container-x">
        {/* Heading row: title on the left, Google rating summary (when live) on the right */}
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto] lg:gap-16">
          <Reveal variant="left">
            <span className="eyebrow">{eyebrow ?? (google ? "Google Reviews" : "Testimonials")}</span>
            <h2 className="mt-5 text-3xl leading-tight font-bold sm:text-4xl lg:text-5xl">
              {title} <span className="text-gradient">{highlight}</span>
            </h2>
            {lead && <p className="mt-4 max-w-xl text-lg leading-relaxed">{lead}</p>}
          </Reveal>

          {google && (
            <Reveal variant="right">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-4 border border-ink/8 bg-white px-6 py-5 shadow-[0_8px_24px_-12px_rgba(27,20,100,0.12)]">
                <GoogleG className="size-9" />
                <div>
                  <p className="text-sm font-semibold text-ink">{ratingWord(google.rating)}</p>
                  <div className="mt-0.5 flex items-center gap-2">
                    <span className="font-display text-3xl leading-none font-bold text-ink">{google.rating.toFixed(1)}</span>
                    <Stars n={google.rating} className="size-4" />
                  </div>
                  <p className="mt-1 text-xs">
                    Based on <strong className="text-ink">{google.count}</strong> Google reviews
                  </p>
                </div>
                <div className="flex flex-col gap-2 sm:border-l sm:border-ink/8 sm:pl-6">
                  <a href={google.writeReviewUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary !px-5 !py-2.5">
                    Review us on Google
                  </a>
                  <a
                    href={google.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-ink transition hover:text-magenta"
                  >
                    See all reviews <Icon name="arrow" className="size-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>
          )}
        </div>

        {/* Review cards */}
        <Reveal className="mt-12">
          <ReviewsCarousel reviews={reviews} google={false} />
          {google && <p className="mt-4 text-xs text-body/70">Reviews marked with the Google logo are shown as published on Google.</p>}
        </Reveal>
      </div>
    </section>
  );
}
