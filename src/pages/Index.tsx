import Layout from "@/components/Layout";
import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Index = () => {
  const featured = products.slice(0, 16);
  return (
    <Layout>
      <Hero />

      {/* Description block on cyan background, matching the screenshot */}
      <section className="bg-gradient-hero">
        <div className="container py-10 md:py-14">
          <p className="mx-auto max-w-5xl text-base leading-relaxed text-foreground/90 md:text-lg">
            Ruiru Mabati Factory production area is a modern roofing manufacturing hub
            specializing in high-quality mabati roofing sheets in Kenya, including versatile
            mabati, box profile, corrugated, brick tile, Njenga S profile, Roman tiles, and
            reject mabati. Located in Ruiru, the factory is equipped with advanced roll-forming
            and coating technology to ensure durable, weather-resistant, and affordable roofing
            solutions. Whether you are comparing rmf europe tile g28 price or other mabati
            options, Ruiru Mabati Factory offers competitive versatile mabati prices in Kenya,
            factory-direct supply, consistent quality control, and reliable production capacity
            to meet residential, commercial, and contractor roofing demands across Kenya.
          </p>
        </div>

        {/* Featured product grid still on the cyan background */}
        <div className="container pb-16">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-semibold text-primary shadow-card transition-base hover:scale-105 hover:shadow-glow"
            >
              Browse All Products <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
