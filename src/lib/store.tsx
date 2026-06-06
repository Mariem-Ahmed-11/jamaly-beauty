import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";

export type CartItem = { id: string; qty: number };

type Ctx = {
  cart: CartItem[];
  wishlist: string[];
  cartCount: number;
  addToCart: (id: string, qty?: number) => void;
  removeFromCart: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (id: string) => void;
  inWishlist: (id: string) => boolean;
  cartOpen: boolean;
  setCartOpen: (b: boolean) => void;
};

const StoreCtx = createContext<Ctx | null>(null);

function load<T>(k: string, fb: T): T {
  if (typeof window === "undefined") return fb;
  try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch { return fb; }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    setCart(load<CartItem[]>("jamaly.cart", []));
    setWishlist(load<string[]>("jamaly.wishlist", []));
    setHydrated(true);
  }, []);

  useEffect(() => { if (hydrated) try { localStorage.setItem("jamaly.cart", JSON.stringify(cart)); } catch {} }, [cart, hydrated]);
  useEffect(() => { if (hydrated) try { localStorage.setItem("jamaly.wishlist", JSON.stringify(wishlist)); } catch {} }, [wishlist, hydrated]);

  const addToCart = (id: string, qty = 1) => {
    setCart((c) => {
      const ex = c.find((i) => i.id === id);
      if (ex) return c.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i));
      return [...c, { id, qty }];
    });
    toast.success("Added to bag");
    setCartOpen(true);
  };
  const removeFromCart = (id: string) => setCart((c) => c.filter((i) => i.id !== id));
  const setQty = (id: string, qty: number) => setCart((c) => qty <= 0 ? c.filter((i) => i.id !== id) : c.map((i) => (i.id === id ? { ...i, qty } : i)));
  const clearCart = () => setCart([]);
  const toggleWishlist = (id: string) => {
    setWishlist((w) => {
      if (w.includes(id)) { toast("Removed from wishlist"); return w.filter((x) => x !== id); }
      toast.success("Added to wishlist");
      return [...w, id];
    });
  };
  const inWishlist = (id: string) => wishlist.includes(id);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <StoreCtx.Provider value={{ cart, wishlist, cartCount, addToCart, removeFromCart, setQty, clearCart, toggleWishlist, inWishlist, cartOpen, setCartOpen }}>
      {children}
    </StoreCtx.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreCtx);
  if (!ctx) throw new Error("useStore must be inside StoreProvider");
  return ctx;
}
