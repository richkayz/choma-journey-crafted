import { Link } from "@tanstack/react-router";
import { ChevronRight, Home } from "lucide-react";

export type Crumb = { label: string; to?: string };

export function Breadcrumbs({ items, tone = "light" }: { items: Crumb[]; tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <nav
      aria-label="Breadcrumb"
      className={dark ? "text-white/80" : "text-muted-foreground"}
    >
      <ol className="flex flex-wrap items-center gap-1.5 text-xs md:text-sm">
        <li className="flex items-center gap-1.5">
          <Link
            to="/"
            className={`inline-flex items-center gap-1 hover:underline ${dark ? "text-white/85" : "text-foreground/80"}`}
          >
            <Home className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="sr-only">Home</span>
          </Link>
        </li>
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} className="flex items-center gap-1.5">
              <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
              {last || !c.to ? (
                <span aria-current={last ? "page" : undefined} className={dark ? "text-white" : "text-foreground"}>
                  {c.label}
                </span>
              ) : (
                <Link to={c.to} className="hover:underline">
                  {c.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export function breadcrumbJsonLd(base: string, items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${base}/` },
      ...items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 2,
        name: it.name,
        item: `${base}${it.url}`,
      })),
    ],
  };
}
