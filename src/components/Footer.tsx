import { Phone, MapPin, MessageCircle } from "lucide-react";
import { PHONE_DISPLAY, callLink, buildWhatsAppLink } from "@/lib/contact";

const Footer = () => {
  return (
    <footer className="mt-20 border-t border-border bg-muted/40">
      <div className="container grid gap-8 py-12 md:grid-cols-3">
        <div>
          <h3 className="mb-3 text-lg font-bold text-primary">Ruiru Mabati Factory Ltd.</h3>
          <p className="text-sm text-muted-foreground">
            Leading roofing sheets & construction materials supplier in Kenya. Factory-direct quality
            mabati at competitive prices.
          </p>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider">Get in touch</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a href={callLink} className="flex items-center gap-2 text-muted-foreground hover:text-primary">
                <Phone className="h-4 w-4" /> {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={buildWhatsAppLink("Hello RMF, I'd like to make an inquiry.")}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-muted-foreground hover:text-accent"
              >
                <MessageCircle className="h-4 w-4" /> Chat on WhatsApp
              </a>
            </li>
            <li className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="h-4 w-4" /> Ruiru, Kiambu County, Kenya
            </li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-sm font-semibold uppercase tracking-wider">Categories</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Roofing Sheets</li>
            <li>Construction Materials</li>
            <li>Hardware</li>
            <li>Fencing</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Ruiru Mabati Factory Ltd. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
