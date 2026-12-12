import type { Destination } from "./destinations";
import type { Service } from "./services";

export const PUBLIC_ORIGIN = "https://chomatravels.com";
export const publicUrl = (path: string) => new URL(path, `${PUBLIC_ORIGIN}/`).href;
const provider = { "@id": `${PUBLIC_ORIGIN}/#organization` };

export function destinationSchema(destination: Destination) {
  return {
    "@type": "TouristDestination",
    "@id": `${PUBLIC_ORIGIN}/destinations#${destination.slug}`,
    name: destination.name,
    description: destination.tagline,
    image: publicUrl(destination.image),
    touristType: destination.category,
    url: `${PUBLIC_ORIGIN}/destinations#${destination.slug}`,
  };
}

export function tourSchema(destination: Destination, path: "/destinations" | "/safaris") {
  const url = `${PUBLIC_ORIGIN}${path}#${destination.slug}`;
  return {
    "@type": "TouristTrip",
    "@id": `${url}-tour`,
    name: `${destination.duration} ${destination.name} ${path === "/safaris" ? "safari" : "trip"}`,
    description: `${destination.tagline}. ${destination.duration} with Choma Travels.`,
    image: publicUrl(destination.image),
    url,
    touristType: destination.category,
    provider,
    itinerary: destinationSchema(destination),
  };
}

export function serviceSchema(service: Service) {
  const url = `${PUBLIC_ORIGIN}/services/${service.slug}`;
  return {
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.title,
    serviceType: service.short,
    description: service.description,
    image: publicUrl(service.image),
    url,
    areaServed: "Worldwide",
    provider,
  };
}
