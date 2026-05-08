import {
  createContext, useCallback, useContext, useEffect,
  useMemo, useState, ReactNode,
} from "react";
import { api, auth, UserResponse, CartDTO } from "@/lib/api";
import { toast } from "sonner";

interface StoreCtx {
  user: UserResponse | null;
  cart: CartDTO | null;
  cartCount: number;
  login: (email: string, password: string) => Promise<void>;
  register: (data: {
    email: string; password: string;
    firstName: string; lastName: string;
  }) => Promise<void>;
  logout: () => void;
  addToCart: (productId: number, quantity?: number) => Promise<void>;
  removeFromCart: (cartItemId: number) => Promise<void>;
  refreshCart: () => Promise<void>;
  clearCart: () => Promise<void>;
}

const Ctx = createContext<StoreCtx | null>(null);

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserResponse | null>(auth.getUser());
  const [cart, setCart] = useState<CartDTO | null>(null);

  const refreshCart = useCallback(async () => {
    if (!user) { setCart(null); return; }
    try {
      const c = await api.getCart(user.id);
      setCart(c);
    } catch {
      setCart({ id: 0, userId: user.id, items: [], total: 0 });
    }
  }, [user]);

  useEffect(() => { refreshCart(); }, [refreshCart]);

  const login = async (email: string, password: string) => {
    const resp = await api.login({ email, password });
    // Backend returns UserResponse with token field
    if (resp.token) auth.setToken(resp.token);
    auth.setUser(resp);
    setUser(resp);
    toast.success("Bienvenue !");
  };

  const register = async (data: Parameters<StoreCtx["register"]>[0]) => {
    const resp = await api.register(data);
    if (resp.token) auth.setToken(resp.token);
    auth.setUser(resp);
    setUser(resp);
    toast.success("Compte créé avec succès !");
  };

  const logout = () => {
    auth.clear();
    setUser(null);
    setCart(null);
    toast.message("À bientôt !");
  };

  const addToCart = async (productId: number, quantity = 1) => {
    if (!user) {
      toast.error("Connecte-toi pour ajouter au panier");
      return;
    }
    const c = await api.addToCart(user.id, productId, quantity);
    setCart(c);
    toast.success("Ajouté au panier !");
  };

  const removeFromCart = async (cartItemId: number) => {
    await api.removeCartItem(cartItemId);
    await refreshCart();
  };

  const clearCart = async () => {
    if (!user) return;
    await api.clearCart(user.id);
    await refreshCart();
  };

  const value = useMemo<StoreCtx>(
    () => ({
      user, cart,
      cartCount: cart?.items.reduce((s, i) => s + i.quantity, 0) ?? 0,
      login, register, logout, addToCart, removeFromCart, refreshCart, clearCart,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [user, cart, refreshCart],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useStore = () => {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStore must be inside StoreProvider");
  return v;
};
