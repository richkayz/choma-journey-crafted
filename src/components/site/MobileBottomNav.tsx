import { Link } from "@tanstack/react-router";
import { Compass, Home, Phone, Plane, Send } from "lucide-react";

const items = [
  { to: "/", label: "Home", icon: Home },
  { to: "/destinations", label: "Explore", icon: Compass },
  { to: "/safaris", label: "Safaris", icon: Plane },
  { to: "/contact", label: "Quote", icon: Send },
];

export function MobileBottomNav() {
  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/95 backdrop-blur-xl border-t border-border shadow-[0_-8px_30px_-10px_rgba(10,37,64,0.15)] pb-[env(safe-area-inset-bottom)]">
      <div className="grid grid-cols-5 h-16">
        {items.slice(0, 2).map((i) => (
          <NavItem key={i.to} {...i} />
        ))}
        <div className="relative flex items-center justify-center">
          <a
            href="tel:+256783933461"
            aria-label="Call us"
            className="absolute -top-5 grid place-items-center w-14 h-14 rounded-full bg-gradient-to-br from-[oklch(0.75_0.19_50)] to-[oklch(0.68_0.2_40)] text-white shadow-[0_10px_25px_-5px_rgba(249,115,22,0.55)]"
          >
            <Phone className="w-5 h-5" />
          </a>
        </div>
        {items.slice(2).map((i) => (
          <NavItem key={i.to} {...i} />
        ))}
      </div>
    </nav>
  );
}

function NavItem({
  to,
  label,
  icon: Icon,
}: {
  to: string;
  label: string;
  icon: typeof Home;
}) {
  return (
    <Link
      to={to}
      className="flex flex-col items-center justify-center gap-1 text-muted-foreground text-[11px] font-medium"
      activeProps={{ className: "flex flex-col items-center justify-center gap-1 text-primary text-[11px] font-semibold" }}
      activeOptions={{ exact: to === "/" }}
    >
      <Icon className="w-5 h-5" />
      {label}
    </Link>
  );
}
