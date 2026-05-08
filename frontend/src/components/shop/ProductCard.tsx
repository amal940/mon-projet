import { Link } from "react-router-dom";
import { Product, productImage } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { ShoppingBag } from "lucide-react";
import { useStore } from "@/context/StoreContext";

interface Props { product: Product; index?: number; }

export const ProductCard = ({ product, index = 0 }: Props) => {
  const { addToCart } = useStore();
  // Support both shapes: product.category?.name OR product.categoryName
  const categoryLabel = product.category?.name ?? product.categoryName;

  return (
    <article
      className="group animate-fade-up"
      style={{ animationDelay: `${Math.min(index * 60, 400)}ms` }}
    >
      <Link to={`/product/${product.id}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-secondary shadow-soft">
          <img
            src={productImage(product)}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/30 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          {product.stockQuantity <= 0 && (
            <span className="absolute left-3 top-3 rounded-full bg-foreground/85 px-3 py-1 text-xs font-medium uppercase tracking-wider text-background">
              Épuisé
            </span>
          )}
          {categoryLabel && (
            <span className="absolute right-3 top-3 rounded-full bg-background/90 px-3 py-1 text-[10px] font-medium uppercase tracking-wider text-foreground/80">
              {categoryLabel}
            </span>
          )}
        </div>
      </Link>
      <div className="mt-4 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <Link to={`/product/${product.id}`}>
            <h3 className="font-display text-lg leading-snug truncate transition-colors hover:text-primary">
              {product.name}
            </h3>
          </Link>
          <p className="mt-1 text-base font-medium text-foreground/90">
            {Number(product.price).toFixed(2)} €
          </p>
        </div>
        <Button
          size="icon"
          variant="secondary"
          className="h-10 w-10 shrink-0 rounded-full"
          onClick={() => addToCart(product.id)}
          disabled={product.stockQuantity <= 0}
          aria-label="Ajouter au panier"
        >
          <ShoppingBag className="h-4 w-4" />
        </Button>
      </div>
    </article>
  );
};
