import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { api, Order } from "@/lib/api";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Package } from "lucide-react";

const Orders = () => {
  const { user } = useStore();
  const [orders, setOrders] = useState<Order[] | null>(null);

  useEffect(() => {
    if (!user) return;
    api.myOrders(user.id).then(setOrders).catch(() => setOrders([]));
  }, [user]);

  if (!user) {
    return (
      <div className="container py-24 text-center">
        <Package className="mx-auto h-10 w-10 text-muted-foreground" />
        <h1 className="mt-4 font-display text-3xl">Connecte-toi pour voir tes commandes</h1>
        <Button asChild className="mt-6 rounded-full"><Link to="/login">Se connecter</Link></Button>
      </div>
    );
  }

  return (
    <div className="container py-12">
      <h1 className="font-display text-5xl">Mes commandes</h1>

      <div className="mt-10 space-y-3">
        {!orders ? (
          Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-2xl" />)
        ) : orders.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border bg-card/40 p-10 text-center text-muted-foreground">
            Aucune commande pour le moment.
          </p>
        ) : (
          orders.map((o) => (
            <article key={o.id} className="flex items-center justify-between rounded-2xl border border-border/60 bg-card p-5 shadow-soft">
              <div>
                <p className="font-display text-lg">Commande #{o.id}</p>
                <p className="text-sm text-muted-foreground">{new Date(o.orderDate).toLocaleString("fr-FR")}</p>
              </div>
              <div className="text-right">
                <p className="font-medium">{Number(o.totalAmount).toFixed(2)} €</p>
                <span className="inline-block rounded-full bg-secondary px-3 py-1 text-xs uppercase tracking-wider">{o.status}</span>
              </div>
            </article>
          ))
        )}
      </div>
    </div>
  );
};

export default Orders;
