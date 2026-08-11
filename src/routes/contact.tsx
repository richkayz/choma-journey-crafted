import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useState } from "react";
import { z } from "zod";
import { SiteLayout } from "@/components/site/SiteLayout";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/site/Breadcrumbs";
import { submitEnquiry } from "@/lib/enquiry.functions";
import { SITE } from "@/lib/site";

const BASE = "https://chomatravels.com";
const URL_SELF = `${BASE}/contact`;
const TITLE = "Contact Choma Travels — Free Travel Quote in 24 Hours | Kampala, Uganda";
const DESC =
  "Get a personalised travel quote in under 24 hours. WhatsApp +256 783 933 461, call, or email info@chomatravels.com. Office at US Mall Kyanja, Kampala, Uganda.";

const FAQS = [
  {
    q: "How quickly will I get a quote?",
    a: "Every enquiry is answered by a real travel consultant within 2412 hours — often within 05 to 15 Minutes during Kampala business hours (08:00–19:00 +03 EAT).",
  },
  {
    q: "Do you charge for quotes or consultations?",
    a: "No. Quotes, itinerary design and travel advice are completely free and no-commitment.",
  },
  {
    q: "How do I pay for my trip?",
    a: "We accept bank transfers, mobile money (MTN, Airtel), Visa, Mastercard and USD cash at our office. A deposit secures the booking; the balance is due before departure.",
  },
  {
    q: "Can I book flights only, without a package?",
    a: "Absolutely. We book international and domestic flight tickets on 500+ airlines, with or without any other services.",
  },
];

const schema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.string().trim().email("Enter a valid email").max(255),
  phone: z.string().trim().min(6, "Enter a valid phone number").max(30),
  destination: z.string().trim().max(120).optional().or(z.literal("")),
  dates: z.string().trim().max(80).optional().or(z.literal("")),
  pax: z.coerce.number().int().min(1).max(200).optional(),
  services: z.string().trim().max(200).optional().or(z.literal("")),
  message: z.string().trim().max(2000).optional().or(z.literal("")),
  website: z.string().max(0).optional(), // honeypot
});

type FormValues = z.infer<typeof schema>;

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL_SELF },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
    ],
    links: [{ rel: "canonical", href: URL_SELF }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbJsonLd(BASE, [{ name: "Contact", url: "/contact" }]),
        ),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: TITLE,
          url: URL_SELF,
          about: { "@id": "https://chomatravels.com/#organization" },
        }),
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
    ],
  }),
  component: ContactPage,
});

function buildMessage(v: FormValues) {
  return [
    "New travel enquiry from chomatravels.com",
    "",
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    `Phone: ${v.phone}`,
    v.destination ? `Destination: ${v.destination}` : null,
    v.dates ? `Travel dates: ${v.dates}` : null,
    v.pax ? `Travellers: ${v.pax}` : null,
    v.services ? `Services: ${v.services}` : null,
    v.message ? `\nMessage:\n${v.message}` : null,
  ]
    .filter(Boolean)
    .join("\n");
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const send = useServerFn(submitEnquiry);

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = Object.fromEntries(fd.entries());
    const parsed = schema.safeParse(raw);
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0]?.toString() ?? "form";
        if (!errs[key]) errs[key] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    if (parsed.data.website) return; // honeypot
    setFormError(null);
    setSending(true);
    const { website: _hp, ...values } = parsed.data;
    try {
      await send({
        data: {
          ...values,
          destination: values.destination || undefined,
          dates: values.dates || undefined,
          services: values.services || undefined,
          message: values.message || undefined,
        },
      });
      setSent(true);
    } catch {
      const body = buildMessage(parsed.data);
      setFormError(
        "We couldn't send your enquiry automatically. Please email us or send it on WhatsApp — we've kept your details ready.",
      );
      const wa = `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(body)}`;
      window.open(wa, "_blank", "noopener,noreferrer");
    } finally {
      setSending(false);
    }
  };


  return (
    <SiteLayout>
      <section className="pt-32 md:pt-40 pb-10 bg-primary text-primary-foreground">
        <div className="container-luxe max-w-3xl">
          <Breadcrumbs tone="dark" items={[{ label: "Contact" }]} />
          <p className="mt-6 text-xs uppercase tracking-[0.3em] text-gold font-semibold">
            Let's plan your trip
          </p>
          <h1 className="mt-4 font-display font-bold text-4xl md:text-6xl leading-[1.05]">
            Tell us where you dream of going.
          </h1>
          <p className="mt-5 text-white/75 text-base md:text-lg">
            Fill in a few details and a real travel consultant will reply within 24 hours with a
            personalised proposal.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="container-luxe grid lg:grid-cols-[1.4fr_1fr] gap-10">
          <form
            onSubmit={onSubmit}
            noValidate
            className="rounded-3xl bg-card border border-border/70 p-6 md:p-10 shadow-[var(--shadow-card)]"
          >
            <h2 className="font-display font-semibold text-2xl text-primary">Request a quote</h2>
            <p className="text-sm text-muted-foreground mt-1">
              No commitment — free advice from a real planner. Your enquiry is emailed straight to
              our consultants at {SITE.email}.
            </p>

            {/* honeypot */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              className="absolute -left-[9999px] w-px h-px opacity-0"
              aria-hidden="true"
            />

            {sent ? (
              <div className="mt-8 rounded-2xl bg-secondary p-6 text-center">
                <div className="grid place-items-center w-12 h-12 rounded-full bg-gold text-primary mx-auto">
                  <Send className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display font-semibold text-lg text-primary">
                  Message sent — thank you!
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Your enquiry has been emailed to {SITE.email}. A consultant will reply to you
                  shortly. Need us faster? Call {SITE.phone} or message us on WhatsApp.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <a
                    href={SITE.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-cta"
                  >
                    <MessageCircle className="w-4 h-4" /> WhatsApp us
                  </a>
                  <button
                    type="button"
                    onClick={() => setSent(false)}
                    className="btn-outline-light !text-primary !border-primary/30"
                  >
                    Send another
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-8 grid gap-4">
                <Field label="Full name" required error={errors.name}>
                  <input required type="text" name="name" className={inputCls} autoComplete="name" />
                </Field>
                <div className="grid md:grid-cols-2 gap-4">
                  <Field label="Email" required error={errors.email}>
                    <input required type="email" name="email" className={inputCls} autoComplete="email" />
                  </Field>
                  <Field label="Phone / WhatsApp" required error={errors.phone}>
                    <input required type="tel" name="phone" className={inputCls} autoComplete="tel" />
                  </Field>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <Field label="Destination" error={errors.destination}>
                    <input type="text" name="destination" placeholder="e.g. Bwindi, Dubai" className={inputCls} />
                  </Field>
                  <Field label="Travel dates" error={errors.dates}>
                    <input type="text" name="dates" placeholder="e.g. 12–20 Aug" className={inputCls} />
                  </Field>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <Field label="Travellers" error={errors.pax}>
                    <input type="number" min={1} defaultValue={2} name="pax" className={inputCls} />
                  </Field>
                  <Field label="Services needed" error={errors.services}>
                    <input
                      type="text"
                      name="services"
                      placeholder="Flights, safari, visa…"
                      className={inputCls}
                    />
                  </Field>
                </div>
                <Field label="Tell us about your trip" error={errors.message}>
                  <textarea rows={4} name="message" className={inputCls} />
                </Field>
                {formError && (
                  <p role="alert" className="text-sm text-cta font-medium">
                    {formError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={sending}
                  aria-busy={sending}
                  className="btn-cta mt-2 justify-self-start disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  <Send className="w-4 h-4" /> {sending ? "Sending…" : "Send enquiry"}
                </button>
                <p className="text-xs text-muted-foreground">
                  We email your enquiry directly to {SITE.email} and reply within hours. Prefer
                  chat? WhatsApp {SITE.phone}.
                </p>
              </div>
            )}
          </form>

          <aside className="space-y-4">
            <ContactCard
              icon={MessageCircle}
              title="WhatsApp"
              subtitle="Fastest response — under 15 min"
              href={SITE.whatsappHref}
              cta="Chat now"
              highlight
            />
            <ContactCard
              icon={Phone}
              title="Call us"
              subtitle={SITE.phone}
              href={SITE.phoneHref}
              cta="Ring the office"
            />
            <ContactCard
              icon={Mail}
              title="Email"
              subtitle={SITE.email}
              href={SITE.emailHref}
              cta="Send email"
            />
            <div className="rounded-3xl bg-card border border-border/70 p-6">
              <div className="grid place-items-center w-12 h-12 rounded-2xl bg-gold text-primary">
                <MapPin className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display font-semibold text-primary">Office</h3>
              <p className="mt-1 text-sm text-muted-foreground">{SITE.address}</p>
              <p className="mt-3 text-xs text-muted-foreground/80">
                Mon–Sat · 08:00 – 19:00 EAT · 24/7 emergency line for active travellers.
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-surface">
        <div className="container-luxe max-w-3xl">
          <p className="text-xs uppercase tracking-[0.3em] text-cta font-semibold">FAQ</p>
          <h2 className="mt-3 font-display font-bold text-3xl md:text-4xl text-primary">
            Frequently asked questions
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
        </div>
      </section>
    </SiteLayout>
  );
}

const inputCls =
  "w-full px-4 py-3 rounded-xl bg-secondary border border-transparent focus:border-primary/40 focus:bg-card outline-none text-sm transition-colors";

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label} {required && <span className="text-cta">*</span>}
      </span>
      <div className="mt-1.5">{children}</div>
      {error && <p className="mt-1 text-xs text-cta font-medium">{error}</p>}
    </label>
  );
}

function ContactCard({
  icon: Icon,
  title,
  subtitle,
  href,
  cta,
  highlight,
}: {
  icon: typeof Mail;
  title: string;
  subtitle: string;
  href: string;
  cta: string;
  highlight?: boolean;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel="noopener noreferrer"
      className={`group flex items-center gap-4 rounded-3xl p-5 border transition-all ${
        highlight
          ? "bg-primary text-primary-foreground border-primary hover:bg-[oklch(0.3_0.07_258)]"
          : "bg-card border-border/70 hover:border-primary/40 hover:shadow-[var(--shadow-card)]"
      }`}
    >
      <div
        className={`grid place-items-center w-12 h-12 rounded-2xl shrink-0 ${
          highlight ? "bg-white/15" : "bg-secondary text-primary"
        }`}
      >
        <Icon className="w-5 h-5" aria-hidden="true" />
      </div>
      <div className="min-w-0 flex-1">
        <h3 className={`font-display font-semibold ${highlight ? "text-white" : "text-primary"}`}>
          {title}
        </h3>
        <p className={`text-sm truncate ${highlight ? "text-white/75" : "text-muted-foreground"}`}>
          {subtitle}
        </p>
      </div>
      <span className={`text-xs font-semibold ${highlight ? "text-gold" : "text-cta"}`}>
        {cta} →
      </span>
    </a>
  );
}
