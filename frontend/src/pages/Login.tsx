import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const Login = () => {
  const { login } = useStore();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try { await login(email, password); navigate("/"); }
    catch (err) { toast.error((err as Error).message || "Identifiants invalides"); }
    finally { setLoading(false); }
  };

  return (
    <div className="container grid min-h-[80vh] items-center py-12 md:grid-cols-2 md:gap-16">
      <div className="hidden md:block">
        <p className="text-xs uppercase tracking-widest text-primary">Espace membre</p>
        <h1 className="mt-3 font-display text-5xl text-balance">Le luxe, à votre porte.</h1>
        <p className="mt-4 max-w-md text-muted-foreground">
          Accédez à votre panier, suivez vos commandes et découvrez nos collections en avant-première.
        </p>
      </div>
      <form onSubmit={submit} className="mx-auto w-full max-w-sm space-y-5 rounded-2xl bg-card p-8 shadow-soft">
        <h2 className="font-display text-2xl">Connexion</h2>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="password">Mot de passe</Label>
          <Input id="password" type="password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <Button type="submit" disabled={loading} className="w-full rounded-full shadow-warm" size="lg">
          {loading ? "Connexion…" : "Se connecter"}
        </Button>
        <p className="text-center text-sm text-muted-foreground">
          Pas de compte ? <Link to="/register" className="text-primary hover:underline">Créer un compte</Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
