import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api, ProductDetail, productImage } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useStore } from "@/context/StoreContext";
import { ChevronLeft, Minus, Plus, ShieldCheck, Truck } from "lucide-react";

const Product = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<ProductDetail | null>(null);
  const [qty, setQty] = useState(1);
  const { addToCart } = useStore();

  useEffect(() => {
    if (!id) return;
    setProduct(null);
    api.product(Number(id)).then(setProduct).catch(() => setProduct(null));
  }, [id]);

  if (!product) {
    return (
      <div className="container grid gap-10 py-12 md:grid-cols-2">
        <Skeleton className="aspect-[4/5] rounded-2xl" />
        <div className="space-y-4">
          <Skeleton className="h-8 w-2/3" /><Skeleton className="h-5 w-1/3" /><Skeleton className="h-32 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="container py-10 md:py-14">
      <Link to="/shop" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
        <ChevronLeft className="h-4 w-4" /> Retour à la boutique
      </Link>

      <div className="mt-6 grid gap-12 md:grid-cols-2">
        <div className="grid gap-3">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-secondary shadow-soft">
            <img src={productImage(product, 1000, 1250)} alt={product.name} className="h-full w-full object-cover" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="aspect-square overflow-hidden rounded-xl bg-secondary">
                <img src={productImage({ id: product.id + n * 13, name: product.name }, 400, 400)} alt="" className="h-full w-full object-cover opacity-90" />
              </div>
            ))}
          </div>
        </div>

        <div className="md:pt-2">
          {product.category?.name && (
            <p className="text-xs uppercase tracking-widest text-primary">{product.category.name}</p>
          )}
          <h1 className="mt-2 font-display text-4xl md:text-5xl text-balance">{product.name}</h1>
          <p className="mt-4 text-2xl font-medium">{Number(product.price).toFixed(2)} €</p>

          <p className="mt-6 max-w-prose text-muted-foreground">
            {product.description || "Une pièce unique, façonnée avec attention pour traverser le temps avec élégance."}
          </p>

          <div className="mt-8 flex items-center gap-3">
            <div className="flex items-center rounded-full border border-border">
              <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                <Minus className="h-4 w-4" />
              </Button>
              <span className="w-10 text-center font-medium">{qty}</span>
              <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setQty((q) => q + 1)}>
                <Plus className="h-4 w-4" />
              </Button>
            </div>
            <Button
              size="lg"
              className="h-12 flex-1 rounded-full shadow-warm"
              disabled={product.stockQuantity <= 0}
              onClick={() => addToCart(product.id, qty)}
            >
              {product.stockQuantity > 0 ? "Ajouter au panier" : "Épuisé"}
            </Button>
          </div>

          <p className="mt-3 text-xs text-muted-foreground">
            {product.stockQuantity > 0 ? `${product.stockQuantity} en stock` : "Bientôt de retour"}
          </p>

          <div className="mt-10 grid gap-4 border-t border-border pt-6 text-sm">
            <div className="flex items-center gap-3"><Truck className="h-4 w-4 text-primary" /> Livraison offerte dès 80€</div>
            <div className="flex items-center gap-3"><ShieldCheck className="h-4 w-4 text-primary" /> Retours gratuits sous 30 jours</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
