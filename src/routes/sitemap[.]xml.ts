import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import { DESTINATIONS } from "@/lib/destinations";
import { SERVICES } from "@/lib/services";


const BASE_URL = "https://chomatravels.com";

interface SitemapEntry {
  path: string;
  changefreq?: "weekly" | "monthly" | "daily" | "yearly";
  priority?: string;
  lastmod?: string;
  images?: { loc: string; caption?: string }[];
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const today = new Date().toISOString().slice(0, 10);
        const entries: SitemapEntry[] = [
          {
            path: "/",
            changefreq: "weekly",
            priority: "1.0",
            lastmod: today,
            images: DESTINATIONS.filter((d) => d.featured).map((d) => ({
              loc: `${BASE_URL}${d.image}`,
              caption: `${d.name} — ${d.tagline}`,
            })),
          },
          {
            path: "/destinations",
            changefreq: "weekly",
            priority: "0.9",
            lastmod: today,
            images: DESTINATIONS.map((d) => ({
              loc: `${BASE_URL}${d.image}`,
              caption: `${d.name} — ${d.tagline}`,
            })),
          },
          {
            path: "/services",
            changefreq: "monthly",
            priority: "0.9",
            lastmod: today,
            images: SERVICES.map((s) => ({
              loc: `${BASE_URL}${s.image}`,
              caption: `${s.title} — ${s.short}`,
            })),
          },
          ...SERVICES.map((s) => ({
            path: `/services/${s.slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
            lastmod: today,
            images: [{ loc: `${BASE_URL}${s.image}`, caption: s.imageAlt }],
          })),

          {
            path: "/safaris",
            changefreq: "weekly",
            priority: "0.9",
            lastmod: today,
            images: DESTINATIONS.filter((d) => d.region === "Uganda").map((d) => ({
              loc: `${BASE_URL}${d.image}`,
              caption: `${d.name} safari — ${d.tagline}`,
            })),
          },
          { path: "/about", changefreq: "monthly", priority: "0.7", lastmod: today },
          { path: "/contact", changefreq: "monthly", priority: "0.8", lastmod: today },
        ];

        const urls = entries.map((e) => {
          const lines = [
            `  <url>`,
            `    <loc>${BASE_URL}${e.path}</loc>`,
            e.lastmod ? `    <lastmod>${e.lastmod}</lastmod>` : null,
            e.changefreq ? `    <changefreq>${e.changefreq}</changefreq>` : null,
            e.priority ? `    <priority>${e.priority}</priority>` : null,
          ];
          if (e.images?.length) {
            for (const img of e.images) {
              lines.push(
                `    <image:image>`,
                `      <image:loc>${img.loc}</image:loc>`,
                img.caption
                  ? `      <image:caption>${escapeXml(img.caption)}</image:caption>`
                  : null,
                `    </image:image>`,
              );
            }
          }
          lines.push(`  </url>`);
          return lines.filter(Boolean).join("\n");
        });

        const xml = [
          `<?xml version="1.0" encoding="UTF-8"?>`,
          `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">`,
          ...urls,
          `</urlset>`,
        ].join("\n");

        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});

function escapeXml(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}
