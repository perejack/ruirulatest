import Layout from "@/components/Layout";
import { ShieldCheck, Award, Truck, Factory } from "lucide-react";

const About = () => (
  <Layout>
    <section className="bg-gradient-hero py-14">
      <div className="container">
        <h1 className="text-3xl font-extrabold md:text-4xl">About Ruiru Mabati Factory</h1>
        <p className="mt-3 max-w-3xl text-foreground/80">
          A modern roofing manufacturing hub in Ruiru, Kenya, equipped with advanced roll-forming and
          coating technology to deliver durable, weather-resistant mabati at factory-direct prices.
        </p>
      </div>
    </section>

    <section className="container grid gap-6 py-12 md:grid-cols-2 lg:grid-cols-4">
      {[
        { icon: Factory, title: "Modern Factory", body: "Advanced roll-forming and coating lines." },
        { icon: ShieldCheck, title: "Quality Control", body: "Consistent gauge & finish on every sheet." },
        { icon: Truck, title: "Nationwide Delivery", body: "Reliable supply across Kenya." },
        { icon: Award, title: "Trusted Brand", body: "Serving residential, commercial & contractors." },
      ].map((f) => (
        <div key={f.title} className="rounded-2xl border border-border bg-gradient-card p-6 shadow-soft">
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-brand text-primary-foreground">
            <f.icon className="h-5 w-5" />
          </div>
          <h3 className="mb-1 font-bold">{f.title}</h3>
          <p className="text-sm text-muted-foreground">{f.body}</p>
        </div>
      ))}
    </section>
  </Layout>
);

export default About;
