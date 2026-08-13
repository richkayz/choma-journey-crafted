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
  },
  {
    slug: "airport-transfers",
    title: "Airport Transfers",
    short: "Entebbe pickups & drop-offs",
    description:
      "Reliable, on-time airport pickups and drop-offs across Entebbe, Kampala and every regional hub. Meet & greet, luxury vehicles, 24/7 dispatch.",
    icon: Car,
  },
  {
    slug: "visa-assistance",
    title: "Visa Assistance",
    short: "Schengen · UK · US · Gulf · Asia",
    description:
      "Expert guidance on visa applications, invitation letters, appointment booking, documentation and interview coaching.",
    icon: FileCheck2,
  },
  {
    slug: "travel-insurance",
    title: "Travel Insurance",
    short: "Global coverage from day one",
    description:
      "Medical, baggage, cancellation and adventure-activity cover from top-tier underwriters, priced for every trip and every traveller.",
    icon: ShieldCheck,
  },
  {
    slug: "hotel-reservations",
    title: "Hotel Reservations",
    short: "Boutique to five-star",
    description:
      "Access to two million properties worldwide with hand-picked partner rates, suite upgrades and loyalty benefits.",
    icon: Hotel,
  },
  {
    slug: "uganda-safaris",
    title: "Uganda Safaris",
    short: "Gorilla trekking & wildlife",
    description:
      "Bwindi, Murchison, Queen Elizabeth, Kidepo — from luxury lodge escapes to authentic bush camps, designed by local experts.",
    icon: Compass,
  },
  {
    slug: "international-holidays",
    title: "International Holidays",
    short: "Dubai · Turkey · Thailand · Zanzibar",
    description:
      "Fully-packaged holiday itineraries with flights, transfers, hotels, tours and 24/7 concierge support included.",
    icon: Globe2,
  },
  {
    slug: "corporate-travel",
    title: "Corporate Travel",
    short: "Managed business travel",
    description:
      "Dedicated account manager, corporate rates, real-time reporting, duty-of-care and policy compliance for teams of any size.",
    icon: Briefcase,
  },
  {
    slug: "group-travel",
    title: "Group & MICE",
    short: "10 to 500 travellers",
    description:
      "Group tours, incentives, weddings and pilgrimages — logistics, negotiation and on-ground coordination handled by us.",
    icon: Users,
  },
  {
    slug: "educational-tours",
    title: "Educational Tours",
    short: "School & university trips",
    description:
      "Purpose-built academic and cultural itineraries for schools and universities, with safeguarding built in.",
    icon: GraduationCap,
  },
];
