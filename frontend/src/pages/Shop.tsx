import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { api, Category, Product } from "@/lib/api";
import { ProductCard } from "@/components/shop/ProductCard";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

const Shop = () => {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState<Product[] | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [query, setQuery] = useState(params.get("q") || "");
  const activeCat = params.get("category");

  useEffect(() => { api.categories().then(setCategories).catch(() => {}); }, []);

  useEffect(() => {
    setProducts(null);
    const filter: Parameters<typeof api.searchProducts>[0] = {};
    if (params.get("q")) filter.name = params.get("q")!;
    if (params.get("category")) filter.categoryId = Number(params.get("category"));
    const fetcher = Object.keys(filter).length ? api.searchProducts(filter) : api.products();
    fetcher.then(setProducts).catch(() => setProducts([]));
  }, [params]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const next = new URLSearchParams(params);
    if (query) next.set("q", query); else next.delete("q");
    setParams(next);
  };

  const setCat = (id?: number) => {
    const next = new URLSearchParams(params);
    if (id) next.set("category", String(id)); else next.delete("category");
    setParams(next);
  };

  const heading = useMemo(() => {
    if (activeCat) return categories.find((c) => c.id === Number(activeCat))?.name || "Boutique";
    return "Toute la boutique";
  }, [activeCat, categories]);

  return (
    <div className="container py-12">
      <header className="mb-10">
        <p className="text-xs uppercase tracking-widest text-primary">Boutique</p>
        <h1 className="mt-2 font-display text-5xl">{heading}</h1>
      </header>

      <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <form onSubmit={submit} className="relative w-full max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher une pièce…"
            className="h-12 rounded-full pl-11 pr-4"
          />
        </form>

        <div className="flex flex-wrap gap-2">
          <Button
            variant={!activeCat ? "default" : "secondary"}
            className="rounded-full"
            onClick={() => setCat(undefined)}
          >Tous</Button>
          {categories.map((c) => (
            <Button
              key={c.id}
              variant={activeCat === String(c.id) ? "default" : "secondary"}
              className="rounded-full"
              onClick={() => setCat(c.id)}
            >{c.name}</Button>
          ))}
        </div>
      </div>

      {!products ? (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i}>
              <Skeleton className="aspect-[4/5] w-full rounded-2xl" />
              <Skeleton className="mt-4 h-5 w-2/3" />
              <Skeleton className="mt-2 h-4 w-1/3" />
            </div>
          ))}
        </div>
      ) : products.length === 0 ? (
        <p className="py-20 text-center text-muted-foreground">Aucun produit trouvé.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      )}
    </div>
  );
};

export default Shop;
