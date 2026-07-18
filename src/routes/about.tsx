import { createFileRoute } from "@tanstack/react-router";
import { Award, Globe2, HeartHandshake, ShieldCheck } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/site/Breadcrumbs";
import ceoAsset from "@/assets/ceo-lindah.asset.json";
import edAsset from "@/assets/executive-director.asset.json";

const BASE = "https://chomatravels.com";
const URL = `${BASE}/about`;
const TITLE = "About Choma Travels — Uganda's Trusted Travel Agency in Kampala";
const DESC =
  "Meet the team behind Choma Travels, a licensed Kampala-based travel agency delivering flights, gorilla trekking safaris, visas and worldwide holidays since day one.";

export const Route = createFileRoute("/about")({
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
          breadcrumbJsonLd(BASE, [{ name: "About", url: "/about" }]),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: TITLE,
          url: URL,
          description: DESC,
          mainEntity: { "@id": "https://chomatravels.com/#organization" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Person",
              name: "Lindah",
              jobTitle: "Chief Executive Officer",
              worksFor: { "@id": "https://chomatravels.com/#organization" },
              image: ceoAsset.url,
            },
            {
              "@type": "Person",
              name: "Executive Director",
              jobTitle: "Executive Director",
              worksFor: { "@id": "https://chomatravels.com/#organization" },
              image: edAsset.url,
            },
          ],
        }),
      },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const values = [
    { icon: HeartHandshake, title: "Personal service", copy: "One planner, one point of contact, every step of the way." },
    { icon: ShieldCheck, title: "Fully licensed", copy: "Regulated by the Uganda Tourism Board & IATA affiliated." },
    { icon: Globe2, title: "Global network", copy: "500+ airlines and 2M hotel partners worldwide." },
    { icon: Award, title: "Award-worthy craft", copy: "Bespoke itineraries recognised by our travellers time and again." },
  ];
  const leaders = [
    {
      name: "Lindah",
      role: "Chief Executive Officer",
      bio: "Leads Choma Travels' vision to make world-class travel accessible from Uganda to every continent.",
      img: ceoAsset.url,
    },
    {
      name: "Executive Director",
      role: "Executive Director",
      bio: "Oversees operations, partnerships and the on-ground travel experience across East Africa and beyond.",
      img: edAsset.url,
    },
  ];
  return (
    <SiteLayout>
      <section className="pt-32 md:pt-40 pb-16 bg-primary text-primary-foreground">
        <div className="container-luxe max-w-3xl">
          <Breadcrumbs tone="dark" items={[{ label: "About" }]} />
          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-gold font-semibold">About us</p>
          <h1 className="mt-4 font-display font-bold text-4xl md:text-6xl leading-[1.05]">
            Kampala-born. <span className="gold-text">World-class in service.</span>
          </h1>
          <p className="mt-6 text-white/80 text-base md:text-lg leading-relaxed">
            Choma Travels was founded on a simple belief: that a traveller from Kampala deserves
            exactly the same standard of service as one from London, Dubai or New York. Today we
            plan complete journeys — flights, safaris, transfers, visas, hotels — for thousands of
            travellers each year, from young couples on their first safari to global corporations
            moving whole teams across continents.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-luxe grid md:grid-cols-4 gap-5">
          {values.map((v) => (
            <div key={v.title} className="rounded-3xl bg-card border border-border/70 p-6">
              <div className="grid place-items-center w-12 h-12 rounded-2xl bg-gold text-primary">
                <v.icon className="w-5 h-5" aria-hidden="true" />
              </div>
              <h2 className="mt-5 font-display font-semibold text-primary text-lg">{v.title}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{v.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 md:py-24 bg-surface">
        <div className="container-luxe">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.3em] text-cta font-semibold">Leadership</p>
            <h2 className="mt-4 font-display font-bold text-3xl md:text-5xl text-primary leading-[1.1]">
              The people <span className="gold-text">behind your journey</span>
            </h2>
          </div>
          <div className="mt-14 grid md:grid-cols-2 gap-6 md:gap-10">
            {leaders.map((p) => (
              <article
                key={p.name}
                className="group rounded-[2rem] overflow-hidden bg-card shadow-[var(--shadow-card)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-secondary">
                  <img
                    src={p.img}
                    alt={`${p.name} — ${p.role} at Choma Travels`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 text-white">
                    <p className="text-gold text-xs uppercase tracking-[0.25em] font-semibold">
                      {p.role}
                    </p>
                    <h3 className="mt-2 font-display font-bold text-2xl md:text-3xl">{p.name}</h3>
                  </div>
                </div>
                <div className="p-6 md:p-8">
                  <p className="text-muted-foreground leading-relaxed">{p.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
