import { cache } from "react";
import { unstable_cache } from "next/cache";
import { connection } from "next/server";
import { isProductionBuild } from "@/lib/cms/safe";
import {
  GOOGLE_LOCATIONS,
  googleReviewsFallback,
  googleReviewsMetaFallback,
  isFiveStarReview,
  type GoogleReview,
  type GoogleReviewsMeta,
  type LocationKey,
  type LocationMeta,
} from "./reviews";

const REVIEWS_REVALIDATE_SECONDS = 60 * 60 * 24 * 3;
const PLACES_FIELD_MASK = "id,rating,userRatingCount,googleMapsUri,reviews";
const PLACES_TIMEOUT_MS = 5000;

export type GoogleReviewsPayload = {
  reviews: GoogleReview[];
  meta: GoogleReviewsMeta;
};

type PlacesReview = {
  rating?: number;
  relativePublishTimeDescription?: string;
  text?: { text?: string };
  originalText?: { text?: string };
  authorAttribution?: { displayName?: string };
};

type PlacesDetailsResponse = {
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: PlacesReview[];
  error?: { message?: string; status?: string };
};

type LocationReviews = { reviews: GoogleReview[]; meta: LocationMeta };

function mapPlaceReview(review: PlacesReview, location: LocationKey): GoogleReview | null {
  const quote = (review.text?.text ?? review.originalText?.text ?? "").trim();
  const name = review.authorAttribution?.displayName?.trim() ?? "";
  const rating = review.rating ?? 0;

  // Exact 5 only. Drop 4, 4.5, empty text, and nameless authors here.
  if (rating !== 5 || !quote || !name) return null;

  return {
    quote,
    name,
    rating: 5,
    relativeTime: review.relativePublishTimeDescription,
    location,
  };
}

function fallbackPayload(): GoogleReviewsPayload {
  const keys = Object.keys(GOOGLE_LOCATIONS) as LocationKey[];
  const byLocation = {} as GoogleReviewsMeta["byLocation"];
  const reviews: GoogleReview[] = [];
  for (const key of keys) {
    reviews.push(...googleReviewsFallback.filter((review) => review.location === key));
    byLocation[key] = googleReviewsMetaFallback[key];
  }
  const reviewCount = keys.reduce((sum, key) => sum + byLocation[key].reviewCount, 0);
  const weightedRating =
    reviewCount > 0
      ? keys.reduce((sum, key) => sum + byLocation[key].rating * byLocation[key].reviewCount, 0) / reviewCount
      : 0;
  return {
    reviews,
    meta: {
      rating: Math.round(weightedRating * 10) / 10,
      reviewCount,
      fiveStarCount: reviews.length,
      byLocation,
    },
  };
}

/**
 * Live Places payload for one location. Throws on any failure so a fallback
 * count is never written into the fetch cache or the ISR page.
 */
async function fetchLocationReviews(key: LocationKey): Promise<LocationReviews> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim() || process.env.GOOGLE_API_KEY?.trim();
  const config = GOOGLE_LOCATIONS[key];
  const placeId = process.env[`GOOGLE_PLACE_ID_${key.toUpperCase()}`]?.trim() || config.placeId;

  if (!apiKey) {
    throw new Error(`Google Places credentials are not configured for ${key}`);
  }
  if (!placeId) {
    throw new Error(`Google Place ID is not configured for ${key}`);
  }

  const response = await fetch(
    `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`,
    {
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": PLACES_FIELD_MASK,
      },
      signal: AbortSignal.timeout(PLACES_TIMEOUT_MS),
      next: {
        revalidate: REVIEWS_REVALIDATE_SECONDS,
        tags: ["google-reviews"],
      },
    },
  );

  const data = (await response.json()) as PlacesDetailsResponse;

  if (!response.ok || data.error) {
    throw new Error(
      data.error?.message ?? response.statusText ?? `Google Places request failed for ${key}`,
    );
  }
  if (typeof data.userRatingCount !== "number" || typeof data.rating !== "number") {
    throw new Error(`Google Places response for ${key} did not include a rating and review count`);
  }

  const reviews = (data.reviews ?? [])
    .map((review) => mapPlaceReview(review, key))
    .filter((review): review is GoogleReview => review !== null)
    .filter(isFiveStarReview);

  return {
    reviews,
    meta: {
      rating: data.rating,
      reviewCount: data.userRatingCount,
      reviewsUrl: data.googleMapsUri ?? config.reviewsUrl,
    },
  };
}

const getCachedLocationReviews = unstable_cache(
  fetchLocationReviews,
  ["google-reviews-live"],
  { revalidate: REVIEWS_REVALIDATE_SECONDS, tags: ["google-reviews"] },
);

function payloadFromLocations(
  keys: LocationKey[],
  results: LocationReviews[],
): GoogleReviewsPayload {
  const reviews: GoogleReview[] = [];
  const byLocation = {} as GoogleReviewsMeta["byLocation"];

  keys.forEach((key, index) => {
    const result = results[index];
    // A successful Places read with no 5-star review text still uses the saved
    // review cards for that location. The live count is kept.
    if (result.reviews.length > 0) {
      reviews.push(...result.reviews);
    } else {
      reviews.push(...googleReviewsFallback.filter((review) => review.location === key));
    }
    byLocation[key] = result.meta;
  });

  const reviewCount = keys.reduce((sum, key) => sum + byLocation[key].reviewCount, 0);
  const weightedRating =
    reviewCount > 0
      ? keys.reduce((sum, key) => sum + byLocation[key].rating * byLocation[key].reviewCount, 0) / reviewCount
      : 0;

  return {
    reviews,
    meta: {
      rating: Math.round(weightedRating * 10) / 10,
      reviewCount,
      fiveStarCount: reviews.length,
      byLocation,
    },
  };
}

/**
 * Live 5-star Google reviews across both clinic locations, combined.
 * Place Details returns at most 5 most-relevant reviews per location.
 * A failed Places read is not cached: the static snapshot is returned for
 * this request only, after connection(), so the ISR page is not replaced.
 */
export const getDisplayedGoogleReviews = cache(async (): Promise<GoogleReviewsPayload> => {
  const keys = Object.keys(GOOGLE_LOCATIONS) as LocationKey[];
  try {
    const results = await Promise.all(keys.map((key) => getCachedLocationReviews(key)));
    return payloadFromLocations(keys, results);
  } catch (error) {
    console.error("Google Places reviews fetch error:", error);
    if (!isProductionBuild()) {
      await connection();
    }
    return fallbackPayload();
  }
});

export function reviewsForLocation(payload: GoogleReviewsPayload, key: LocationKey): GoogleReview[] {
  return payload.reviews.filter((review) => review.location === key);
}
