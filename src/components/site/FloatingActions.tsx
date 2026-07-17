import { MessageCircle } from "lucide-react";
import { SITE } from "@/lib/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={SITE.whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-24 lg:bottom-6 right-5 z-40 grid place-items-center w-14 h-14 rounded-full bg-[oklch(0.7_0.16_152)] text-white shadow-[0_15px_40px_-10px_rgba(37,211,102,0.5)] hover:scale-110 transition-transform"
    >
      <MessageCircle className="w-6 h-6" fill="currentColor" />
      <span className="absolute inset-0 rounded-full bg-[oklch(0.7_0.16_152)] animate-ping opacity-30" />
    </a>
  );
}
