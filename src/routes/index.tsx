import { Link, createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  Clock,
  Compass,
  Globe2,
  HeadphonesIcon,
  MapPin,
  MessageSquare,
  Sparkles,
  Star,
  UsersRound,
} from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { DESTINATIONS } from "@/lib/destinations";
import { SERVICES } from "@/lib/services";
import { SITE } from "@/lib/site";
import heroAirport from "@/assets/hero-airport.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Choma Travels — International Flight Tickets & Trip Organisation from Uganda" },
      {
        name: "description",
        content:
          "Book international flight tickets, visas, hotels and complete trip organisation to Dubai, Turkey, Thailand, Malaysia, Zanzibar and beyond — plus signature Uganda safaris.",
      },
      { property: "og:title", content: "Choma Travels — International Flight Tickets & Trip Organisation from Uganda" },
      {
        property: "og:description",
        content:
          "International flight tickets, visas, hotels and complete trip organisation from Uganda's most trusted travel team.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <SiteLayout>
      <Hero />
      <TrustBar />
      <Services />
      <FeaturedDestinations />
      <Experiences />
      <WhyChoose />
      <Testimonials />
      <FinalCta />
    </SiteLayout>
  );
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section className="relative md:min-h-[100svh] md:flex md:items-end overflow-hidden">
      {/* MOBILE: full-visible image on top, content below */}
      <div className="md:hidden bg-primary text-white pt-20">
        <div className="relative w-full aspect-[4/5] overflow-hidden">
          <img
            src={heroAirport}
            alt="Choma Travels client checking in with a professional airline agent at an international airport terminal"
            className="w-full h-full object-cover object-center animate-ken-burns"
            fetchPriority="high"
            width={1920}
            height={1200}
          />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-primary" />
        </div>
        <div className="container-luxe pb-14 pt-4 animate-fade-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-dark text-xs font-medium tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            Licensed · IATA · 24/7 concierge
          </span>
          <h1 className="mt-5 font-display font-bold text-4xl sm:text-5xl leading-[1.05] text-balance">
            We Get <span className="gold-text">You There</span>
          </h1>
          <p className="mt-4 text-base text-white/85 leading-relaxed">
            International flight tickets, visas, hotels and full trip organisation to Dubai,
            Turkey, Thailand, Malaysia and beyond — plus signature Uganda safaris.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-cta">
              Plan My Trip <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/destinations" className="btn-outline-light">
              Explore
            </Link>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-3">
            {[
              { k: "12k+", v: "Travellers" },
              { k: "40+", v: "Destinations" },
              { k: "4.9★", v: "Rating" },
            ].map((s) => (
              <div key={s.v} className="glass-dark rounded-2xl px-3 py-3">
                <dt className="font-display text-2xl font-bold text-white">{s.k}</dt>
                <dd className="text-xs text-white/75 mt-1">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* DESKTOP: original overlay hero (unchanged) */}
      <div className="hidden md:block absolute inset-0">
        <img
          src={heroAirport}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover animate-ken-burns"
          width={1920}
          height={1200}
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/85 via-primary/55 to-transparent md:to-primary/10" />
      </div>

      <div className="hidden md:block container-luxe relative pb-32 pt-32 text-white">
        <div className="max-w-2xl animate-fade-up">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-dark text-xs md:text-sm font-medium tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-gold" />
            Licensed · IATA affiliated · 24/7 concierge
          </span>
          <h1 className="mt-6 font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-balance">
            We Get <span className="gold-text">You There</span>
          </h1>
          <p className="mt-6 text-base md:text-lg text-white/85 max-w-xl leading-relaxed">
            International flight tickets, visas, hotels and complete trip organisation to Dubai,
            Turkey, Thailand, Malaysia and beyond — plus signature Uganda safaris when home calls.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/contact" className="btn-cta">
              Plan My Trip <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/destinations" className="btn-outline-light">
              Explore Destinations
            </Link>
          </div>

          <dl className="mt-14 grid grid-cols-3 gap-6 max-w-lg">
            {[
              { k: "12k+", v: "Travellers served" },
              { k: "40+", v: "Destinations" },
              { k: "4.9★", v: "Client rating" },
            ].map((s) => (
              <div key={s.v} className="glass-dark rounded-2xl px-4 py-3">
                <dt className="font-display text-2xl md:text-3xl font-bold text-white">{s.k}</dt>
                <dd className="text-xs md:text-sm text-white/75 mt-1">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 text-xs tracking-[0.3em] uppercase animate-fade-in-slow hidden md:block">
        Scroll to explore
      </div>
    </section>
  );
}

/* ---------- TRUST BAR ---------- */
function TrustBar() {
  const items = [
    "IATA Affiliated",
    "Uganda Tourism Board",
    "AUTO Member",
    "Trusted by 12,000+",
    "24/7 Support",
  ];
  return (
    <section className="py-8 bg-surface border-y border-border/50">
      <div className="container-luxe">
        <div className="flex flex-wrap justify-center gap-x-10 gap-y-3 text-xs md:text-sm font-medium text-muted-foreground tracking-wide">
          {items.map((i) => (
            <span key={i} className="flex items-center gap-2">
              <BadgeCheck className="w-4 h-4 text-gold" /> {i}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- SERVICES ---------- */
function Services() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-luxe">
        <SectionHeader
          eyebrow="Complete travel solutions"
          title={<>One partner for <span className="gold-text">every part</span> of your journey</>}
          copy="From the first flight enquiry to the safari sundowner, we handle it all — so all you have to do is show up."
        />
        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {SERVICES.map((s) => (
            <div
              key={s.slug}
              className="card-lift group relative rounded-3xl bg-card border border-border/70 p-6 md:p-7 overflow-hidden"
            >
              <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative">
                <div className="grid place-items-center w-12 h-12 rounded-2xl bg-primary text-primary-foreground">
                  <s.icon className="w-5 h-5" />
                </div>
                <h3 className="mt-5 font-display font-semibold text-lg text-primary">{s.title}</h3>
                <p className="mt-1 text-sm text-gold font-medium">{s.short}</p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">
                  {s.description}
                </p>
                <Link
                  to="/services"
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary group-hover:text-cta transition-colors"
                >
                  Learn more <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FEATURED DESTINATIONS ---------- */
function FeaturedDestinations() {
  const featured = DESTINATIONS.filter((d) => d.featured);
  return (
    <section className="py-20 md:py-28 bg-surface">
      <div className="container-luxe">
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <SectionHeader
            align="left"
            eyebrow="Signature destinations"
            title={<>Places we know <span className="gold-text">by heart</span></>}
            copy="Ticketed and organised trips to the world's most iconic cities and beaches — Dubai, Turkey, Thailand, Malaysia and Zanzibar — then home for our signature Uganda safaris."
          />
          <Link
            to="/destinations"
            className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-cta transition-colors"
          >
            View all destinations <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {featured.map((d, i) => (
            <article
              key={d.slug}
              className={`card-lift group relative rounded-3xl overflow-hidden bg-card shadow-[var(--shadow-card)] ${
                i === 0 ? "lg:row-span-2 lg:col-span-1" : ""
              }`}
            >
              <div className={`relative overflow-hidden ${i === 0 ? "aspect-[4/5] lg:aspect-[3/5]" : "aspect-[4/5]"}`}>
                <img
                  src={d.image}
                  alt={`${d.name} — ${d.tagline}`}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/95 via-primary/25 to-transparent" />

                <div className="absolute top-4 left-4 flex gap-2">
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wide glass-dark text-white">
                    <MapPin className="w-3 h-3 inline mr-1" /> {d.region}
                  </span>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold font-semibold">
                    {d.category}
                  </p>
                  <h3 className="mt-1 font-display font-bold text-2xl md:text-3xl">{d.name}</h3>
                  <p className="mt-2 text-sm text-white/85 max-w-sm">{d.tagline}</p>
                  <div className="mt-5 flex items-center justify-between">
                    <div className="text-sm">
                      <span className="text-white/60">From</span>{" "}
                      <span className="font-display font-bold text-lg">{d.fromPrice}</span>
                      <span className="text-white/60"> · {d.duration}</span>
                    </div>
                    <Link
                      to="/destinations"
                      className="grid place-items-center w-10 h-10 rounded-full bg-white text-primary group-hover:bg-gold transition-colors"
                      aria-label={`Explore ${d.name}`}
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 md:hidden text-center">
          <Link to="/destinations" className="btn-primary-solid">
            View all destinations <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ---------- EXPERIENCES ---------- */
function Experiences() {
  const exps = [
    { title: "Wildlife Safaris", copy: "Big-5 game drives & tracking" },
    { title: "Luxury Holidays", copy: "Private villas & 5-star suites" },
    { title: "Adventure Travel", copy: "Rwenzoris to Kilimanjaro" },
    { title: "Beach Escapes", copy: "Zanzibar, Maldives, Thailand" },
    { title: "Family Holidays", copy: "Multi-gen adventures" },
    { title: "Corporate Retreats", copy: "Off-sites & incentives" },
    { title: "Honeymoons", copy: "Bespoke romantic getaways" },
    { title: "Pilgrimages", copy: "Umrah, Holy Land, Rome" },
    { title: "Student Tours", copy: "Educational & cultural" },
  ];
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      <div className="container-luxe">
        <SectionHeader
          eyebrow="Travel experiences"
          title={<>A journey for <span className="gold-text">every kind</span> of traveller</>}
          copy="Whether you want a private honeymoon villa or a hundred-strong corporate incentive — we build it around you."
        />
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {exps.map((e) => (
            <div
              key={e.title}
              className="group rounded-2xl border border-border/70 bg-card p-5 md:p-6 hover:border-gold/60 hover:shadow-[var(--shadow-card)] transition-all"
            >
              <h3 className="font-display font-semibold text-primary text-base md:text-lg group-hover:text-cta transition-colors">
                {e.title}
              </h3>
              <p className="mt-1.5 text-xs md:text-sm text-muted-foreground">{e.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- WHY CHOOSE ---------- */
function WhyChoose() {
  const points = [
    { icon: Award, title: "Licensed & Insured", copy: "Fully licensed by the Uganda Tourism Board with global underwriters." },
    { icon: UsersRound, title: "Personal Consultants", copy: "One dedicated planner from enquiry to homecoming." },
    { icon: Globe2, title: "Global Network", copy: "500+ airlines and 2M hotels at partner rates." },
    { icon: HeadphonesIcon, title: "24/7 Support", copy: "A real human on the line in every timezone." },
    { icon: Clock, title: "On-Time Transfers", copy: "Reliable Entebbe pickups with flight tracking." },
    { icon: BadgeCheck, title: "Best-Price Guarantee", copy: "We match or beat verified quotes on any package." },
  ];
  return (
    <section className="py-20 md:py-28 bg-primary text-primary-foreground relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-[0.08] pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 20%, var(--color-gold) 0, transparent 40%), radial-gradient(circle at 80% 80%, white 0, transparent 40%)",
        }}
      />
      <div className="container-luxe relative">
        <SectionHeader
          onDark
          eyebrow="Why Choma"
          title={<>Trusted by travellers <span className="gold-text">from six continents</span></>}
          copy="What sets us apart isn't what we sell — it's how we look after you before, during and after every trip."
        />
        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {points.map((p) => (
            <div
              key={p.title}
              className="rounded-3xl bg-white/5 backdrop-blur border border-white/10 p-6 hover:bg-white/10 transition-colors"
            >
              <div className="grid place-items-center w-12 h-12 rounded-2xl bg-gold text-primary">
                <p.icon className="w-5 h-5" />
              </div>
              <h3 className="mt-5 font-display font-semibold text-lg">{p.title}</h3>
              <p className="mt-2 text-sm text-white/70 leading-relaxed">{p.copy}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- TESTIMONIALS ---------- */
function Testimonials() {
  const quotes = [
    {
      name: "Sarah M.",
      country: "United Kingdom",
      text: "Choma made our gorilla trek in Bwindi absolutely seamless — from Heathrow all the way to the forest floor. Faultless.",
    },
    {
      name: "James R.",
      country: "Australia",
      text: "Best travel team I've ever used. They fixed a re-route mid-trip in ninety minutes. That's why I only book with Choma.",
    },
    {
      name: "Amira K.",
      country: "UAE",
      text: "Elegant, professional, always available. Our Dubai + Zanzibar honeymoon was flawlessly organised.",
    },
  ];
  return (
    <section className="py-20 md:py-28 bg-surface">
      <div className="container-luxe">
        <SectionHeader
          eyebrow="What our travellers say"
          title={<>Real journeys. <span className="gold-text">Real reviews.</span></>}
        />
        <div className="mt-14 grid md:grid-cols-3 gap-5 md:gap-6">
          {quotes.map((q) => (
            <figure
              key={q.name}
              className="rounded-3xl bg-card border border-border/70 p-6 md:p-8 shadow-[var(--shadow-card)] flex flex-col"
            >
              <div className="flex gap-1 text-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4" fill="currentColor" />
                ))}
              </div>
              <blockquote className="mt-4 text-base md:text-lg leading-relaxed text-foreground font-display font-medium">
                "{q.text}"
              </blockquote>
              <figcaption className="mt-6 pt-4 border-t border-border/70">
                <div className="font-semibold text-primary">{q.name}</div>
                <div className="text-xs text-muted-foreground">{q.country}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- FINAL CTA ---------- */
function FinalCta() {
  return (
    <section className="py-20 md:py-28">
      <div className="container-luxe">
        <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-primary text-primary-foreground p-8 md:p-16">
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                "radial-gradient(circle at 80% 20%, var(--color-gold) 0, transparent 50%), radial-gradient(circle at 20% 80%, var(--color-cta) 0, transparent 50%)",
            }}
          />
          <div className="relative max-w-2xl">
            <span className="text-xs md:text-sm uppercase tracking-[0.3em] text-gold font-semibold">
              Ready when you are
            </span>
            <h2 className="mt-4 font-display font-bold text-3xl md:text-5xl leading-[1.1]">
              Tell us where you dream of going. We'll take care of everything else.
            </h2>
            <p className="mt-5 text-white/75 text-base md:text-lg max-w-lg">
              Get a personalised quote in under 24 hours. No commitment — just expert advice from a
              real travel consultant.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-cta">
                <MessageSquare className="w-4 h-4" /> Request Free Quote
              </Link>
              <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className="btn-outline-light">
                WhatsApp Us
              </a>
              <a href={SITE.phoneHref} className="btn-outline-light">
                Call {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- shared ---------- */
function SectionHeader({
  eyebrow,
  title,
  copy,
  align = "center",
  onDark = false,
}: {
  eyebrow: string;
  title: React.ReactNode;
  copy?: string;
  align?: "left" | "center";
  onDark?: boolean;
}) {
  return (
    <div className={align === "center" ? "text-center max-w-2xl mx-auto" : "max-w-2xl"}>
      <span
        className={`inline-flex items-center gap-2 text-xs md:text-sm uppercase tracking-[0.28em] font-semibold ${
          onDark ? "text-gold" : "text-cta"
        }`}
      >
        <Compass className="w-3.5 h-3.5" /> {eyebrow}
      </span>
      <h2
        className={`mt-4 font-display font-bold text-3xl md:text-5xl leading-[1.1] text-balance ${
          onDark ? "text-white" : "text-primary"
        }`}
      >
        {title}
      </h2>
      {copy && (
        <p
          className={`mt-5 text-base md:text-lg leading-relaxed ${
            onDark ? "text-white/70" : "text-muted-foreground"
          }`}
        >
          {copy}
        </p>
      )}
    </div>
  );
}
