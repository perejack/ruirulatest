import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/contact";

const Hero = () => {
  const chatLink = buildWhatsAppLink(
    "Hello Ruiru Mabati Factory, I'd like to chat about your roofing products."
  );

  return (
    <section className="relative overflow-hidden bg-gradient-hero">
      {/* Soft light overlay like screenshot */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(0_0%_100%/0.35),transparent_60%)]" />

      <div className="container relative grid items-center gap-8 py-12 md:grid-cols-[1fr_auto] md:py-16">
        <div className="flex flex-col gap-6">
          <h1 className="max-w-3xl text-2xl font-extrabold leading-[1.15] text-foreground sm:text-3xl md:text-5xl lg:text-6xl">
            Leading Roofing Sheets &amp;<br className="hidden sm:block" /> Construction Materials Supplier in Kenya
          </h1>
        </div>

        {/* Chat Now pill — white with red text + circular green chat bubble */}
        <a
          href={chatLink}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex w-fit items-center gap-3 self-start rounded-full bg-background px-6 py-3 text-lg font-semibold text-primary shadow-card transition-base hover:scale-105 hover:shadow-glow md:self-center md:px-8 md:py-4 md:text-xl"
        >
          <span>Chat Now</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary text-secondary-foreground shadow-soft md:h-10 md:w-10">
            <MessageCircle className="h-5 w-5 fill-current" />
          </span>
        </a>
      </div>
    </section>
  );
};

export default Hero;
