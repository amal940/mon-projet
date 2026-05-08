// Maison Lumière — Spring Boot API client
// Set VITE_API_BASE in your .env to override
export const API_BASE = (import.meta.env.VITE_API_BASE as string) || "http://localhost:8080";

const TOKEN_KEY = "ml_token";
const USER_KEY  = "ml_user";

// ===== Auth helpers =====
export const auth = {
  getToken: (): string | null => localStorage.getItem(TOKEN_KEY),
  setToken: (t: string) => localStorage.setItem(TOKEN_KEY, t),
  getUser: (): UserResponse | null => {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? (JSON.parse(raw) as UserResponse) : null;
  },
  setUser: (u: UserResponse) => localStorage.setItem(USER_KEY, JSON.stringify(u)),
  clear: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },
};

// ===== Base fetch wrapper =====
async function request<T>(path: string, opts: RequestInit = {}): Promise<T> {
  const token = auth.getToken();
  const res = await fetch(`${API_BASE}${path}`, {
    ...opts,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(opts.headers ?? {}),
    },
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(text || `${res.status} ${res.statusText}`);
  }
  if (res.status === 204) return undefined as T;
  const ct = res.headers.get("content-type") ?? "";
  return ct.includes("application/json")
    ? (res.json() as Promise<T>)
    : (res.text() as unknown as Promise<T>);
}

// ===== Types matching backend DTOs =====
export interface UserResponse {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  token?: string;
}

export interface Category {
  id: number;
  name: string;
  description?: string;
}

export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  imageUrl?: string;
  stockQuantity: number;
  category?: Category;
  // Convenience aliases used by ProductCard
  categoryId?: number;
  categoryName?: string;
}

// ProductDetail = same shape (backend returns same DTO for list and single)
export type ProductDetail = Product;

export interface CartItemDTO {
  id: number;
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
}

export interface CartDTO {
  id: number;
  userId: number;
  items: CartItemDTO[];
  total: number;
}

export interface Order {
  id: number;
  orderDate: string;
  totalAmount: number;
  status: string;
  items?: OrderItem[];
}

export interface OrderItem {
  productId: number;
  productName: string;
  quantity: number;
  unitPrice: number;
  subTotal: number;
}

// ===== API surface =====
export const api = {
  // Auth — returns full UserResponse including token
  register: (dto: { email: string; password: string; firstName: string; lastName: string }) =>
    request<UserResponse>("/api/auth/register", { method: "POST", body: JSON.stringify(dto) }),

  login: (dto: { email: string; password: string }) =>
    request<UserResponse>("/api/auth/login", { method: "POST", body: JSON.stringify(dto) }),

  me: () => request<UserResponse>("/api/users/me"),

  // Catalog
  products: () => request<Product[]>("/api/products"),

  product: (id: number) => request<ProductDetail>(`/api/products/${id}`),

  searchProducts: (q: { name?: string; categoryId?: number }) => {
    const p = new URLSearchParams();
    if (q.name) p.append("name", q.name);
    if (q.categoryId) p.append("categoryId", String(q.categoryId));
    return request<Product[]>(`/api/products?${p}`);
  },

  categories: () => request<Category[]>("/api/categories"),

  // Cart — all cart operations are userId-based
  getCart: (userId: number) => request<CartDTO>(`/api/cart/${userId}`),

  addToCart: (userId: number, productId: number, quantity: number) =>
    request<CartDTO>(`/api/cart/${userId}/add`, {
      method: "POST",
      body: JSON.stringify({ productId, quantity }),
    }),

  removeCartItem: (cartItemId: number) =>
    request<void>(`/api/cart/item/${cartItemId}`, { method: "DELETE" }),

  clearCart: (userId: number) =>
    request<void>(`/api/cart/${userId}/clear`, { method: "DELETE" }),

  // Orders
  checkout: (userId: number) =>
    request<Order>(`/api/orders/checkout/${userId}`, { method: "POST" }),

  myOrders: (userId: number) => request<Order[]>(`/api/orders/user/${userId}`),

  order: (orderId: number) => request<Order>(`/api/orders/${orderId}`),
};

// Curated Unsplash images per product id — sacs, bijoux, accessoires
const PRODUCT_IMAGES: Record<number, string> = {
  16: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&h=1000&fit=crop", // sac cabas
  17: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&h=1000&fit=crop", // pochette
  18: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=800&h=1000&fit=crop", // bandoulière
  19: "https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=800&h=1000&fit=crop", // tote bag
  20: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&h=1000&fit=crop", // collier
  21: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=800&h=1000&fit=crop", // bracelet
  22: "https://images.unsplash.com/photo-1630019852942-f89202989a59?w=800&h=1000&fit=crop", // boucles perles
  23: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=800&h=1000&fit=crop", // parure
  24: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=800&h=1000&fit=crop", // foulard
  25: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&h=1000&fit=crop", // jean
  26: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&h=1000&fit=crop", // porte-monnaie
  27: "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=800&h=1000&fit=crop", // écharpe
  28: "https://images.unsplash.com/photo-1575032617751-6ddec2089882?w=800&h=1000&fit=crop", // sac nuage
  29: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=800&h=1000&fit=crop", // collier multi
  30: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=1000&fit=crop", // maroquinerie
};

// Fallback pool for products without a curated image
const FALLBACK_IMAGES = [
  "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&h=1000&fit=crop",
  "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&h=1000&fit=crop",
  "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?w=800&h=1000&fit=crop",
  "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=1000&fit=crop",
];

export function productImage(
  p: { id: number; imageUrl?: string; name?: string },
): string {
  if (p.imageUrl) return p.imageUrl;
  return PRODUCT_IMAGES[p.id] ?? FALLBACK_IMAGES[p.id % FALLBACK_IMAGES.length];
}
