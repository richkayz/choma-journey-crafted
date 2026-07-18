import { Link, createFileRoute } from "@tanstack/react-router";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/site/Breadcrumbs";
import { SERVICES } from "@/lib/services";

const BASE = "https://chomatravels.com";
const URL = `${BASE}/services`;
const TITLE = "Travel Services in Uganda — Flights, Airport Transfers, Visas & Safaris | Choma Travels";
const DESC =
  "Complete travel services from Kampala: international flight bookings, Entebbe airport transfers, visa assistance, travel insurance, hotel reservations, corporate travel and Uganda safaris.";

export const Route = createFileRoute("/services")({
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
              url: `${BASE}/services`,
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
        <div className="container-luxe grid gap-6 md:grid-cols-2">
          {SERVICES.map((s) => (
            <article
              key={s.slug}
              className="rounded-3xl bg-card border border-border/70 p-7 md:p-8 hover:shadow-[var(--shadow-luxe)] transition-shadow"
            >
              <div className="flex items-start gap-5">
                <div className="grid place-items-center w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-[oklch(0.35_0.08_258)] text-primary-foreground shrink-0">
                  <s.icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display font-semibold text-xl text-primary">{s.title}</h2>
                  <p className="text-sm text-gold font-medium mt-0.5">{s.short}</p>
                  <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed">
                    {s.description}
                  </p>
                  <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-foreground/85">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-gold" aria-hidden="true" /> Expert consultant
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-gold" aria-hidden="true" /> 24/7 support
                    </li>
                  </ul>
                  <div className="mt-5">
                    <Link to="/contact" className="text-sm font-semibold text-cta hover:underline inline-flex items-center gap-1">
                      Request a quote <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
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
