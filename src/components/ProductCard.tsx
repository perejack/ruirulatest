import { useNavigate } from "react-router-dom";
import { Eye, ShoppingCart } from "lucide-react";
import { Product } from "@/data/products";
import { formatKsh } from "@/lib/contact";
import { Button } from "@/components/ui/button";

interface Props {
  product: Product;
}

const ProductCard = ({ product }: Props) => {
  const navigate = useNavigate();

  const open = (action: "view" | "buy") => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    navigate(`/product/${product.id}${action === "buy" ? "?action=buy" : ""}`);
  };

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-xl bg-background shadow-card transition-base hover:-translate-y-1 hover:shadow-glow">
      {/* Image */}
      <div className="relative aspect-square overflow-hidden bg-background">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
        />

        {/* Brown badge — matches "5% Discount" / "Best Deals" in screenshot */}
        {product.badge && (
          <span className="absolute left-0 top-3 rounded-r-md bg-badge px-3 py-1 text-xs font-semibold text-badge-foreground shadow-soft">
            {product.badge}
          </span>
        )}

        {/* Quick View pill on hover */}
        <button
          onClick={() => open("view")}
          aria-label={`Quick view ${product.name}`}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/85 px-4 py-2 text-xs font-semibold text-background opacity-0 backdrop-blur transition-base group-hover:opacity-100"
        >
          Quick View
        </button>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-2 px-3 pb-3 pt-3 sm:px-4 sm:pb-4">
        <h3 className="line-clamp-2 min-h-[2.5rem] text-xs font-semibold leading-snug text-foreground sm:text-sm sm:min-h-[2.75rem]">
          {product.name}
        </h3>

        <div className="text-xs sm:text-sm">
          <span className="text-muted-foreground">Price</span>{" "}
          <span className="font-bold text-foreground">{formatKsh(product.price)}</span>
        </div>

        <div className="mt-auto grid grid-cols-2 gap-1.5 pt-2 sm:gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => open("view")}
            className="h-8 gap-1 px-2 text-xs border-secondary/50 text-foreground hover:border-secondary hover:bg-secondary/10 sm:h-9 sm:gap-1.5 sm:px-3 sm:text-sm"
          >
            <Eye className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> View
          </Button>
          <Button
            size="sm"
            onClick={() => open("buy")}
            className="h-8 gap-1 px-2 text-xs bg-primary text-primary-foreground hover:bg-primary/90 sm:h-9 sm:gap-1.5 sm:px-3 sm:text-sm"
          >
            <ShoppingCart className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> Buy
          </Button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
