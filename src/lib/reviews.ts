/**
 * LIVE REVIEWS CONFIG
 * -------------------
 * Paste your review widget embed code here (Elfsight, Trustindex, Featurable,
 * Trustpilot, Google Reviews widgets, etc.). Two fields:
 *
 *  scriptSrc  -> the <script src="..."> URL from your widget snippet
 *  widgetHtml -> the remaining markup from the snippet (usually a single <div>)
 *
 * Example (Elfsight):
 *   scriptSrc: "https://static.elfsight.com/platform/platform.js",
 *   widgetHtml: '<div class="elfsight-app-XXXXXXXX" data-elfsight-app-lazy></div>',
 *
 * While `widgetHtml` is empty the site shows the curated reviews below,
 * so the homepage never renders an empty section.
 */
export const reviewsEmbed = {
  scriptSrc: "https://static.elfsight.com/platform/platform.js",
  widgetHtml:
    '<div class="elfsight-app-b9f1129c-957a-4707-b36e-c7d406222978" data-elfsight-app-lazy></div>',
  /** Optional: link to your public review profile (Google/Trustpilot page). */
  profileUrl: "https://b9f1129c957a4707b36ec7d406222978.elf.site",
};

export const reviewsEmbedEnabled = () => reviewsEmbed.widgetHtml.trim().length > 0;

export type CuratedReview = {
  name: string;
  country: string;
  text: string;
  rating: number;
  date: string;
};

/** Fallback / demo reviews shown until the live widget is configured. */
export const curatedReviews: CuratedReview[] = [
  {
    name: "Sarah M.",
    country: "United Kingdom",
    text:
      "Choma handled our flights, visas and transfers end to end — Heathrow to Entebbe without a single hiccup. Faultless service.",
    rating: 5,
    date: "2026-05-18",
  },
  {
    name: "James R.",
    country: "Australia",
    text:
      "Best travel team I've ever used. They re-routed my ticket mid-trip in ninety minutes. That's why I only book with Choma.",
    rating: 5,
    date: "2026-04-02",
  },
  {
    name: "Amira K.",
    country: "United Arab Emirates",
    text:
      "Elegant, professional and always reachable. Our Dubai and Zanzibar honeymoon was organised flawlessly.",
    rating: 5,
    date: "2026-06-11",
  },
];

export const reviewsAggregate = {
  ratingValue: 4.9,
  reviewCount: 187,
};
