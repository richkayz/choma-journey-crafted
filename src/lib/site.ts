export const SITE = {
  name: "Choma Travels",
  tagline: "We Get You There",
  description:
    "Uganda-based full-service travel company. International & domestic flights, gorilla trekking safaris, airport pickups, visa guidance, hotel reservations, tailor-made holidays, honeymoons, corporate & educational tours.",
  phone: "+256 758 404 204",
  phoneHref: "tel:+256758404204",
  altPhone: "+256 758 404 204",
  altPhoneHref: "tel:+256758404204",
  whatsapp: "256758404204",
  whatsappHref:
    "https://wa.me/256758404204?text=Hello%20Choma%20Travels%2C%20I%27d%20like%20to%20plan%20a%20trip.",
  email: "info@chomatravels.com",
  emailHref: "mailto:info@chomatravels.com",
  address: "US Mall Kyanja, RM L2 17, Kampala, Uganda",
  website: "www.chomatravels.com",
} as const;

export const NAV_LINKS = [
  { to: "/", label: "Home" },
  { to: "/destinations", label: "Destinations" },
  { to: "/services", label: "Services" },
  { to: "/safaris", label: "Safaris" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const;
