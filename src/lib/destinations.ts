import heroGorilla from "@/assets/hero-gorilla.jpg";
import destMurchison from "@/assets/dest-murchison.jpg";
import destQE from "@/assets/dest-queen-elizabeth.jpg";
import destZanzibar from "@/assets/dest-zanzibar.jpg";
import destDubai from "@/assets/dest-dubai.jpg";
import destTurkey from "@/assets/dest-turkey.jpg";
import destThailand from "@/assets/dest-thailand.jpg";
import destKidepo from "@/assets/dest-kidepo.jpg";
import destMalaysia from "@/assets/dest-malaysia.jpg";

export type Destination = {
  slug: string;
  name: string;
  region: "Uganda" | "Africa" | "Middle East" | "Asia" | "Europe";
  category: "Wildlife" | "Beach" | "City" | "Adventure" | "Culture";
  tagline: string;
  duration: string;
  fromPrice: string;
  image: string;
  featured?: boolean;
};

export const DESTINATIONS: Destination[] = [
  {
    slug: "dubai",
    name: "Dubai",
    region: "Middle East",
    category: "City",
    tagline: "Where desert luxury meets skyline glamour",
    duration: "5 days",
    fromPrice: "$1,780",
    image: destDubai,
    featured: true,
  },
  {
    slug: "turkey",
    name: "Turkey",
    region: "Europe",
    category: "Culture",
    tagline: "Balloons over Cappadocia at sunrise",
    duration: "7 days",
    fromPrice: "$2,120",
    image: destTurkey,
    featured: true,
  },
  {
    slug: "thailand",
    name: "Thailand",
    region: "Asia",
    category: "Beach",
    tagline: "Turquoise seas & timeless temples",
    duration: "8 days",
    fromPrice: "$2,340",
    image: destThailand,
    featured: true,
  },
  {
    slug: "malaysia",
    name: "Malaysia",
    region: "Asia",
    category: "City",
    tagline: "Kuala Lumpur skylines & rainforest escapes",
    duration: "7 days",
    fromPrice: "$2,180",
    image: destMalaysia,
    featured: true,
  },
  {
    slug: "zanzibar",
    name: "Zanzibar",
    region: "Africa",
    category: "Beach",
    tagline: "Spice island paradise on the Indian Ocean",
    duration: "6 days",
    fromPrice: "$1,540",
    image: destZanzibar,
    featured: true,
  },
  {
    slug: "bwindi-gorilla-trekking",
    name: "Bwindi Impenetrable Forest",
    region: "Uganda",
    category: "Wildlife",
    tagline: "Face-to-face with mountain gorillas",
    duration: "3 days",
    fromPrice: "$1,890",
    image: heroGorilla,
    featured: true,
  },
  {
    slug: "murchison-falls",
    name: "Murchison Falls",
    region: "Uganda",
    category: "Wildlife",
    tagline: "The world's most powerful waterfall",
    duration: "4 days",
    fromPrice: "$1,240",
    image: destMurchison,
  },
  {
    slug: "queen-elizabeth",
    name: "Queen Elizabeth NP",
    region: "Uganda",
    category: "Wildlife",
    tagline: "Tree-climbing lions & the Kazinga Channel",
    duration: "5 days",
    fromPrice: "$1,450",
    image: destQE,
  },
  {
    slug: "kidepo-valley",
    name: "Kidepo Valley",
    region: "Uganda",
    category: "Wildlife",
    tagline: "Uganda's untamed northern frontier",
    duration: "5 days",
    fromPrice: "$1,680",
    image: destKidepo,
  },
];

export { heroGorilla };
