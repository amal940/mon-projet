import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Truck, ShieldCheck } from "lucide-react";
import { api, Product, Category } from "@/lib/api";
import { ProductCard } from "@/components/shop/ProductCard";
import { Skeleton } from "@/components/ui/skeleton";
import hero from "@/assets/hero.jpg";

const Home = () => {
  const [products, setProducts] = useState<Product[] | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);

  useEffect(() => {
    api.products().then((p) => setProducts(p.slice(0, 8))).catch(() => setProducts([]));
    api.categories().then(setCategories).catch(() => {});
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-sunset">
        <div className="container grid items-center gap-12 py-20 md:grid-cols-2 md:py-28 lg:py-32">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/60 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-primary">
              <Sparkles className="h-3.5 w-3.5" /> Nouvelle collection
            </span>
            <h1 className="mt-6 font-display text-5xl font-semibold leading-[1.05] text-balance md:text-6xl lg:text-7xl">
              L'art de porter <span className="text-gradient-warm">la lumière</span>.
            </h1>
            <p className="mt-6 max-w-xl text-lg text-muted-foreground text-balance">
              Sacs, bijoux et accessoires confectionnés à la main. Des pièces intemporelles, pensées pour vivre longtemps à vos côtés.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Button asChild size="lg" className="h-12 rounded-full px-8 text-base shadow-warm">
                <Link to="/shop">Découvrir la collection <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="ghost" size="lg" className="h-12 rounded-full px-6 text-base">
                <Link to="/shop">Voir les nouveautés</Link>
              </Button>
            </div>
          </div>
          <div className="relative animate-scale-in">
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-warm opacity-20 blur-3xl" />
            <div className="relative overflow-hidden rounded-[2rem] shadow-warm">
              <img
                src={hero}
                alt="Modèle élégante portant un sac en cuir et des bijoux dorés au coucher du soleil"
                width={1600}
                height={1024}
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl bg-card/95 p-4 shadow-soft backdrop-blur md:block">
              <p className="font-display text-sm">★ 4.9 / 5</p>
              <p className="text-xs text-muted-foreground">2 400+ avis clients</p>
            </div>
          </div>
        </div>
      </section>

      {/* USP strip */}
      <section className="border-y border-border/60 bg-background">
        <div className="container grid gap-8 py-10 md:grid-cols-3">
          {[
            { icon: Truck, title: "Livraison offerte", desc: "Dès 80€ d'achat, en France." },
            { icon: ShieldCheck, title: "Paiement sécurisé", desc: "Jusqu'à 4× sans frais." },
            { icon: Sparkles, title: "Fait à la main", desc: "Ateliers artisans européens." },
          ].map((f) => (
            <div key={f.title} className="flex items-center gap-4">
              <div className="rounded-full bg-secondary p-3"><f.icon className="h-5 w-5 text-primary" /></div>
              <div>
                <p className="font-display text-base">{f.title}</p>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      {categories.length > 0 && (
        <section className="container py-20">
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-widest text-primary">Univers</p>
              <h2 className="mt-2 font-display text-4xl">Nos catégories</h2>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-4">
            {categories.slice(0, 4).map((c, i) => (
              <Link
                key={c.id}
                to={`/shop?category=${c.id}`}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl shadow-soft animate-fade-up"
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <img
                  src={`https://picsum.photos/seed/cat-${c.id}/600/800`}
                  alt={c.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-foreground/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <h3 className="font-display text-2xl text-background">{c.name}</h3>
                  <p className="mt-1 text-xs uppercase tracking-widest text-background/80">Découvrir →</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Featured products */}
      <section className="container py-10 md:py-20">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-primary">Sélection</p>
            <h2 className="mt-2 font-display text-4xl">Pièces favorites</h2>
          </div>
          <Button asChild variant="ghost" className="hidden md:inline-flex">
            <Link to="/shop">Tout voir <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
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
          <EmptyBackend />
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {products.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
          </div>
        )}
      </section>

      {/* Editorial */}
      <section className="bg-gradient-warm py-24 text-primary-foreground">
        <div className="container grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-widest opacity-80">Le journal</p>
            <h2 className="mt-3 font-display text-4xl md:text-5xl text-balance">
              Chaque pièce raconte une histoire.
            </h2>
          </div>
          <p className="text-lg opacity-90 text-balance">
            Inspirée des ateliers de Florence et des marchés de Marrakech, notre collection célèbre le geste lent, la matière noble et la beauté qui dure.
          </p>
        </div>
      </section>
    </>
  );
};

const EmptyBackend = () => (
  <div className="rounded-2xl border border-dashed border-border bg-card/50 p-10 text-center">
    <h3 className="font-display text-2xl">Connecte ton backend Spring Boot</h3>
    <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
      Lance l'API E-Store sur <code className="rounded bg-muted px-1.5 py-0.5 text-xs">http://localhost:8080</code> puis recharge la page.
      Le frontend appelle <code className="rounded bg-muted px-1.5 py-0.5 text-xs">/api/products</code>, <code className="rounded bg-muted px-1.5 py-0.5 text-xs">/api/categories</code>, <code className="rounded bg-muted px-1.5 py-0.5 text-xs">/api/auth</code>, <code className="rounded bg-muted px-1.5 py-0.5 text-xs">/api/cart</code> et <code className="rounded bg-muted px-1.5 py-0.5 text-xs">/api/orders</code>.
    </p>
    <p className="mt-3 text-xs text-muted-foreground">
      Pour pointer vers une autre URL, définis <code>VITE_API_BASE</code>.
    </p>
  </div>
);

export default Home;
