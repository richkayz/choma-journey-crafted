import { useMemo, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, MessageSquare, Search, X } from "lucide-react";
import { SERVICES, type Service } from "@/lib/services";
import { SITE } from "@/lib/site";

const POPULAR = [
  "flight-bookings",
  "hotel-reservations",
  "uganda-safaris",
  "honeymoon-packages",
  "visa-assistance",
  "airport-transfers",
  "cruise-bookings",
  "custom-itineraries",
  "corporate-travel",
  "travel-insurance",
];

const QUICK: { label: string; query: string }[] = [
  { label: "Flights", query: "flight" },
  { label: "Hotels", query: "hotel" },
  { label: "Safaris", query: "safari" },
  { label: "Honeymoons", query: "honeymoon" },
  { label: "Visas", query: "visa" },
  { label: "Tours", query: "tour" },
];

const STOP = new Set([
  "a", "an", "the", "to", "in", "for", "of", "on", "at", "my", "me", "i",
  "we", "want", "need", "book", "booking", "please", "help", "with", "from",
  "and", "get", "looking", "some", "trip",
]);

function popularServices(): Service[] {
  return POPULAR.map((slug) => SERVICES.find((s) => s.slug === slug)).filter(
    (s): s is Service => Boolean(s),
  );
}

function scoreService(service: Service, tokens: string[], raw: string): number {
  const haystack = `${service.title} ${service.short} ${service.description}`.toLowerCase();
  const keywords = service.keywords ?? [];
  let score = 0;

  for (const kw of keywords) {
    if (raw.includes(kw)) score += kw.includes(" ") ? 12 : 8;
  }
  for (const token of tokens) {
    if (keywords.some((kw) => kw === token)) score += 10;
    else if (keywords.some((kw) => kw.startsWith(token) || token.startsWith(kw))) score += 5;
    if (service.title.toLowerCase().includes(token)) score += 6;
    else if (haystack.includes(token)) score += 2;
  }
  return score;
}

export function ServiceSearch() {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [submitted, setSubmitted] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const blurTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const popular = useMemo(popularServices, []);

  const ranked = useMemo(() => {
    const raw = query.trim().toLowerCase();
    if (!raw) return [] as Service[];
    const tokens = raw
      .split(/[^a-z0-9]+/)
      .filter((t) => t.length > 1 && !STOP.has(t));
    const scored = SERVICES.map((s) => ({ s, score: scoreService(s, tokens, raw) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((r) => r.s);
    return scored.length ? scored : popular.slice(0, 4);
  }, [query, popular]);

  const suggestions = query.trim() ? ranked.slice(0, 6) : popular;
  const results = useMemo(() => {
    const raw = submitted.trim().toLowerCase();
    if (!raw) return [] as Service[];
    const tokens = raw.split(/[^a-z0-9]+/).filter((t) => t.length > 1 && !STOP.has(t));
    const scored = SERVICES.map((s) => ({ s, score: scoreService(s, tokens, raw) }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score)
      .map((r) => r.s);
    return (scored.length ? scored : popular).slice(0, 3);
  }, [submitted, popular]);

  function runSearch(value: string) {
    setQuery(value);
    setSubmitted(value);
    setOpen(false);
  }

  return (
    <section
      id="find-a-service"
      aria-labelledby="service-search-heading"
      className="relative py-14 md:py-20 bg-surface border-b border-border/50"
    >
      <div className="container-luxe">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 text-xs md:text-sm uppercase tracking-[0.28em] font-semibold text-cta">
            <Search className="w-3.5 h-3.5" aria-hidden="true" /> Travel concierge
          </span>
          <h2
            id="service-search-heading"
            className="mt-4 font-display font-bold text-2xl sm:text-3xl md:text-4xl leading-tight text-primary text-balance"
          >
            Where do you want to go or what do you need?
          </h2>
        </div>

        <div className="mt-8 max-w-3xl mx-auto">
          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              runSearch(query);
            }}
            className="relative"
          >
            <label htmlFor="service-search-input" className="sr-only">
              Search Choma Travels services
            </label>
            <div className="flex items-center gap-2 rounded-2xl md:rounded-full bg-card border border-border shadow-[var(--shadow-card)] focus-within:border-gold/70 focus-within:ring-4 focus-within:ring-gold/15 transition-all px-3 md:px-5 py-2.5 md:py-3">
              <Search className="w-5 h-5 text-gold shrink-0" aria-hidden="true" />
              <input
                id="service-search-input"
                ref={inputRef}
                type="search"
                value={query}
                autoComplete="off"
                onChange={(e) => {
                  setQuery(e.target.value);
                  setOpen(true);
                }}
                onFocus={() => setOpen(true)}
                onBlur={() => {
                  blurTimer.current = setTimeout(() => setOpen(false), 120);
                }}
                placeholder="Search flights, hotels, safaris, visas, honeymoons and more..."
                aria-expanded={open}
                aria-controls="service-search-suggestions"
                className="flex-1 min-w-0 bg-transparent [&::-webkit-search-cancel-button]:appearance-none text-sm md:text-base text-foreground placeholder:text-muted-foreground/80 outline-none py-1.5"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => {
                    setQuery("");
                    setSubmitted("");
                    inputRef.current?.focus();
                  }}
                  className="grid place-items-center w-8 h-8 rounded-full text-muted-foreground hover:bg-surface transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button type="submit" className="btn-cta shrink-0 !px-4 md:!px-6">
                <span className="hidden sm:inline">Search</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {open && (
              <div
                id="service-search-suggestions"
                onMouseDown={() => {
                  if (blurTimer.current) clearTimeout(blurTimer.current);
                }}
                className="absolute z-30 left-0 right-0 mt-2 rounded-3xl bg-card border border-border shadow-[var(--shadow-luxe)] p-2 max-h-[60vh] overflow-y-auto text-left"
              >
                <p className="px-4 pt-2 pb-1 text-[11px] uppercase tracking-[0.2em] font-semibold text-muted-foreground">
                  {query.trim() ? "Best matches" : "Popular services"}
                </p>
                <ul>
                  {suggestions.map((s) => (
                    <li key={s.slug}>
                      <button
                        type="button"
                        onClick={() => runSearch(s.title)}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-2xl hover:bg-surface transition-colors text-left"
                      >
                        <span aria-hidden="true" className="text-lg leading-none">
                          {s.emoji}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-primary truncate">
                            {s.title}
                          </span>
                          <span className="block text-xs text-muted-foreground truncate">
                            {s.short}
                          </span>
                        </span>
                        <ArrowRight className="w-4 h-4 ml-auto text-gold shrink-0" aria-hidden="true" />
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </form>

          <div className="mt-4 flex flex-wrap justify-center gap-2">
            {QUICK.map((q) => (
              <button
                key={q.label}
                type="button"
                onClick={() => runSearch(q.query)}
                className="px-4 py-1.5 rounded-full text-xs md:text-sm font-medium border border-border bg-card text-primary hover:border-gold/70 hover:text-cta transition-colors"
              >
                {q.label}
              </button>
            ))}
          </div>
        </div>

        {results.length > 0 && (
          <div className="mt-10 max-w-4xl mx-auto" aria-live="polite">
            <p className="text-sm text-muted-foreground text-center">
              Best match for <span className="font-semibold text-primary">“{submitted}”</span>
            </p>
            <div className="mt-5 grid gap-4 md:gap-5 md:grid-cols-2">
              {results.map((s, i) => (
                <article
                  key={s.slug}
                  className={`rounded-3xl bg-card border p-6 md:p-7 ${
                    i === 0
                      ? "border-gold/60 shadow-[var(--shadow-card)] md:col-span-2"
                      : "border-border/70"
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="grid place-items-center w-12 h-12 rounded-2xl bg-primary text-primary-foreground shrink-0">
                      <s.icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      {i === 0 && (
                        <p className="text-[11px] uppercase tracking-[0.2em] font-semibold text-gold">
                          Recommended service
                        </p>
                      )}
                      <h3 className="mt-1 font-display font-semibold text-lg md:text-xl text-primary">
                        {s.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                        {s.description}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <Link to="/contact" className="btn-cta">
                          <MessageSquare className="w-4 h-4" aria-hidden="true" /> Make an Enquiry
                        </Link>
                        <Link
                          to="/services"
                          hash={s.slug}
                          className="btn-primary-solid"
                        >
                          Get Started <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                        <a
                          href={SITE.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border border-border text-primary hover:border-gold/70 transition-colors"
                        >
                          WhatsApp
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
