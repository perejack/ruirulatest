import Layout from "@/components/Layout";
import { Phone, MessageCircle, MapPin, Clock } from "lucide-react";
import { PHONE_DISPLAY, callLink, buildWhatsAppLink } from "@/lib/contact";

const Contact = () => (
  <Layout>
    <section className="bg-gradient-hero py-14">
      <div className="container">
        <h1 className="text-3xl font-extrabold md:text-4xl">Contact Us</h1>
        <p className="mt-3 max-w-2xl text-foreground/80">
          We're here to help with quotes, orders, and delivery. Reach us anytime.
        </p>
      </div>
    </section>

    <section className="container grid gap-6 py-12 md:grid-cols-2">
      <a
        href={callLink}
        className="group rounded-2xl border border-border bg-gradient-card p-6 shadow-soft transition-base hover:-translate-y-1 hover:shadow-glow"
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-brand text-primary-foreground">
          <Phone className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-bold">Call to Order</h3>
        <p className="mt-1 text-sm text-muted-foreground">Talk to our sales team directly.</p>
        <p className="mt-3 text-xl font-bold text-primary">{PHONE_DISPLAY}</p>
      </a>

      <a
        href={buildWhatsAppLink("Hello RMF, I'd like to inquire about your products.")}
        target="_blank"
        rel="noreferrer"
        className="group rounded-2xl border border-border bg-gradient-card p-6 shadow-soft transition-base hover:-translate-y-1 hover:shadow-float"
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
          <MessageCircle className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-bold">WhatsApp</h3>
        <p className="mt-1 text-sm text-muted-foreground">Chat with us instantly for quotes.</p>
        <p className="mt-3 text-xl font-bold text-accent">{PHONE_DISPLAY}</p>
      </a>

      <div className="rounded-2xl border border-border bg-gradient-card p-6 shadow-soft">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
          <MapPin className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-bold">Location</h3>
        <p className="mt-1 text-sm text-muted-foreground">Ruiru, Kiambu County, Kenya</p>
      </div>

      <div className="rounded-2xl border border-border bg-gradient-card p-6 shadow-soft">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-secondary text-secondary-foreground">
          <Clock className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-bold">Hours</h3>
        <p className="mt-1 text-sm text-muted-foreground">Mon–Sat: 7:00 AM – 6:00 PM</p>
      </div>
    </section>
  </Layout>
);

export default Contact;
