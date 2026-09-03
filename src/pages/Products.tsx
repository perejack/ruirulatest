import { useMemo, useState } from "react";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const Products = () => {
  const categories = useMemo(
    () => ["All", ...Array.from(new Set(products.map((p) => p.category)))],
    []
  );
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? products : products.filter((p) => p.category === active);

  return (
    <Layout>
      <section className="bg-gradient-hero">
        <div className="container py-12">
          <h1 className="text-3xl font-extrabold text-foreground md:text-4xl">Our Products</h1>
          <p className="mt-2 max-w-2xl text-foreground/85">
            Explore our full range of factory-direct mabati and construction materials.
          </p>
        </div>

        <div className="container pb-16">
          <div className="mb-6 flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition-base ${
                  active === c
                    ? "bg-primary text-primary-foreground shadow-soft"
                    : "bg-background/80 text-foreground hover:bg-background"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Products;
