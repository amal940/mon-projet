import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useStore } from "@/context/StoreContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const Register = () => {
  const { register } = useStore();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "", password: "", firstName: "", lastName: "",
  });
  const [loading, setLoading] = useState(false);
  const upd = (k: keyof typeof form) =>
    (e: React.ChangeEvent<HTMLInputElement>) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName) {
      toast.error("Le prénom et le nom sont obligatoires");
      return;
    }
    setLoading(true);
    try {
      await register(form);
      navigate("/");
    } catch (err) {
      toast.error((err as Error).message || "Inscription impossible");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-16">
      <div className="mx-auto max-w-lg rounded-2xl bg-card p-8 shadow-soft">
        <p className="text-xs uppercase tracking-widest text-primary">Créer un compte</p>
        <h1 className="mt-2 font-display text-3xl">Rejoignez la maison</h1>

        <form onSubmit={submit} className="mt-6 grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="firstName">Prénom *</Label>
            <Input id="firstName" required value={form.firstName} onChange={upd("firstName")} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="lastName">Nom *</Label>
            <Input id="lastName" required value={form.lastName} onChange={upd("lastName")} />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="email">Email *</Label>
            <Input id="email" type="email" required value={form.email} onChange={upd("email")} />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <Label htmlFor="password">Mot de passe *</Label>
            <Input id="password" type="password" required minLength={6} value={form.password} onChange={upd("password")} />
            <p className="text-xs text-muted-foreground">Au moins 6 caractères</p>
          </div>
          <Button type="submit" disabled={loading} size="lg" className="rounded-full shadow-warm sm:col-span-2">
            {loading ? "Création…" : "Créer mon compte"}
          </Button>
        </form>
        <p className="mt-4 text-center text-sm text-muted-foreground">
          Déjà inscrit ?{" "}
          <Link to="/login" className="text-primary hover:underline">Connectez-vous</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
