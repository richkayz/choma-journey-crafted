import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useState } from "react";
import { SiteLayout } from "@/components/site/SiteLayout";
import { SITE } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Free Quote | Choma Travels" },
      {
        name: "description",
        content:
          "Get a personalised travel quote in under 24 hours. WhatsApp, call or email Choma Travels in Kampala, Uganda.",
      },
      { property: "og:title", content: "Contact Choma Travels" },
      { property: "og:url", content: "/contact" },
    ],
    links: [{ rel: "canonical", href: "/contact" }],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sent, setSent] = useState(false);

  return (
    <SiteLayout>
      <section className="pt-32 md:pt-40 pb-10 bg-primary text-primary-foreground">
        <div className="container-luxe max-w-3xl">
          <p className="text-xs uppercase tracking-[0.3em] text-gold font-semibold">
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
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="rounded-3xl bg-card border border-border/70 p-6 md:p-10 shadow-[var(--shadow-card)]"
          >
            <h2 className="font-display font-semibold text-2xl text-primary">Request a quote</h2>
            <p className="text-sm text-muted-foreground mt-1">
              No commitment — free advice from a real planner.
            </p>

            {sent ? (
              <div className="mt-8 rounded-2xl bg-secondary p-6 text-center">
                <div className="grid place-items-center w-12 h-12 rounded-full bg-gold text-primary mx-auto">
                  <Send className="w-5 h-5" />
                </div>
                <h3 className="mt-4 font-display font-semibold text-lg text-primary">
                  Thank you — we've got your enquiry.
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  A consultant will be in touch within 24 hours. For faster service, WhatsApp us.
                </p>
              </div>
            ) : (
              <div className="mt-8 grid gap-4">
                <Field label="Full name" required>
                  <input required type="text" name="name" className={inputCls} />
                </Field>
                <div className="grid md:grid-cols-2 gap-4">
                  <Field label="Email" required>
                    <input required type="email" name="email" className={inputCls} />
                  </Field>
                  <Field label="Phone / WhatsApp" required>
                    <input required type="tel" name="phone" className={inputCls} />
                  </Field>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                  <Field label="Destination">
                    <input type="text" name="destination" placeholder="e.g. Bwindi, Dubai" className={inputCls} />
                  </Field>
                  <Field label="Travellers">
                    <input type="number" min={1} defaultValue={2} name="pax" className={inputCls} />
                  </Field>
                </div>
                <Field label="Tell us about your trip">
                  <textarea rows={4} name="message" className={inputCls} />
                </Field>
                <button type="submit" className="btn-cta mt-2 justify-self-start">
                  <Send className="w-4 h-4" /> Send enquiry
                </button>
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
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="mt-4 font-display font-semibold text-primary">Office</h3>
              <p className="mt-1 text-sm text-muted-foreground">Kampala, Uganda</p>
              <p className="mt-3 text-xs text-muted-foreground/80">
                Mon–Sat · 08:00 – 19:00 EAT · 24/7 emergency line for active travellers.
              </p>
            </div>
          </aside>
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
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label} {required && <span className="text-cta">*</span>}
      </span>
      <div className="mt-1.5">{children}</div>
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
        <Icon className="w-5 h-5" />
      </div>
      <div className="min-w-0 flex-1">
        <h4 className={`font-display font-semibold ${highlight ? "text-white" : "text-primary"}`}>
          {title}
        </h4>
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
