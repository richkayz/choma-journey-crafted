import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, MapPin, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/site/Breadcrumbs";
import { DESTINATIONS } from "@/lib/destinations";
import { destinationSchema, tourSchema } from "@/lib/travel-schema";

const REGIONS = ["All", "Uganda", "Africa", "Middle East", "Asia", "Europe"] as const;

const BASE = "https://chomatravels.com";
const URL = `${BASE}/destinations`;
const TITLE = "Travel Destinations — Uganda Safaris & Global Tours";
const DESC =
  "Handpicked trips from Uganda: Bwindi gorilla trekking, Murchison Falls, Dubai, Zanzibar, Turkey, Thailand and Malaysia packages.";

export const Route = createFileRoute("/destinations")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbJsonLd(BASE, [{ name: "Destinations", url: "/destinations" }]),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Choma Travels destinations",
          itemListElement: DESTINATIONS.map((d, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: destinationSchema(d),
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Choma Travels destination tours",
          itemListElement: DESTINATIONS.map((d, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: tourSchema(d, "/destinations"),
          })),
        }),
      },
    ],
  }),
  component: DestinationsPage,
});

function DestinationsPage() {
  const [region, setRegion] = useState<(typeof REGIONS)[number]>("All");
  const [q, setQ] = useState("");

  const filtered = useMemo(() => {
    return DESTINATIONS.filter((d) => {
      const matchRegion = region === "All" || d.region === region;
      const matchQ =
        !q ||
        d.name.toLowerCase().includes(q.toLowerCase()) ||
        d.tagline.toLowerCase().includes(q.toLowerCase());
      return matchRegion && matchQ;
    });
  }, [region, q]);

  return (
    <SiteLayout>
      <section className="pt-32 md:pt-40 pb-12 bg-primary text-primary-foreground relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(circle at 80% 20%, var(--color-gold) 0, transparent 40%)",
          }}
        />
        <div className="container-luxe relative">
          <Breadcrumbs tone="dark" items={[{ label: "Destinations" }]} />
          <p className="mt-6 text-xs md:text-sm uppercase tracking-[0.3em] text-gold font-semibold">
            Where to next
          </p>
          <h1 className="mt-4 font-display font-bold text-4xl md:text-6xl leading-[1.05] max-w-3xl">
            Every destination, <span className="gold-text">crafted with care</span>
          </h1>
          <p className="mt-5 text-white/75 max-w-xl text-base md:text-lg">
            From Uganda's misty forests to the beaches of Zanzibar and the skylines of Dubai —
            explore our signature journeys.
          </p>
        </div>
      </section>

      <section className="sticky top-16 md:top-20 z-30 bg-background/95 backdrop-blur border-b border-border">
        <div className="container-luxe py-4 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <div className="flex gap-2 overflow-x-auto -mx-1 px-1 no-scrollbar">
            {REGIONS.map((r) => (
              <button
                key={r}
                onClick={() => setRegion(r)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-colors ${
                  region === r
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card text-foreground border-border hover:border-primary/40"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <div className="relative md:w-80">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search destinations…"
              className="w-full pl-10 pr-4 py-2.5 rounded-full text-sm bg-secondary border border-transparent focus:border-primary/40 focus:bg-card outline-none transition-colors"
            />
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container-luxe">
          {filtered.length === 0 ? (
            <p className="text-center text-muted-foreground py-20">
              No destinations match your search. Try a different region.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
              {filtered.map((d) => (
                <article
                  key={d.slug}
                  id={d.slug}
                  className="card-lift group relative rounded-3xl overflow-hidden bg-card shadow-[var(--shadow-card)]"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={d.image}
                      alt={`${d.name} — ${d.tagline}`}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/20 to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wide glass-dark text-white">
                      <MapPin className="w-3 h-3 inline mr-1" /> {d.region}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-gold font-semibold">
                        {d.category}
                      </p>
                      <h3 className="mt-1 font-display font-bold text-2xl">{d.name}</h3>
                      <p className="mt-2 text-sm text-white/85">{d.tagline}</p>
                      <div className="mt-5 flex items-center justify-between">
                        <div className="text-sm">
                          <span className="text-white/60">From</span>{" "}
                          <span className="font-display font-bold text-lg">{d.fromPrice}</span>
                          <span className="text-white/60"> · {d.duration}</span>
                        </div>
                        <Link
                          to="/contact"
                          className="grid place-items-center w-10 h-10 rounded-full bg-white text-primary group-hover:bg-gold transition-colors"
                          aria-label={`Enquire about ${d.name}`}
                        >
                          <ArrowRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </SiteLayout>
  );
}
