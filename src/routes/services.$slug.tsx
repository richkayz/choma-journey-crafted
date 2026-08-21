import { Link, createFileRoute, notFound } from "@tanstack/react-router";
import { ArrowRight, ArrowLeft, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/site/Breadcrumbs";
import { SERVICES, getService, relatedServices } from "@/lib/services";
import { SITE } from "@/lib/site";

const BASE = "https://chomatravels.com";

export const Route = createFileRoute("/services/$slug")({
  loader: ({ params }) => {
    const service = getService(params.slug);
    if (!service) throw notFound();
    return { slug: service.slug };
  },
  head: ({ params }) => {
    const s = getService(params.slug);
    if (!s) {
      return {
        meta: [
          { title: "Service not found — Choma Travels" },
          { name: "robots", content: "noindex" },
        ],
      };
    }
    const url = `${BASE}/services/${s.slug}`;
    const title = `${s.title} — Choma Travels Uganda`.slice(0, 60);
    const desc = s.description.slice(0, 155);
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbJsonLd(BASE, [
              { name: "Services", url: "/services" },
              { name: s.title, url: `/services/${s.slug}` },
            ]),
          ),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: s.title,
            serviceType: s.short,
            description: s.description,
            url,
            areaServed: "Worldwide",
            provider: { "@id": `${BASE}/#organization` },
          }),
        },
      ],
    };
  },
  component: ServiceDetailPage,
  notFoundComponent: ServiceNotFound,
});

function whatsappFor(title: string) {
  const text = `Hello Choma Travels, I'd like help with ${title}.`;
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

function ServiceDetailPage() {
  const { slug } = Route.useLoaderData();
  const service = getService(slug)!;
  const related = relatedServices(slug);

  return (
    <SiteLayout>
      <article>
        {/* Hero */}
        <section className="relative pt-28 md:pt-36 pb-14 md:pb-20 bg-primary text-primary-foreground overflow-hidden">
          <img
            src={service.image}
            alt=""
            aria-hidden="true"
            width={1280}
            height={800}
            className="absolute inset-0 w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/85 to-primary/60" />
          <div className="container-luxe relative">
            <Breadcrumbs
              tone="dark"
              items={[{ label: "Services", to: "/services" }, { label: service.title }]}
            />
            <p className="mt-6 text-xs uppercase tracking-[0.3em] text-gold font-semibold">
              {service.emoji} {service.short}
            </p>
            <h1 className="mt-4 font-display font-bold text-3xl md:text-5xl max-w-3xl leading-[1.08]">
              {service.title}
            </h1>
            <p className="mt-5 text-white/80 max-w-2xl text-base md:text-lg leading-relaxed">
              {service.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-cta">
                {service.ctaLabel} <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappFor(service.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp us
              </a>
              <a
                href={SITE.phoneHref}
                className="btn-outline-light inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4" aria-hidden="true" /> {SITE.phone}
              </a>
            </div>
          </div>
        </section>

        {/* Story + image */}
        <section className="py-14 md:py-20">
          <div className="container-luxe grid gap-10 lg:grid-cols-[1.1fr_1fr] items-start">
            <div>
              <h2 className="font-display font-bold text-2xl md:text-3xl text-primary">
                The Choma way
              </h2>
              {service.story.map((p, i) => (
                <p key={i} className="mt-4 text-muted-foreground leading-relaxed md:text-lg">
                  {p}
                </p>
              ))}
              <ul className="mt-8 grid gap-3">
                {service.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-foreground/90">
                    <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link to="/contact" className="btn-cta">
                  {service.ctaLabel} <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={whatsappFor(service.title)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline inline-flex items-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" /> WhatsApp us
                </a>
              </div>
            </div>
            <figure className="rounded-3xl overflow-hidden shadow-[var(--shadow-luxe)]">
              <img
                src={service.image}
                alt={service.imageAlt}
                loading="lazy"
                width={1280}
                height={800}
                className="w-full h-full object-cover aspect-[4/3]"
              />
              <figcaption className="sr-only">{service.imageAlt}</figcaption>
            </figure>
          </div>
        </section>

        {/* Steps */}
        <section className="py-14 md:py-20 bg-surface">
          <div className="container-luxe">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-primary">How it works</h2>
            <ol className="mt-8 grid gap-5 md:grid-cols-3">
              {service.steps.map((step, i) => (
                <li
                  key={step.title}
                  className="rounded-3xl bg-card border border-border/70 p-6 hover:shadow-[var(--shadow-luxe)] transition-shadow"
                >
                  <span className="grid place-items-center w-10 h-10 rounded-full bg-primary text-primary-foreground font-display font-bold">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 font-display font-semibold text-lg text-primary">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{step.body}</p>
              </li>
              ))}
            </ol>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link to="/contact" className="btn-cta">
                {service.ctaLabel} <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappFor(service.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" /> Chat on WhatsApp
              </a>
              <a
                href={SITE.phoneHref}
                className="btn-outline inline-flex items-center gap-2"
              >
                <Phone className="w-4 h-4" aria-hidden="true" /> {SITE.phone}
              </a>
            </div>
          </div>
        </section>

        {/* Related services */}
        <section className="py-14 md:py-20">
          <div className="container-luxe">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-primary">
              Related services
            </h2>
            <p className="mt-2 text-muted-foreground">
              Travellers who book {service.title.toLowerCase()} usually add these.
            </p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  to="/services/$slug"
                  params={{ slug: r.slug }}
                  className="group rounded-3xl overflow-hidden bg-card border border-border/70 hover:shadow-[var(--shadow-luxe)] transition-all hover:-translate-y-1"
                >
                  <img
                    src={r.image}
                    alt={r.imageAlt}
                    loading="lazy"
                    width={1280}
                    height={800}
                    className="w-full aspect-[16/10] object-cover"
                  />
                  <div className="p-5">
                    <h3 className="font-display font-semibold text-primary">{r.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{r.short}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-cta">
                      Explore {r.title}
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container-luxe text-center max-w-2xl">
            <h2 className="font-display font-bold text-3xl md:text-4xl">
              {service.ctaHeading}
            </h2>
            <p className="mt-4 text-white/75">{service.ctaBody}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link to="/contact" className="btn-cta">
                {service.ctaLabel} <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappFor(service.title)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" /> Chat on WhatsApp
              </a>
            </div>
            <div className="mt-8">
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white"
              >
                <ArrowLeft className="w-4 h-4" /> All {SERVICES.length} services
              </Link>
            </div>
          </div>
        </section>
      </article>
    </SiteLayout>
  );
}

function ServiceNotFound() {
  return (
    <SiteLayout>
      <section className="pt-32 md:pt-40 pb-20">
        <div className="container-luxe text-center max-w-xl">
          <h1 className="font-display font-bold text-3xl md:text-4xl text-primary">
            Service not found
          </h1>
          <p className="mt-4 text-muted-foreground">
            That page doesn't exist — but we probably still offer what you need.
          </p>
          <div className="mt-8">
            <Link to="/services" className="btn-cta">
              Browse all services <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
