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

import imgFlights from "@/assets/svc-flight-bookings.jpg";
import imgTransfers from "@/assets/svc-airport-transfers.jpg";
import imgVisa from "@/assets/svc-visa-assistance.jpg";
import imgInsurance from "@/assets/svc-travel-insurance.jpg";
import imgHotels from "@/assets/svc-hotel-reservations.jpg";
import imgSafaris from "@/assets/svc-uganda-safaris.jpg";
import imgHolidays from "@/assets/svc-international-holidays.jpg";
import imgHoneymoon from "@/assets/svc-honeymoon-packages.jpg";
import imgCruise from "@/assets/svc-cruise-bookings.jpg";
import imgCustom from "@/assets/svc-custom-itineraries.jpg";
import imgCorporate from "@/assets/svc-corporate-travel.jpg";
import imgGroup from "@/assets/svc-group-travel.jpg";
import imgEducational from "@/assets/svc-educational-tours.jpg";

export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: LucideIcon;
  emoji?: string;
  keywords?: string[];
  /** Story image for cards and the detail page hero */
  image: string;
  imageAlt: string;
  /** 2–3 short story paragraphs for the detail page */
  story: string[];
  /** What's included / why travellers choose us */
  highlights: string[];
  /** How it works, step by step */
  steps: { title: string; body: string }[];
  /** Call to action headline + button label */
  ctaHeading: string;
  ctaBody: string;
  ctaLabel: string;
  /** Related service slugs */
  related: string[];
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
    image: imgFlights,
    imageAlt: "Boarding pass held at an airport terminal window with an aircraft at golden hour",
    story: [
      "It usually starts with one line in a WhatsApp message: “I need to be in Dubai on the 14th.” Within minutes our ticketing desk is comparing live fares across 500+ airlines, checking baggage rules, transit visas and connection times that actually work.",
      "You get two or three clear options — not a wall of confusing codes. We hold the seat, issue the ticket, and stay with you through check-in, changes and re-routing if plans move.",
    ],
    highlights: [
      "Fares from 500+ airlines, including negotiated corporate rates",
      "Economy, premium, business and first class",
      "Group tickets, infant fares and student allowances",
      "Date changes, refunds and re-issues handled by us",
      "Transit visa and baggage advice before you pay",
    ],
    steps: [
      { title: "Tell us the trip", body: "Route, dates, travellers and cabin — a WhatsApp message is enough." },
      { title: "Compare real options", body: "We send 2–3 priced options with baggage and connection detail." },
      { title: "Ticket & fly", body: "We issue instantly and manage any change until you're home." },
    ],
    ctaHeading: "Ready to book your flight?",
    ctaBody: "Send us your route and dates — you'll have priced options the same day.",
    ctaLabel: "Get flight prices",
    related: ["airport-transfers", "visa-assistance", "travel-insurance", "hotel-reservations"],
  },
  {
    slug: "airport-transfers",
    title: "Car Rentals & Transfers",
    short: "Entebbe pickups & drop-offs",
    description:
      "Reliable, on-time airport pickups and drop-offs across Entebbe, Kampala and every regional hub, plus self-drive and chauffeur car hire.",
    icon: Car,
    emoji: "🚗",
    image: imgTransfers,
    imageAlt: "Chauffeur holding open the door of a black SUV outside an airport arrivals terminal",
    story: [
      "Landing at Entebbe after 14 hours in the air is not the moment to negotiate with a stranger in the car park. Our driver is already there — name board up, engine cool, water in the door.",
      "From there it's a clean, air-conditioned ride to Kampala, Jinja, Fort Portal or your lodge. Need a car for the whole stay? Take a chauffeur-driven sedan, a 4x4 for upcountry roads, or a self-drive with full insurance.",
    ],
    highlights: [
      "Meet & greet at Entebbe International Airport",
      "Flight tracking — we wait when you're delayed",
      "Sedans, SUVs, 4x4 Land Cruisers, vans and coaches",
      "Chauffeur-driven or self-drive with insurance",
      "24/7 dispatch and one WhatsApp number for your driver",
    ],
    steps: [
      { title: "Share your flight", body: "Flight number, arrival time and where you're heading." },
      { title: "We assign a driver", body: "You get the driver's name, photo and number in advance." },
      { title: "Step out and go", body: "Meet & greet at arrivals, luggage loaded, straight to your door." },
    ],
    ctaHeading: "Book your airport pickup",
    ctaBody: "Send your flight details and we'll confirm a driver within the hour.",
    ctaLabel: "Arrange my transfer",
    related: ["flight-bookings", "hotel-reservations", "uganda-safaris", "corporate-travel"],
  },
  {
    slug: "visa-assistance",
    title: "Visa Assistance & Processing",
    short: "Schengen · UK · US · Gulf · Asia",
    description:
      "Expert guidance on visa applications, invitation letters, appointment booking, documentation and interview coaching.",
    icon: FileCheck2,
    emoji: "🛂",
    image: imgVisa,
    imageAlt: "Passport, visa application forms and a pen on a desk beside a laptop",
    story: [
      "Most visa refusals are not about the traveller — they're about a missing bank statement, a weak cover letter or an itinerary that doesn't add up. We build the file the way the consulate reads it.",
      "Schengen, UK, US, Canada, UAE, Qatar, Turkey, China, Thailand, Malaysia and more: we check your documents line by line, book the appointment, prepare you for the interview and track the outcome with you.",
    ],
    highlights: [
      "Document checklist tailored to your visa category",
      "Appointment booking and biometrics scheduling",
      "Cover letters, invitation letters and itinerary support",
      "Flight and hotel reservations for visa purposes",
      "Interview coaching and refusal-recovery advice",
    ],
    steps: [
      { title: "Free eligibility chat", body: "We confirm the right visa route and what it realistically takes." },
      { title: "Build the file", body: "We review every document and fix gaps before submission." },
      { title: "Submit & track", body: "Appointment booked, application lodged, updates until decision." },
    ],
    ctaHeading: "Let's get your visa sorted",
    ctaBody: "Tell us your destination and travel dates for a free eligibility review.",
    ctaLabel: "Start my visa file",
    related: ["flight-bookings", "travel-insurance", "hotel-reservations", "international-holidays"],
  },
  {
    slug: "travel-insurance",
    title: "Travel Insurance",
    short: "Global coverage from day one",
    description:
      "Medical, baggage, cancellation and adventure-activity cover from top-tier underwriters, priced for every trip and every traveller.",
    icon: ShieldCheck,
    emoji: "🛡️",
    image: imgInsurance,
    imageAlt: "Traveller with a backpack and first-aid pouch looking out over mountains",
    story: [
      "A delayed bag, a stomach bug in Bangkok, a cancelled connection — small things become expensive things fast when you're far from home.",
      "We place cover with underwriters that consulates accept and that actually pay: medical and evacuation, baggage, trip cancellation, and add-ons for gorilla trekking, diving and skiing. One page, plain English, sent to your inbox before you fly.",
    ],
    highlights: [
      "Schengen-compliant policies accepted for visa applications",
      "Emergency medical treatment and evacuation cover",
      "Trip cancellation, delay and baggage protection",
      "Adventure add-ons: trekking, diving, safari activities",
      "Family, group and annual multi-trip options",
    ],
    steps: [
      { title: "Share trip details", body: "Destination, dates, ages and any activities planned." },
      { title: "Compare cover", body: "We quote 2–3 policies and explain what each actually pays." },
      { title: "Insured in minutes", body: "Certificate issued by email, ready for your visa file." },
    ],
    ctaHeading: "Travel covered, not exposed",
    ctaBody: "Get an insurance quote in minutes — visa-ready certificates included.",
    ctaLabel: "Quote my insurance",
    related: ["visa-assistance", "flight-bookings", "uganda-safaris", "cruise-bookings"],
  },
  {
    slug: "hotel-reservations",
    title: "Hotel Reservations",
    short: "Boutique to five-star",
    description:
      "Access to two million properties worldwide with hand-picked partner rates, suite upgrades and loyalty benefits.",
    icon: Hotel,
    emoji: "🏨",
    image: imgHotels,
    imageAlt: "Luxury hotel suite with floor-to-ceiling windows overlooking a city skyline at sunset",
    story: [
      "The difference between a good trip and a great one is often the address. A hotel two streets closer to the old town. A room facing the sea instead of the car park.",
      "We book from a network of more than two million properties — boutique riads, business hotels, safari lodges, five-star resorts — and we tell you honestly which one fits your budget and your plan.",
    ],
    highlights: [
      "Hand-picked properties, not just the cheapest listing",
      "Partner rates, suite upgrades and breakfast inclusions",
      "Visa-ready confirmed reservations",
      "Group and event room blocks",
      "Flexible cancellation options where available",
    ],
    steps: [
      { title: "Tell us the vibe", body: "City, dates, budget per night and what matters most to you." },
      { title: "Get a shortlist", body: "3–5 properties with real photos, honest notes and total price." },
      { title: "Confirmed & documented", body: "Voucher issued, ready for check-in or your visa file." },
    ],
    ctaHeading: "Find your perfect stay",
    ctaBody: "Send your city and dates — we'll shortlist hotels that fit your budget.",
    ctaLabel: "Get hotel options",
    related: ["flight-bookings", "airport-transfers", "international-holidays", "honeymoon-packages"],
  },
  {
    slug: "uganda-safaris",
    title: "Safaris & Tour Packages",
    short: "Gorilla trekking & wildlife",
    description:
      "Bwindi, Murchison, Queen Elizabeth, Kidepo — from luxury lodge escapes to authentic bush camps, designed by local experts.",
    icon: Compass,
    emoji: "🦁",
    image: imgSafaris,
    imageAlt: "Safari vehicle on a savannah track with elephants and acacia trees at golden hour",
    story: [
      "This is the Uganda we know by heart. Elephants crossing the track at first light in Murchison. Tree-climbing lions in Ishasha. The silence in Bwindi just before a gorilla family appears three metres away.",
      "We design the route, secure the permits early, choose lodges we've slept in ourselves, and send you with guides who can name every bird you'll hear before breakfast.",
    ],
    highlights: [
      "Gorilla and chimpanzee permits secured in advance",
      "Bwindi, Murchison Falls, Queen Elizabeth, Kidepo, Kibale",
      "Luxury lodges, mid-range camps or authentic bush stays",
      "Expert English-speaking driver-guides and 4x4 game viewers",
      "Extensions to Kenya, Tanzania and Rwanda",
    ],
    steps: [
      { title: "Pick your wildlife", body: "Gorillas, big cats, chimps, birds — or all of it." },
      { title: "We build the route", body: "Day-by-day itinerary with lodges, permits and driving times." },
      { title: "Go on safari", body: "Airport pickup, guide, permits and 24/7 support on the ground." },
    ],
    ctaHeading: "Plan your Uganda safari",
    ctaBody: "Gorilla permits sell out months ahead — let's secure your dates now.",
    ctaLabel: "Plan my safari",
    related: ["airport-transfers", "travel-insurance", "custom-itineraries", "group-travel"],
  },
  {
    slug: "international-holidays",
    title: "International Holidays",
    short: "Dubai · Turkey · Thailand · Zanzibar",
    description:
      "Fully-packaged holiday itineraries with flights, transfers, hotels, tours and 24/7 concierge support included.",
    icon: Globe2,
    emoji: "🌍",
    image: imgHolidays,
    imageAlt: "Beachfront resort pool framed by palm trees beside a turquoise ocean",
    story: [
      "One price, one itinerary, one team to call. Dubai desert dinners, hot-air balloons over Cappadocia, island hopping in Thailand, spice tours and sandbanks in Zanzibar.",
      "Flights, visas, transfers, hotels and tours are booked as a single trip — so nothing falls between two suppliers while you're 6,000km from home.",
    ],
    highlights: [
      "All-in packages: flights, hotels, transfers, tours",
      "Dubai, Turkey, Thailand, Malaysia, Zanzibar, Egypt and more",
      "Family, solo, couple and group departures",
      "Visa support included in the package",
      "24/7 concierge line while you're travelling",
    ],
    steps: [
      { title: "Choose a destination", body: "Or tell us the vibe and budget and we'll suggest three." },
      { title: "See the full itinerary", body: "Day-by-day plan with one all-inclusive price." },
      { title: "Travel worry-free", body: "One team handling flights, visas, hotels and tours." },
    ],
    ctaHeading: "Your next holiday, fully handled",
    ctaBody: "Tell us where you're dreaming of and we'll price the whole trip.",
    ctaLabel: "Build my holiday",
    related: ["flight-bookings", "hotel-reservations", "honeymoon-packages", "custom-itineraries"],
  },
  {
    slug: "honeymoon-packages",
    title: "Honeymoon Packages",
    short: "Romantic escapes, perfectly planned",
    description:
      "Private villas, overwater suites and candlelit dinners in Maldives, Zanzibar, Mauritius, Dubai and Bali — every romantic detail arranged.",
    icon: Heart,
    emoji: "💕",
    image: imgHoneymoon,
    imageAlt: "Overwater villa deck at sunset with two loungers, lanterns and rose petals",
    story: [
      "You've just survived a wedding. The last thing you should be doing is comparing 40 browser tabs.",
      "Tell us your budget and your dream — overwater villa in the Maldives, spice-scented beach house in Zanzibar, infinity pool above Dubai — and we arrange it all, right down to the private dinner on the sand and the flowers waiting in the room.",
    ],
    highlights: [
      "Maldives, Zanzibar, Mauritius, Seychelles, Dubai, Bali",
      "Overwater villas, private pools and beach dinners",
      "Honeymoon perks: upgrades, spa credits, sunset cruises",
      "Quiet-season pricing advice to stretch your budget",
      "Single point of contact from booking to homecoming",
    ],
    steps: [
      { title: "Share your dream", body: "Dates, budget and the feeling you want — barefoot or glamorous." },
      { title: "Two curated options", body: "Handpicked resorts with honeymoon perks negotiated in." },
      { title: "Just show up", body: "Flights, transfers, surprises and support all arranged." },
    ],
    ctaHeading: "Let's plan the honeymoon",
    ctaBody: "Send your wedding date and budget — we'll design two romantic options.",
    ctaLabel: "Design our honeymoon",
    related: ["international-holidays", "hotel-reservations", "cruise-bookings", "flight-bookings"],
  },
  {
    slug: "cruise-bookings",
    title: "Cruise Bookings",
    short: "Mediterranean · Gulf · Caribbean",
    description:
      "Ocean and river cruises with leading lines — cabin selection, shore excursions, flights and pre-cruise hotels booked as one seamless trip.",
    icon: Ship,
    emoji: "🚢",
    image: imgCruise,
    imageAlt: "Modern cruise ship sailing past a Mediterranean coastline at golden hour",
    story: [
      "Unpack once, wake up somewhere new. Cruising is the easiest luxury in travel — as long as someone picks the right cabin, the right deck and the right sailing date.",
      "We book Mediterranean, Gulf, Caribbean, Red Sea and Nile itineraries, add the flights and the pre-cruise hotel night, and pre-book the shore excursions that are worth your money.",
    ],
    highlights: [
      "Leading ocean and river cruise lines",
      "Cabin and deck selection guidance (it matters)",
      "Flights plus pre- and post-cruise hotel nights",
      "Shore excursions and drinks packages pre-booked",
      "Group and celebration sailings",
    ],
    steps: [
      { title: "Pick a region", body: "Mediterranean, Gulf, Caribbean, Nile — plus your travel window." },
      { title: "We match the ship", body: "Cruise line, cabin grade and sailing date to suit you." },
      { title: "Sail as one trip", body: "Flights, hotel, transfers and cruise on one itinerary." },
    ],
    ctaHeading: "Set sail with Choma",
    ctaBody: "Tell us your region and dates — we'll compare ships and cabins for you.",
    ctaLabel: "Compare cruises",
    related: ["international-holidays", "honeymoon-packages", "travel-insurance", "flight-bookings"],
  },
  {
    slug: "custom-itineraries",
    title: "Customized Travel Itineraries",
    short: "Tailor-made, day by day",
    description:
      "Tell us the dates, budget and dream list — we design a bespoke day-by-day itinerary with flights, stays, transfers and experiences included.",
    icon: Map,
    emoji: "🗺️",
    image: imgCustom,
    imageAlt: "World map, notebook itinerary, camera and coffee on a wooden table",
    story: [
      "Some trips don't fit a package. Three countries in 16 days. A family with a toddler and a grandparent. A photographer chasing light.",
      "This is where we start with a blank page and your wish list, then build a day-by-day plan that respects your budget, your energy levels and the actual driving times between places.",
    ],
    highlights: [
      "Blank-page planning around your dates and budget",
      "Multi-country and multi-city routing that actually works",
      "Family-friendly pacing or high-intensity adventure",
      "Restaurants, experiences and hidden-gem recommendations",
      "One document with everything: times, addresses, contacts",
    ],
    steps: [
      { title: "Discovery call", body: "Your dream list, budget, pace and non-negotiables." },
      { title: "Draft itinerary", body: "Day-by-day plan with costs — revised until it's right." },
      { title: "Booked and briefed", body: "Everything reserved, with a single travel pack in your inbox." },
    ],
    ctaHeading: "Design a trip that's entirely yours",
    ctaBody: "Share your dream list and budget — we'll draft an itinerary in 24 hours.",
    ctaLabel: "Start my itinerary",
    related: ["international-holidays", "uganda-safaris", "hotel-reservations", "group-travel"],
  },
  {
    slug: "corporate-travel",
    title: "Corporate & Business Travel",
    short: "Managed business travel",
    description:
      "Dedicated account manager, corporate rates, real-time reporting, duty-of-care and policy compliance for teams of any size.",
    icon: Briefcase,
    emoji: "💼",
    image: imgCorporate,
    imageAlt: "Businesswoman walking through a modern airport terminal with a carry-on and phone",
    story: [
      "When a board meeting moves, the ticket has to move with it — at 22:00, on a Sunday, without three approval emails.",
      "We run managed travel programmes for NGOs, banks, contractors and startups: negotiated fares, one invoice, policy built in, and a named consultant who knows your CEO prefers the aisle.",
    ],
    highlights: [
      "Dedicated account manager and after-hours emergency line",
      "Negotiated corporate airline and hotel rates",
      "Travel policy enforcement and approval workflows",
      "Monthly spend reporting and consolidated invoicing",
      "Duty-of-care tracking for staff in the field",
    ],
    steps: [
      { title: "Programme review", body: "We audit current spend, routes and policy gaps." },
      { title: "Set up the account", body: "Rates, approvals, billing and traveller profiles configured." },
      { title: "Travel and report", body: "Bookings in minutes, spend visibility every month." },
    ],
    ctaHeading: "Take the admin out of business travel",
    ctaBody: "Book a corporate account review and see what your team could save.",
    ctaLabel: "Talk to our corporate desk",
    related: ["flight-bookings", "airport-transfers", "hotel-reservations", "group-travel"],
  },
  {
    slug: "group-travel",
    title: "Group & MICE",
    short: "10 to 500 travellers",
    description:
      "Group tours, incentives, weddings and pilgrimages — logistics, negotiation and on-ground coordination handled by us.",
    icon: Users,
    emoji: "👥",
    image: imgGroup,
    imageAlt: "Group of travellers with luggage boarding a modern coach outside an airport",
    story: [
      "Moving 10 people is a plan. Moving 300 is an operation — group fares, rooming lists, dietary needs, visas at different embassies, and one person who loses their passport.",
      "We've handled church pilgrimages, Umrah groups, sales incentives, destination weddings and conference delegations. You get one coordinator, one manifest and one budget you can defend.",
    ],
    highlights: [
      "Group airfares and block hotel rates",
      "Rooming lists, manifests and visa batch processing",
      "Coaches, guides and on-ground coordinators",
      "Conferences, incentives, weddings, pilgrimages, Umrah & Hajj",
      "Free places and organiser incentives on qualifying groups",
    ],
    steps: [
      { title: "Share the numbers", body: "Group size, dates, destination and budget per person." },
      { title: "We negotiate", body: "Airlines, hotels and venues quoted as a single package." },
      { title: "On-ground delivery", body: "A coordinator with your group from departure to return." },
    ],
    ctaHeading: "Moving a group? Start here",
    ctaBody: "Send your group size and destination for a per-person quote.",
    ctaLabel: "Request a group quote",
    related: ["corporate-travel", "educational-tours", "uganda-safaris", "custom-itineraries"],
  },
  {
    slug: "educational-tours",
    title: "Educational Tours",
    short: "School & university trips",
    description:
      "Purpose-built academic and cultural itineraries for schools and universities, with safeguarding built in.",
    icon: GraduationCap,
    emoji: "🎓",
    image: imgEducational,
    imageAlt: "Students in uniform on an educational tour with a guide at a museum",
    story: [
      "A good school trip is a lesson students remember for 20 years: geography at the Rift Valley escarpment, history in a museum, biology in a wetland.",
      "We plan academic tours for schools and universities with the boring parts done properly — vetted transport, verified accommodation, ratios, consent packs, first aid and a clear emergency chain.",
    ],
    highlights: [
      "Curriculum-linked local and international itineraries",
      "Vetted transport, drivers and student accommodation",
      "Safeguarding, supervision ratios and risk assessments",
      "Parent information packs and payment plans",
      "Free teacher places on qualifying groups",
    ],
    steps: [
      { title: "Learning objectives", body: "Subject focus, year group, numbers and budget per student." },
      { title: "Costed proposal", body: "Itinerary, safety plan and parent-ready documentation." },
      { title: "Escorted delivery", body: "Guides and coordinators with the group throughout." },
    ],
    ctaHeading: "Plan a school or university tour",
    ctaBody: "Tell us your year group and objectives — we'll send a costed proposal.",
    ctaLabel: "Request a school proposal",
    related: ["group-travel", "uganda-safaris", "airport-transfers", "custom-itineraries"],
  },
];

export function getService(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}

export function relatedServices(slug: string) {
  const svc = getService(slug);
  if (!svc) return [];
  return svc.related
    .map((r) => getService(r))
    .filter((s): s is Service => Boolean(s));
}
