import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link to="/" className="btn-cta">
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="btn-primary-solid"
          >
            Try again
          </button>
          <a href="/" className="btn-outline-light !text-primary !border-primary/30">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Choma Travels — Flights, Safaris & Luxury Holidays" },
      {
        name: "description",
        content:
          "Flights, gorilla trekking safaris, airport transfers, visas and worldwide holiday packages from Uganda's premier travel company.",
      },
      { name: "theme-color", content: "#0A2540" },
      { property: "og:site_name", content: "Choma Travels" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:title", content: "Choma Travels — Flights, Safaris & Luxury Holidays" },
      { name: "twitter:title", content: "Choma Travels — Flights, Safaris & Luxury Holidays" },
      { property: "og:description", content: "Flights, gorilla trekking safaris, airport transfers, visas and worldwide holiday packages from Uganda's premier travel company." },
      { name: "twitter:description", content: "Flights, gorilla trekking safaris, airport transfers, visas and worldwide holiday packages from Uganda's premier travel company." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/jn6KUfJX5rhg5ygQn62p5jgsX7G3/social-images/social-1784308594755-WhatsApp_Image_2026-07-16_at_11.42.26_AM.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/jn6KUfJX5rhg5ygQn62p5jgsX7G3/social-images/social-1784308594755-WhatsApp_Image_2026-07-16_at_11.42.26_AM.webp" },
      { name: "google-site-verification", content: "E29mPYDTMZYbOJLZ9ROueGdCcugC6uRYzk5ZuFZxZ0s" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: "/choma-favicon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Inter:wght@400;500;600;700&display=swap",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": ["TravelAgency", "LocalBusiness", "Organization"],
              "@id": "https://chomatravels.com/#organization",
              name: "Choma Travels",
              legalName: "Choma Travels Ltd",
              slogan: "We Get You There",
              description:
                "Uganda-based full-service travel company offering international and domestic flights, airport pickups and drop-offs, visa guidance, hotel reservations, tailor-made holiday packages, Uganda safaris, corporate travel, educational tours, honeymoon packages and international vacations.",
              url: "https://chomatravels.com",
              logo: "https://chomatravels.com/choma-favicon.png",
              image: "https://chomatravels.com/choma-favicon.png",
              email: "info@chomatravels.com",
              telephone: "+256758404204",
              priceRange: "$$-$$$$",
              areaServed: [
                "Uganda",
                "Kenya",
                "Tanzania",
                "Rwanda",
                { "@type": "Place", name: "Worldwide" },
              ],
              address: {
                "@type": "PostalAddress",
                streetAddress: "US Mall Kyanja, RM L2 17",
                addressLocality: "Kampala",
                addressRegion: "Central Region",
                addressCountry: "UG",
              },
              contactPoint: [
                {
                  "@type": "ContactPoint",
                  telephone: "+256758404204",
                  contactType: "reservations",
                  areaServed: "Worldwide",
                  availableLanguage: ["English", "Swahili", "Luganda"],
                },
                {
                  "@type": "ContactPoint",
                  telephone: "+256758404204",
                  contactType: "customer service",
                  areaServed: "Worldwide",
                  availableLanguage: ["English"],
                },
              ],
              sameAs: [
                "https://www.chomatravels.com",
              ],
            },
            {
              "@type": "WebSite",
              "@id": "https://chomatravels.com/#website",
              url: "https://chomatravels.com",
              name: "Choma Travels",
              publisher: { "@id": "https://chomatravels.com/#organization" },
              inLanguage: "en",
              potentialAction: {
                "@type": "SearchAction",
                target: "https://chomatravels.com/destinations?q={search_term_string}",
                "query-input": "required name=search_term_string",
              },
            },
          ],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
