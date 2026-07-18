import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Binoculars, Camera, Mountain, TentTree } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/site/Breadcrumbs";
import { DESTINATIONS } from "@/lib/destinations";
import heroGorilla from "@/assets/hero-gorilla.jpg";

const BASE = "https://chomatravels.com";
const URL = `${BASE}/safaris`;
const TITLE = "Uganda Safaris & Gorilla Trekking Tours from Kampala | Choma Travels";
const DESC =
  "Award-winning Uganda safari packages: gorilla trekking in Bwindi, big-cat drives in Queen Elizabeth National Park, Murchison Falls, Kidepo Valley and Rwenzori hiking — planned by local experts.";

const FAQS = [
  {
    q: "How much does gorilla trekking in Uganda cost?",
    a: "A Uganda gorilla trekking permit costs USD 800 per person. Our full 3-day Bwindi packages start at USD 1,890 including permit, park fees, lodge, guide, transfers and meals.",
  },
  {
    q: "When is the best time to go on a Uganda safari?",
    a: "The two dry seasons — June to September and December to February — are ideal for gorilla trekking and game drives, with easier trails and better wildlife visibility.",
  },
  {
    q: "Do I need vaccinations for a Uganda safari?",
    a: "A yellow fever vaccination certificate is required for entry into Uganda. We recommend consulting your travel doctor about malaria prophylaxis and routine boosters.",
  },
  {
    q: "How fit do I need to be for gorilla trekking?",
    a: "You should be comfortable hiking for 2 to 6 hours through hilly rainforest terrain. Porters are available at the trailhead to carry your gear and assist along the way.",
  },
];

export const Route = createFileRoute("/safaris")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:image", content: `${BASE}${heroGorilla}` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: `${BASE}${heroGorilla}` },
    ],
    links: [
      { rel: "canonical", href: URL },
      { rel: "preload", as: "image", href: heroGorilla, fetchpriority: "high" } as never,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbJsonLd(BASE, [{ name: "Uganda Safaris", url: "/safaris" }]),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQS.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Uganda safari itineraries",
          itemListElement: DESTINATIONS.filter((d) => d.region === "Uganda").map((d, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "TouristAttraction",
              name: d.name,
              description: d.tagline,
              image: `${BASE}${d.image}`,
            },
          })),
        }),
      },
    ],
  }),
  component: SafarisPage,
});

function SafarisPage() {
  const ugandaSafaris = DESTINATIONS.filter((d) => d.region === "Uganda");
  const types = [
    { icon: Binoculars, title: "Gorilla Trekking", copy: "Bwindi & Mgahinga — permits secured, briefings included." },
    { icon: Camera, title: "Wildlife Safaris", copy: "Big-cat drives, boat cruises and birding." },
    { icon: Mountain, title: "Mountain Hiking", copy: "Rwenzori's Margherita Peak and Mt. Elgon." },
    { icon: TentTree, title: "Cultural Tours", copy: "Batwa, Karamojong and Buganda kingdoms." },
  ];
  return (
    <SiteLayout>
      <section className="relative min-h-[70svh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroGorilla}
            alt="Silverback mountain gorilla in Bwindi Impenetrable Forest, Uganda"
            className="w-full h-full object-cover"
            fetchPriority="high"
            decoding="async"
          />
          <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        </div>
        <div className="container-luxe relative pb-16 pt-32 text-white">
          <Breadcrumbs tone="dark" items={[{ label: "Uganda Safaris" }]} />
          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-gold font-semibold">
            Uganda safaris
          </p>
          <h1 className="mt-4 font-display font-bold text-4xl md:text-6xl max-w-3xl leading-[1.05]">
            The Pearl of Africa, <span className="gold-text">the Choma way</span>
          </h1>
          <p className="mt-5 max-w-xl text-white/85 text-base md:text-lg">
            Hand-crafted safari itineraries in Uganda's most extraordinary parks — planned by locals
            who've spent their lives in the bush.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-cta">
              Plan My Safari <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-luxe">
          <div className="grid md:grid-cols-4 gap-5">
            {types.map((t) => (
              <div key={t.title} className="rounded-3xl bg-card border border-border/70 p-6 hover:shadow-[var(--shadow-card)] transition-shadow">
                <div className="grid place-items-center w-12 h-12 rounded-2xl bg-primary text-primary-foreground">
                  <t.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h2 className="mt-5 font-display font-semibold text-primary text-lg">{t.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{t.copy}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-surface">
        <div className="container-luxe">
          <h2 className="font-display font-bold text-3xl md:text-5xl text-primary max-w-2xl">
            Featured Uganda itineraries
          </h2>
          <div className="mt-10 grid gap-5 md:gap-6 md:grid-cols-2 lg:grid-cols-4">
            {ugandaSafaris.map((d) => (
              <article key={d.slug} className="card-lift group rounded-3xl overflow-hidden bg-card shadow-[var(--shadow-card)]">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={d.image}
                    alt={`${d.name} safari, Uganda — ${d.tagline}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/25 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <h3 className="font-display font-bold text-xl">{d.name}</h3>
                    <p className="mt-1 text-sm text-white/85">{d.tagline}</p>
                    <p className="mt-3 text-sm">
                      <span className="text-white/60">From</span>{" "}
                      <span className="font-bold">{d.fromPrice}</span>
                      <span className="text-white/60"> · {d.duration}</span>
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-luxe max-w-3xl">
          <p className="text-xs uppercase tracking-[0.3em] text-cta font-semibold">FAQ</p>
          <h2 className="mt-3 font-display font-bold text-3xl md:text-4xl text-primary">
            Uganda safari questions, answered
          </h2>
          <div className="mt-8 space-y-4">
            {FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-border/70 bg-card p-5 open:shadow-[var(--shadow-card)]"
              >
                <summary className="cursor-pointer font-display font-semibold text-primary marker:content-none flex justify-between items-center gap-4">
                  {f.q}
                  <span className="text-gold text-xl group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
          <div className="mt-10">
            <Link to="/contact" className="btn-cta">
              Get my safari quote <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
