import { createFileRoute } from "@tanstack/react-router";
import { Award, Globe2, HeartHandshake, ShieldCheck } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import ceoAsset from "@/assets/ceo-lindah.asset.json";
import edAsset from "@/assets/executive-director.asset.json";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Choma Travels — Uganda's Trusted Travel Partner" },
      {
        name: "description",
        content:
          "Meet the team behind Choma Travels — a licensed Uganda-based travel company delivering luxury safaris, flights, and worldwide holidays.",
      },
      { property: "og:title", content: "About Choma Travels" },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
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
          <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">About us</p>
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
                <v.icon className="w-5 h-5" />
              </div>
              <h3 className="mt-5 font-display font-semibold text-primary">{v.title}</h3>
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
                    alt={`${p.name}, ${p.role}`}
                    loading="lazy"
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
