import { Link } from "@tanstack/react-router";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";
import { NAV_LINKS, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import chomaLogo from "@/assets/choma-logo.png.asset.json";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white/85 backdrop-blur-xl shadow-[0_2px_20px_-8px_rgba(10,37,64,0.15)]"
          : "bg-transparent",
      )}
    >
      <div className="container-luxe flex items-center justify-between h-16 md:h-20">
        <Link to="/" className="flex items-center gap-2 group" aria-label="Choma Travels home">
          <span
            className={cn(
              "grid place-items-center w-10 h-10 rounded-full overflow-hidden transition-colors",
              scrolled ? "bg-white ring-1 ring-primary/10" : "bg-white/95",
            )}
          >
            <img src={chomaLogo.url} alt="Choma Travels logo" className="w-full h-full object-contain" />
          </span>
          <span
            className={cn(
              "font-display font-bold text-lg tracking-tight transition-colors",
              scrolled ? "text-primary" : "text-white",
            )}
          >
            Choma <span className="gold-text">Travels</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              activeOptions={{ exact: l.to === "/" }}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-all",
                scrolled
                  ? "text-foreground/80 hover:text-primary hover:bg-secondary"
                  : "text-white/90 hover:text-white hover:bg-white/10",
              )}
              activeProps={{
                className: cn(
                  "px-4 py-2 rounded-full text-sm font-semibold",
                  scrolled ? "text-primary bg-secondary" : "text-white bg-white/15",
                ),
              }}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <a
            href={SITE.phoneHref}
            className={cn(
              "flex items-center gap-2 text-sm font-medium transition-colors",
              scrolled ? "text-foreground/80 hover:text-primary" : "text-white/90 hover:text-white",
            )}
          >
            <Phone className="w-4 h-4" />
            {SITE.phone}
          </a>
          <Link to="/contact" className="btn-cta text-sm">
            Request Quote
          </Link>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "lg:hidden grid place-items-center w-10 h-10 rounded-full transition-colors",
            scrolled ? "bg-secondary text-primary" : "bg-white/15 text-white backdrop-blur",
          )}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "lg:hidden fixed inset-x-0 top-16 bottom-0 bg-white transition-transform duration-300 overflow-y-auto",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="container-luxe py-8 flex flex-col gap-2">
          {NAV_LINKS.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              onClick={() => setOpen(false)}
              className="py-4 px-4 rounded-2xl text-lg font-display font-semibold text-foreground hover:bg-secondary transition-colors border-b border-border/60"
            >
              {l.label}
            </Link>
          ))}
          <div className="mt-6 flex flex-col gap-3">
            <a href={SITE.phoneHref} className="btn-primary-solid">
              <Phone className="w-4 h-4" /> Call {SITE.phone}
            </a>
            <Link to="/contact" onClick={() => setOpen(false)} className="btn-cta">
              Request a Quote
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
