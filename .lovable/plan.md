This is a large, multi-session build. Here's a phased plan so we ship measurable value each round instead of one massive unreviewable change.

## Phase 1 — SEO & technical foundations (this round)
- Per-route `head()` audit: unique title, description, canonical (leaf-only), og:title/description/url, twitter tags for `/`, `/destinations`, `/services`, `/safaris`, `/about`, `/contact`.
- Root JSON-LD: keep TravelAgency, add Organization + WebSite (with SearchAction) + ContactPoint + PostalAddress.
- Route-level JSON-LD: BreadcrumbList on every non-home route; Service schema on `/services`; ItemList on `/destinations` and `/safaris`; FAQPage on `/safaris` and `/contact`; AboutPage + Person (leadership) on `/about`.
- Breadcrumb UI component rendered on all non-home routes (semantic `<nav aria-label="Breadcrumb">`, matches JSON-LD).
- `sitemap.xml` extended with image entries (`<image:image>`) for every destination; add `<lastmod>`; add sitemap index if needed.
- `robots.txt` gets `Sitemap:` line pointing at chomatravels.com.
- 404 already exists — polish copy + add internal links to top destinations/services.
- Heading hierarchy audit: exactly one `<h1>` per route; fix any pages with none or duplicates.
- Image `alt` audit across destination/service cards, hero, leadership.
- `<img loading="lazy" decoding="async">` on below-fold images; preload hero LCP image on `/`.

## Phase 2 — Contact form + WhatsApp handoff
- Zod-validated contact form (name, phone, email, destination, dates, travelers, services, message).
- On submit: send email via Lovable Emails (requires Cloud + email domain — I'll prompt setup) AND open pre-filled WhatsApp to +256783933461. Email is the source of truth; WhatsApp is a bonus.
- Success + error states, honeypot, rate-limit friendly.

## Phase 3 — Destination detail pages (`/destinations/$slug`)
- Dynamic route with overview, highlights, best time, itinerary, tips, FAQ, gallery, related destinations, related services, enquiry CTA.
- TouristDestination + BreadcrumbList + FAQPage schema per page.
- Sitemap picks these up automatically.

## Phase 4 — Service detail pages (`/services/$slug`)
- Same shape: intro, benefits, FAQ, related destinations, testimonials, CTA. Service + Offer + BreadcrumbList + FAQPage schema.

## Phase 5 — Blog (`/blog`, `/blog/$slug`)
- MDX or data-driven article list with Article/BlogPosting schema, author (Person), breadcrumbs, related destinations.
- Seed 3–5 evergreen posts (gorilla trekking guide, best time to visit Uganda, Dubai from Uganda, honeymoon ideas, visa tips).

## Phase 6 — Performance & polish
- Convert hero/large JPGs to WebP variants via `vite-imagetools`, add `<link rel="preload">` for LCP.
- Framer Motion micro-interactions where they don't hurt CLS.
- Lighthouse pass; fix regressions.

---

**Recommendation:** approve Phase 1 now — it's the highest-leverage SEO work and unblocks everything else. I'll queue Phase 2 (contact form + WhatsApp) right after since you called it out explicitly. Phases 3–5 are heavy content work best done in follow-up rounds.

Reply "go" to start Phase 1, or tell me to reorder / merge phases.