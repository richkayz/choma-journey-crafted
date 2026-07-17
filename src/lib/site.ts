export const SITE = {
  name: "Choma Travels",
  tagline: "Travel Beyond Borders With Confidence",
  description:
    "Uganda's premier full-service travel company. International & domestic flights, gorilla trekking safaris, airport transfers, visa assistance, and luxury holiday packages worldwide.",
  phone: "+256 700 000 000",
  phoneHref: "tel:+256700000000",
  whatsapp: "256700000000",
  whatsappHref:
    "https://wa.me/256700000000?text=Hello%20Choma%20Travels%2C%20I%27d%20like%20to%20plan%20a%20trip.",
  email: "hello@chomatravels.com",
  emailHref: "mailto:hello@chomatravels.com",
  address: "Kampala, Uganda",
} as const;

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/destinations", label: "Destinations" },
  { to: "/services", label: "Services" },
  { to: "/safaris", label: "Safaris" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;
