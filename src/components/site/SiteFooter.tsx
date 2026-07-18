import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { SITE } from "@/lib/site";
import chomaLogo from "@/assets/choma-logo.png.asset.json";

const columns = [
  {
    title: "Explore",
    links: [
      { to: "/destinations", label: "All Destinations" },
      { to: "/safaris", label: "Uganda Safaris" },
      { to: "/destinations", label: "International Holidays" },
      { to: "/services", label: "Flight Bookings" },
    ],
  },
  {
    title: "Services",
    links: [
      { to: "/services", label: "Airport Transfers" },
      { to: "/services", label: "Visa Assistance" },
      { to: "/services", label: "Hotel Reservations" },
      { to: "/services", label: "Corporate Travel" },
    ],
  },
  {
    title: "Company",
    links: [
      { to: "/about", label: "About Us" },
      { to: "/about", label: "Leadership" },
      { to: "/contact", label: "Contact" },
      { to: "/contact", label: "Careers" },
    ],
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground pt-20 pb-32 lg:pb-16 relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none"
           style={{
             backgroundImage:
               "radial-gradient(circle at 20% 10%, white 0, transparent 40%), radial-gradient(circle at 80% 80%, var(--color-gold) 0, transparent 40%)",
           }}
      />
      <div className="container-luxe relative">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2">
              <span className="grid place-items-center w-11 h-11 rounded-full bg-white overflow-hidden">
                <img src={chomaLogo.url} alt="Choma Travels logo" className="w-full h-full object-contain" />
              </span>
              <span className="font-display font-bold text-xl">
                Choma <span className="gold-text">Travels</span>
              </span>
            </Link>
            <p className="mt-4 text-sm text-white/70 max-w-sm leading-relaxed">
              A licensed full-service travel company based in Kampala, Uganda. We handle everything
              — flights, safaris, transfers, visas, and worldwide holidays — from the moment you
              decide to travel until you're safely home.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-white/80">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 text-gold shrink-0" /> {SITE.address}
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                <a href={SITE.phoneHref} className="hover:text-white">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-0.5 text-gold shrink-0" />
                <a href={SITE.emailHref} className="hover:text-white">
                  {SITE.email}
                </a>
              </li>
            </ul>
            <div className="mt-6 flex gap-3">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social link"
                  className="grid place-items-center w-10 h-10 rounded-full bg-white/10 hover:bg-gold hover:text-primary transition-colors"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-semibold text-white mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l, i) => (
                  <li key={i}>
                    <Link
                      to={l.to}
                      className="text-sm text-white/70 hover:text-gold transition-colors"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Choma Travels Ltd. All rights reserved.</p>
          <p>Licensed by the Uganda Tourism Board · IATA affiliated</p>
        </div>
      </div>
    </footer>
  );
}
