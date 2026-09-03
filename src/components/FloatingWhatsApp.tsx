import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/contact";

const FloatingWhatsApp = () => {
  const link = buildWhatsAppLink("Hello Ruiru Mabati Factory, I'd like to talk to you.");
  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      aria-label="Talk to us on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-full bg-accent px-4 py-3 text-accent-foreground shadow-float transition-base hover:scale-105 animate-float-bob"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inset-0 rounded-full animate-pulse-ring" />
        <MessageCircle className="h-6 w-6" />
      </span>
      <span className="text-sm font-semibold">Talk to us</span>
    </a>
  );
};

export default FloatingWhatsApp;
