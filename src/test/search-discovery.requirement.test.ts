import { describe, expect, it } from "vitest";

// Integration checks exercise the actual HTTP responses search engines receive.
// Start the app before running: bun run dev; bunx vitest run.
const origin = process.env["TEST_APP_ORIGIN"] ?? "http://localhost:8080";
const publicOrigin = "https://chomatravels.com";
type Entity = { [key: string]: unknown };

async function responseAt(path: string) {
  const response = await fetch(`${origin}${path}`);
  expect(response.status).toBe(200);
  return response;
}
async function schemasAt(path: string): Promise<Entity[]> {
  const html = await (await responseAt(path)).text();
  return Array.from(html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g), (match) => JSON.parse(match[1]!) as Entity);
}
function itemsFor(schemas: Entity[], name: string): Entity[] {
  const list = schemas.find((schema) => schema["name"] === name);
  expect(list?.["@type"]).toBe("ItemList");
  return (list?.["itemListElement"] as { item: Entity }[]).map((entry) => entry.item);
}

describe("Search engines can read destinations, tours, and travel services", () => {
  it("A search engine receives destination names and links to their visible descriptions", async () => {
    const destinations = itemsFor(await schemasAt("/destinations"), "Choma Travels destinations");
    expect(destinations).toHaveLength(9);
    for (const destination of destinations) {
      expect(destination["@type"]).toBe("TouristDestination");
      expect(destination["description"]).toEqual(expect.any(String));
      expect(destination["url"]).toMatch(/^https:\/\/chomatravels.com\/destinations#[a-z-]+$/);
    }
  });

  it("A search engine receives international and Uganda trips with destinations and a travel provider", async () => {
    const tours = itemsFor(await schemasAt("/destinations"), "Choma Travels destination tours");
    expect(tours).toHaveLength(9);
    for (const tour of tours) {
      expect(tour["@type"]).toBe("TouristTrip");
      expect(tour["name"]).toMatch(/\d+ days/);
      expect(tour["itinerary"]).toMatchObject({ "@type": "TouristDestination" });
      expect(tour["provider"]).toEqual({ "@id": `${publicOrigin}/#organization` });
    }
  });

  it("A search engine receives the four Uganda safari tours on the safari page", async () => {
    const tours = itemsFor(await schemasAt("/safaris"), "Uganda safari itineraries");
    expect(tours).toHaveLength(4);
    for (const tour of tours) {
      expect(tour["@type"]).toBe("TouristTrip");
      expect(tour["url"]).toMatch(/^https:\/\/chomatravels.com\/safaris#[a-z-]+$/);
    }
  });

  it("A search engine receives every travel service and matching details on its individual page", async () => {
    const services = itemsFor(await schemasAt("/services"), "Choma Travels services");
    expect(services).toHaveLength(13);
    for (const service of services) {
      const path = new URL(String(service["url"])).pathname;
      const detail = (await schemasAt(path)).find((schema) => schema["@type"] === "Service");
      expect(detail).toMatchObject(service);
      expect(detail?.["provider"]).toEqual({ "@id": `${publicOrigin}/#organization` });
      expect(detail?.["image"]).toMatch(/^https:\/\//);
    }
  });
});

describe("Search engines can discover public pages through the XML sitemap", () => {
  it("A search engine receives every public page and service detail in the XML sitemap", async () => {
    const response = await responseAt("/sitemap.xml");
    expect(response.headers.get("content-type")).toContain("application/xml");
    const xml = await response.text();
    const locations = Array.from(xml.matchAll(/<loc>(.*?)<\/loc>/g), (match) => match[1]);
    expect(locations).toHaveLength(19);
    expect(new Set(locations).size).toBe(19);
    for (const path of ["/", "/destinations", "/services", "/safaris", "/about", "/contact"]) {
      expect(locations).toContain(`${publicOrigin}${path}`);
    }
    const services = itemsFor(await schemasAt("/services"), "Choma Travels services");
    for (const service of services) expect(locations).toContain(service["url"]);
    expect(xml).not.toContain("<lastmod>");
    expect(xml).not.toContain("https://chomatravels.comhttps://");
    expect(xml).toContain("<image:image>");
  });

  it("A search engine finds the public sitemap address in robots instructions", async () => {
    const robots = await (await responseAt("/robots.txt")).text();
    expect(robots).toContain(`Sitemap: ${publicOrigin}/sitemap.xml`);
    expect(robots).not.toMatch(/Disallow:\s*\/\s*(?:\n|$)/);
  });
});
