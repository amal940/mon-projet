import { Link, useNavigate } from "react-router-dom";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { Trash2, ShoppingBag } from "lucide-react";
import { productImage, api } from "@/lib/api";
import { toast } from "sonner";
import { useState } from "react";

const Cart = () => {
  const { user, cart, removeFromCart, refreshCart } = useStore();
  const navigate = useNavigate();
  const [checking, setChecking] = useState(false);

  if (!user) {
    return (
      <div className="container py-24 text-center">
        <ShoppingBag className="mx-auto h-10 w-10 text-muted-foreground" />
        <h1 className="mt-4 font-display text-3xl">Connecte-toi pour voir ton panier</h1>
        <Button asChild className="mt-6 rounded-full">
          <Link to="/login">Se connecter</Link>
        </Button>
      </div>
    );
  }

  const items = cart?.items ?? [];
  const total = cart?.total ?? items.reduce((s, i) => s + i.quantity * i.unitPrice, 0);

  const checkout = async () => {
    try {
      setChecking(true);
      await api.checkout(user.id);
      await refreshCart();
      toast.success("Commande confirmée !");
      navigate("/orders");
    } catch (e) {
      toast.error((e as Error).message || "Échec de la commande");
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="container py-12">
      <h1 className="font-display text-5xl">Votre panier</h1>

      {items.length === 0 ? (
        <div className="mt-16 rounded-2xl border border-dashed border-border bg-card/40 p-12 text-center">
          <p className="text-muted-foreground">Votre panier est vide.</p>
          <Button asChild className="mt-6 rounded-full">
            <Link to="/shop">Découvrir la collection</Link>
          </Button>
        </div>
      ) : (
        <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_360px]">
          <ul className="space-y-4">
            {items.map((item) => (
              <li key={item.id} className="flex gap-4 rounded-2xl border border-border/60 bg-card p-4 shadow-soft">
                <Link
                  to={`/product/${item.productId}`}
                  className="h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-secondary"
                >
                  <img
                    src={productImage({ id: item.productId, name: item.productName }, 300, 360)}
                    alt={item.productName}
                    className="h-full w-full object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <Link to={`/product/${item.productId}`} className="font-display text-lg hover:text-primary">
                      {item.productName}
                    </Link>
                    <p className="text-sm text-muted-foreground">Quantité : {item.quantity}</p>
                  </div>
                  <p className="font-medium">{(item.quantity * item.unitPrice).toFixed(2)} €</p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => removeFromCart(item.id)}
                  aria-label="Retirer"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </li>
            ))}
          </ul>

          <aside className="h-fit rounded-2xl bg-gradient-card p-6 shadow-soft">
            <h2 className="font-display text-2xl">Récapitulatif</h2>
            <dl className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between">
                <dt>Sous-total</dt>
                <dd>{total.toFixed(2)} €</dd>
              </div>
              <div className="flex justify-between">
                <dt>Livraison</dt>
                <dd>{total >= 80 ? "Offerte" : "9.90 €"}</dd>
              </div>
            </dl>
            <div className="mt-4 flex justify-between border-t border-border pt-4 text-lg font-medium">
              <span>Total</span>
              <span>{(total + (total >= 80 ? 0 : 9.9)).toFixed(2)} €</span>
            </div>
            <Button onClick={checkout} disabled={checking} size="lg" className="mt-6 w-full rounded-full shadow-warm">
              {checking ? "Validation…" : "Passer la commande"}
            </Button>
          </aside>
        </div>
      )}
    </div>
  );
};

export default Cart;
