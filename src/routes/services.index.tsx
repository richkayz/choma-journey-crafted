import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/site/Breadcrumbs";
import { SERVICES } from "@/lib/services";

const BASE = "https://chomatravels.com";
const URL = `${BASE}/services`;
const TITLE = "Travel Services in Uganda — Flights, Visas & Safaris";
const DESC =
  "Flight bookings, Entebbe airport transfers, visa help, travel insurance, hotel reservations, corporate travel and Uganda safaris from Kampala.";

export const Route = createFileRoute("/services/")({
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
          breadcrumbJsonLd(BASE, [{ name: "Services", url: "/services" }]),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Choma Travels services",
          itemListElement: SERVICES.map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Service",
              name: s.title,
              description: s.description,
              serviceType: s.short,
              provider: { "@id": "https://chomatravels.com/#organization" },
              areaServed: "Worldwide",
              url: `${BASE}/services/${s.slug}`,
            },
          })),
        }),
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <SiteLayout>
      <section className="pt-32 md:pt-40 pb-16 bg-primary text-primary-foreground">
        <div className="container-luxe">
          <Breadcrumbs tone="dark" items={[{ label: "Services" }]} />
          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-gold font-semibold">
            Everything you need
          </p>
          <h1 className="mt-4 font-display font-bold text-4xl md:text-6xl max-w-3xl leading-[1.05]">
            One team. <span className="gold-text">Every travel service.</span>
          </h1>
          <p className="mt-5 text-white/75 max-w-xl text-base md:text-lg">
            From the flight booking to the airport pick-up, the visa paperwork to the safari
            sundowner — Choma Travels handles the entire journey.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-luxe grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => (
            <Link
              key={s.slug}
              to="/services/$slug"
              params={{ slug: s.slug }}
              aria-label={`${s.title} — ${s.short}`}
              className="group flex flex-col rounded-3xl overflow-hidden bg-card border border-border/70 hover:shadow-[var(--shadow-luxe)] hover:-translate-y-1 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            >
              <div className="relative overflow-hidden">
                <img
                  src={s.image}
                  alt={s.imageAlt}
                  loading="lazy"
                  width={1280}
                  height={800}
                  className="w-full aspect-[16/10] object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/60 to-transparent" />
                <span className="absolute top-4 left-4 grid place-items-center w-11 h-11 rounded-2xl bg-primary/90 backdrop-blur text-primary-foreground">
                  <s.icon className="w-5 h-5" aria-hidden="true" />
                </span>
              </div>
              <div className="flex flex-col flex-1 p-6">
                <h2 className="font-display font-semibold text-lg text-primary">{s.title}</h2>
                <p className="text-sm text-gold font-medium mt-0.5">{s.short}</p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed line-clamp-3">
                  {s.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-foreground/75">
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold" aria-hidden="true" /> Expert consultant
                  </li>
                  <li className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold" aria-hidden="true" /> 24/7 support
                  </li>
                </ul>
                <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-cta">
                  Explore {s.title}
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>


      <section className="py-16 md:py-24 bg-surface">
        <div className="container-luxe text-center max-w-2xl">
          <h2 className="font-display font-bold text-3xl md:text-4xl text-primary">
            Not sure where to start?
          </h2>
          <p className="mt-4 text-muted-foreground">
            Tell us what you're planning. We'll build a proposal within 24 hours.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link to="/contact" className="btn-cta">
              Request a Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/destinations" className="btn-outline-light !text-primary !border-primary/30">
              Browse destinations
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
