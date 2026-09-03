import { useEffect, useMemo, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { ArrowLeft, Minus, Phone, Plus, ShieldCheck, Truck, MessageCircle, CheckCircle2 } from "lucide-react";
import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { getProduct, products } from "@/data/products";
import { Button } from "@/components/ui/button";
import { buildWhatsAppLink, callLink, formatKsh, PHONE_DISPLAY } from "@/lib/contact";

const ProductDetails = () => {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();
  const product = id ? getProduct(id) : undefined;

  const [size, setSize] = useState<string | undefined>(product?.sizes?.[0]);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    setSize(product?.sizes?.[0]);
    setQty(1);
  }, [id, product]);

  const related = useMemo(
    () => products.filter((p) => p.id !== id && p.category === product?.category).slice(0, 4),
    [id, product]
  );

  if (!product) {
    return (
      <Layout>
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold">Product not found</h1>
          <Link to="/products" className="mt-4 inline-block text-primary hover:underline">
            ← Back to products
          </Link>
        </div>
      </Layout>
    );
  }

  const total = product.price * qty;
  const buyMessage = `Hello Ruiru Mabati Factory,%0A%0AI'd like to order:%0A• Product: ${product.name}${
    size ? `%0A• Size: ${size}` : ""
  }%0A• Quantity: ${qty}%0A• Total: ${formatKsh(total)}%0A%0APlease confirm availability and delivery.`;

  const whatsappLink = buildWhatsAppLink(decodeURIComponent(buyMessage));
  const isBuy = searchParams.get("action") === "buy";

  return (
    <Layout>
      <section className="container py-8">
        <Link
          to="/products"
          className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" /> Back to products
        </Link>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="relative overflow-hidden rounded-2xl border border-border bg-gradient-card shadow-card">
            <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
            {product.badge && (
              <span className="absolute left-4 top-4 rounded-md bg-foreground/85 px-3 py-1.5 text-xs font-semibold text-background backdrop-blur">
                {product.badge}
              </span>
            )}
          </div>

          <div className="flex flex-col gap-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-secondary">
              {product.category}
            </div>
            <h1 className="text-3xl font-extrabold leading-tight md:text-4xl">{product.name}</h1>
            {product.sku && (
              <div className="text-sm text-muted-foreground">SKU: {product.sku}</div>
            )}

            <div className="flex items-baseline gap-3">
              <div className="text-4xl font-bold text-primary">{formatKsh(product.price)}</div>
              {product.badge?.includes("Discount") && (
                <span className="rounded-md bg-accent/15 px-2 py-1 text-xs font-semibold text-accent">
                  Save 5%
                </span>
              )}
            </div>

            <p className="text-muted-foreground">{product.description}</p>

            {product.sizes && (
              <div>
                <div className="mb-2 text-sm font-semibold">
                  Size <span className="text-primary">*</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`rounded-lg border px-4 py-2 text-sm font-medium transition-base ${
                        size === s
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-background hover:border-primary/50"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div>
              <div className="mb-2 text-sm font-semibold">Quantity</div>
              <div className="inline-flex items-center rounded-lg border border-border bg-background">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="flex h-10 w-10 items-center justify-center text-muted-foreground hover:text-primary"
                  aria-label="Decrease"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-12 text-center text-sm font-semibold">{qty}</span>
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="flex h-10 w-10 items-center justify-center text-muted-foreground hover:text-primary"
                  aria-label="Increase"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="rounded-xl bg-muted/60 p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Estimated total</span>
                <span className="text-xl font-bold text-primary">{formatKsh(total)}</span>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <Button
                asChild
                size="lg"
                className="gap-2 bg-secondary text-secondary-foreground hover:bg-secondary/90"
              >
                <a href={whatsappLink} target="_blank" rel="noreferrer">
                  <MessageCircle className="h-5 w-5" /> Order on WhatsApp
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                className={`gap-2 bg-primary text-primary-foreground hover:bg-primary/90 ${
                  isBuy ? "ring-2 ring-primary ring-offset-2" : ""
                }`}
              >
                <a href={callLink}>
                  <Phone className="h-5 w-5" /> Call to Order
                </a>
              </Button>
            </div>
            <div className="text-center text-xs text-muted-foreground">
              Or call us directly: <a href={callLink} className="font-semibold text-primary">{PHONE_DISPLAY}</a>
            </div>

            <ul className="mt-2 grid gap-3 border-t border-border pt-5 sm:grid-cols-3">
              {[
                { icon: ShieldCheck, label: "Quality assured" },
                { icon: Truck, label: "Nationwide delivery" },
                { icon: CheckCircle2, label: "Factory-direct pricing" },
              ].map((f) => (
                <li key={f.label} className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
                  <f.icon className="h-4 w-4 text-secondary" /> {f.label}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="container py-12">
          <h2 className="mb-6 text-2xl font-bold">You may also like</h2>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </Layout>
  );
};

export default ProductDetails;
