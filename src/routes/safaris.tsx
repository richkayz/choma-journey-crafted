import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Binoculars, Camera, Mountain, TentTree } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { DESTINATIONS } from "@/lib/destinations";
import heroGorilla from "@/assets/hero-gorilla.jpg";

export const Route = createFileRoute("/safaris")({
  head: () => ({
    meta: [
      { title: "Uganda Safaris & Gorilla Trekking Tours | Choma Travels" },
      {
        name: "description",
        content:
          "Award-winning Uganda safaris: gorilla trekking in Bwindi, big-cat drives in Queen Elizabeth, Murchison Falls, Kidepo Valley and Rwenzori hiking.",
      },
      { property: "og:title", content: "Uganda Safaris | Choma Travels" },
      { property: "og:url", content: "/safaris" },
      { property: "og:image", content: heroGorilla },
    ],
    links: [{ rel: "canonical", href: "/safaris" }],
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
          <img src={heroGorilla} alt="Uganda gorilla safari" className="w-full h-full object-cover" fetchPriority="high" />
          <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        </div>
        <div className="container-luxe relative pb-16 pt-32 text-white">
          <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">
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
                  <t.icon className="w-5 h-5" />
                </div>
                <h3 className="mt-5 font-display font-semibold text-primary">{t.title}</h3>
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
                  <img src={d.image} alt={d.name} loading="lazy" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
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
    </SiteLayout>
  );
}
