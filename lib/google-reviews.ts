import { cacheLife } from "next/cache";

export type Review = {
  author: string;
  /** Link to the author's Google profile (required attribution when shown). */
  authorUrl?: string;
  photo?: string;
  rating: number;
  /** e.g. "2 months ago", as Google words it. */
  when: string;
  text: string;
  /** True for reviews pulled from Google (shows the Google mark on the card). */
  google?: boolean;
};

export type ReviewsData = {
  source: "google";
  rating: number;
  count: number;
  /** The business's Google Maps page, for "See all reviews" / "Write a review". */
  url: string;
  /** Opens Google's "write a review" box for the business directly. */
  writeReviewUrl: string;
  reviews: Review[];
};

type PlacesResponse = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: {
    rating?: number;
    relativePublishTimeDescription?: string;
    text?: { text?: string };
    originalText?: { text?: string };
    authorAttribution?: { displayName?: string; uri?: string; photoUri?: string };
  }[];
};

/**
 * Live reviews from the business's Google profile, via the Google Places API (New).
 * Needs GOOGLE_PLACES_API_KEY and GOOGLE_PLACE_ID in the environment; returns null without them
 * or if Google can't be reached, so the page falls back to the testimonials in lib/content.ts.
 * Cached for a day: Google returns at most 5 reviews ("most relevant") per request.
 */
export async function getGoogleReviews(): Promise<ReviewsData | null> {
  "use cache";
  cacheLife("days");

  const key = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;
  if (!key || !placeId) return null;

  try {
    const res = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=en`, {
      headers: {
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "rating,userRatingCount,googleMapsUri,reviews",
      },
    });
    if (!res.ok) {
      console.error(`Google Places reviews request failed: ${res.status} ${await res.text()}`);
      return null;
    }
    const data = (await res.json()) as PlacesResponse;

    const reviews: Review[] = (data.reviews ?? [])
      .map((r) => ({
        author: r.authorAttribution?.displayName ?? "Google user",
        authorUrl: r.authorAttribution?.uri,
        photo: r.authorAttribution?.photoUri,
        rating: r.rating ?? 5,
        when: r.relativePublishTimeDescription ?? "",
        text: (r.text?.text ?? r.originalText?.text ?? "").trim(),
      }))
      .filter((r) => r.text.length > 0);

    if (!data.rating || reviews.length === 0) return null;

    return {
      source: "google",
      rating: data.rating,
      count: data.userRatingCount ?? reviews.length,
      url: data.googleMapsUri ?? `https://www.google.com/maps/place/?q=place_id:${placeId}`,
      writeReviewUrl: `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`,
      reviews,
    };
  } catch (err) {
    console.error("Google Places reviews request failed", err);
    return null;
  }
}
