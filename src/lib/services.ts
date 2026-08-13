import type { LucideIcon } from "lucide-react";
import {
  Plane,
  Car,
  FileCheck2,
  ShieldCheck,
  Hotel,
  Compass,
  Globe2,
  Briefcase,
  Users,
  GraduationCap,
  Heart,
  Ship,
  Map,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: LucideIcon;
  emoji?: string;
  keywords?: string[];
};


export const SERVICES: Service[] = [
  {
    slug: "flight-bookings",
    title: "Flight Bookings",
    short: "International & domestic",
    description:
      "Competitive fares on 500+ airlines. Business, economy, group and last-minute tickets — booked, ticketed and managed for you end to end.",
    icon: Plane,
    emoji: "✈️",
    keywords: [
      "flight", "flights", "fly", "ticket", "tickets", "air ticket", "airline",
      "airfare", "plane", "booking", "one way", "return", "economy", "business class",
    ],
  },
  {
    slug: "airport-transfers",
    title: "Car Rentals & Transfers",
    short: "Entebbe pickups & drop-offs",
    description:
      "Reliable, on-time airport pickups and drop-offs across Entebbe, Kampala and every regional hub, plus self-drive and chauffeur car hire. Meet & greet, luxury vehicles, 24/7 dispatch.",
    icon: Car,
    emoji: "🚗",
    keywords: [
      "car", "car rental", "car hire", "rent a car", "transfer", "transfers",
      "pickup", "pick up", "drop off", "airport transfer", "taxi", "driver",
      "chauffeur", "entebbe", "shuttle", "van",
    ],
  },
  {
    slug: "visa-assistance",
    title: "Visa Assistance & Processing",
    short: "Schengen · UK · US · Gulf · Asia",
    description:
      "Expert guidance on visa applications, invitation letters, appointment booking, documentation and interview coaching.",
    icon: FileCheck2,
    emoji: "🛂",
    keywords: [
      "visa", "visas", "schengen", "embassy", "permit", "passport", "immigration",
      "appointment", "application", "invitation letter", "documents",
    ],
  },
  {
    slug: "travel-insurance",
    title: "Travel Insurance",
    short: "Global coverage from day one",
    description:
      "Medical, baggage, cancellation and adventure-activity cover from top-tier underwriters, priced for every trip and every traveller.",
    icon: ShieldCheck,
    emoji: "🛡️",
    keywords: [
      "insurance", "cover", "coverage", "medical", "policy", "cancellation",
      "baggage", "travel insurance", "health",
    ],
  },
  {
    slug: "hotel-reservations",
    title: "Hotel Reservations",
    short: "Boutique to five-star",
    description:
      "Access to two million properties worldwide with hand-picked partner rates, suite upgrades and loyalty benefits.",
    icon: Hotel,
    emoji: "🏨",
    keywords: [
      "hotel", "hotels", "accommodation", "stay", "resort", "lodge", "room",
      "rooms", "apartment", "airbnb", "booking", "suite", "night", "nights",
    ],
  },
  {
    slug: "uganda-safaris",
    title: "Safaris & Tour Packages",
    short: "Gorilla trekking & wildlife",
    description:
      "Bwindi, Murchison, Queen Elizabeth, Kidepo — from luxury lodge escapes to authentic bush camps, designed by local experts.",
    icon: Compass,
    emoji: "🦁",
    keywords: [
      "safari", "safaris", "gorilla", "trekking", "wildlife", "game drive",
      "bwindi", "murchison", "queen elizabeth", "kidepo", "uganda", "tour",
      "tours", "national park", "chimpanzee", "big five", "kenya", "tanzania",
      "rwanda", "serengeti", "masai mara",
    ],
  },
  {
    slug: "international-holidays",
    title: "International Holidays",
    short: "Dubai · Turkey · Thailand · Zanzibar",
    description:
      "Fully-packaged holiday itineraries with flights, transfers, hotels, tours and 24/7 concierge support included.",
    icon: Globe2,
    emoji: "🌍",
    keywords: [
      "holiday", "holidays", "vacation", "package", "packages", "dubai",
      "turkey", "istanbul", "thailand", "bangkok", "malaysia", "zanzibar",
      "maldives", "abroad", "getaway", "beach",
    ],
  },
  {
    slug: "honeymoon-packages",
    title: "Honeymoon Packages",
    short: "Romantic escapes, perfectly planned",
    description:
      "Private villas, overwater suites and candlelit dinners in Maldives, Zanzibar, Mauritius, Dubai and Bali — every romantic detail arranged for you.",
    icon: Heart,
    emoji: "💕",
    keywords: [
      "honeymoon", "romantic", "romance", "couple", "couples", "wedding",
      "anniversary", "just married", "maldives", "mauritius", "bali", "villa",
    ],
  },
  {
    slug: "cruise-bookings",
    title: "Cruise Bookings",
    short: "Mediterranean · Gulf · Caribbean",
    description:
      "Ocean and river cruises with leading lines — cabin selection, shore excursions, flights and pre-cruise hotels booked as one seamless trip.",
    icon: Ship,
    emoji: "🚢",
    keywords: [
      "cruise", "cruises", "ship", "sailing", "yacht", "caribbean",
      "mediterranean", "cabin", "boat", "nile cruise",
    ],
  },
  {
    slug: "custom-itineraries",
    title: "Customized Travel Itineraries",
    short: "Tailor-made, day by day",
    description:
      "Tell us the dates, budget and dream list — we design a bespoke day-by-day itinerary with flights, stays, transfers and experiences included.",
    icon: Map,
    emoji: "🗺️",
    keywords: [
      "plan", "plan a trip", "planning", "itinerary", "itineraries", "custom",
      "customized", "tailor made", "tailor-made", "bespoke", "trip", "organise",
      "organize", "arrange", "advice", "where to go",
    ],
  },
  {
    slug: "corporate-travel",
    title: "Corporate & Business Travel",
    short: "Managed business travel",
    description:
      "Dedicated account manager, corporate rates, real-time reporting, duty-of-care and policy compliance for teams of any size.",
    icon: Briefcase,
    emoji: "💼",
    keywords: [
      "corporate", "business", "business trip", "work trip", "company",
      "conference", "meeting", "duty of care", "expense", "employee",
    ],
  },
  {
    slug: "group-travel",
    title: "Group & MICE",
    short: "10 to 500 travellers",
    description:
      "Group tours, incentives, weddings and pilgrimages — logistics, negotiation and on-ground coordination handled by us.",
    icon: Users,
    emoji: "👥",
    keywords: [
      "group", "groups", "mice", "incentive", "pilgrimage", "umrah", "hajj",
      "church", "team", "delegation", "family trip",
    ],
  },
  {
    slug: "educational-tours",
    title: "Educational Tours",
    short: "School & university trips",
    description:
      "Purpose-built academic and cultural itineraries for schools and universities, with safeguarding built in.",
    icon: GraduationCap,
    emoji: "🎓",
    keywords: [
      "school", "student", "students", "university", "educational", "study",
      "academic", "college", "class trip", "excursion",
    ],
  },
];

