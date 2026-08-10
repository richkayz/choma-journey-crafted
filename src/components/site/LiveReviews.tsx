import { useEffect, useRef, useState } from "react";
import { Star, ExternalLink } from "lucide-react";
import {
  curatedReviews,
  reviewsAggregate,
  reviewsEmbed,
  reviewsEmbedEnabled,
} from "@/lib/reviews";

function Stars({ rating = 5 }: { rating?: number }) {
  return (
    <div className="flex gap-1 text-gold" aria-label={`${rating} out of 5 stars`}>
      {[...Array(5)].map((_, i) => (
        <Star key={i} className="w-4 h-4" fill={i < rating ? "currentColor" : "none"} />
      ))}
    </div>
  );
}

/** Injects the configured third-party review widget after hydration. */
function ReviewWidget() {
  const holder = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!holder.current) return;
    holder.current.innerHTML = reviewsEmbed.widgetHtml;
    setReady(true);

    const src = reviewsEmbed.scriptSrc.trim();
    if (!src || document.querySelector(`script[data-reviews-embed="${src}"]`)) return;
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.defer = true;
    script.dataset["reviewsEmbed"] = src;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="mt-14">
      <div ref={holder} className="min-h-[280px]" />
      {!ready && (
        <p className="text-sm text-muted-foreground text-center">Loading reviews…</p>
      )}
    </div>
  );
}

function CuratedReviews() {
  return (
    <div className="mt-14 grid md:grid-cols-3 gap-5 md:gap-6">
      {curatedReviews.map((r) => (
        <figure
          key={r.name}
          className="rounded-3xl bg-card border border-border/70 p-6 md:p-8 shadow-[var(--shadow-card)] flex flex-col"
        >
          <Stars rating={r.rating} />
          <blockquote className="mt-4 text-base md:text-lg leading-relaxed text-foreground font-display font-medium">
            &ldquo;{r.text}&rdquo;
          </blockquote>
          <figcaption className="mt-6 pt-4 border-t border-border/70">
            <div className="font-semibold text-primary">{r.name}</div>
            <div className="text-xs text-muted-foreground">
              {r.country} ·{" "}
              <time dateTime={r.date}>
                {new Date(r.date).toLocaleDateString("en-GB", {
                  month: "short",
                  year: "numeric",
                })}
              </time>
            </div>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function LiveReviews() {
  const live = reviewsEmbedEnabled();

  const schema = {
    "@context": "https://schema.org",
    "@type": "TravelAgency",
    name: "Choma Travels",
    url: "https://chomatravels.com/",
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: reviewsAggregate.ratingValue,
      reviewCount: reviewsAggregate.reviewCount,
      bestRating: 5,
    },
    ...(live
      ? {}
      : {
          review: curatedReviews.map((r) => ({
            "@type": "Review",
            author: { "@type": "Person", name: r.name },
            datePublished: r.date,
            reviewBody: r.text,
            reviewRating: {
              "@type": "Rating",
              ratingValue: r.rating,
              bestRating: 5,
              worstRating: 1,
            },
          })),
        }),
  };

  return (
    <section className="py-20 md:py-28 bg-surface" aria-labelledby="reviews-heading">
      <div className="container-luxe">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs md:text-sm uppercase tracking-[0.3em] text-cta font-semibold">
            Live reviews
          </span>
          <h2
            id="reviews-heading"
            className="mt-4 font-display font-bold text-3xl md:text-5xl leading-[1.1] text-primary"
          >
            Rated <span className="gold-text">{reviewsAggregate.ratingValue}/5</span> by
            travellers worldwide
          </h2>
          <p className="mt-4 text-muted-foreground md:text-lg">
            Verified Google reviews from clients flying with Choma Travels across Africa,
            the Middle East, Asia and Europe.
          </p>
          {reviewsEmbed.profileUrl && (
            <a
              href={reviewsEmbed.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-cta transition-colors"
            >
              Read all reviews <ExternalLink className="w-4 h-4" />
            </a>
          )}
        </div>

        {live ? <ReviewWidget /> : <CuratedReviews />}
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </section>
  );
}

export default LiveReviews;
