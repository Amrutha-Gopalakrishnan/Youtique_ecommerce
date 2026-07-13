import { createContext, useContext, useState, useMemo, useCallback, type ReactNode } from "react";
import { products, type Product } from "./products";

export type CartItem = {
  productId: string;
  qty: number;
  color?: string;
  size?: string;
};

type ShopState = {
  cart: CartItem[];
  wishlist: string[];
  addToCart: (productId: string, opts?: { qty?: number; color?: string; size?: string }) => void;
  removeFromCart: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isWished: (productId: string) => boolean;
  cartCount: number;
  cartItemsDetailed: Array<CartItem & { product: Product }>;
  subtotal: number;
  shipping: number;
  discount: number;
  total: number;
};

const ShopCtx = createContext<ShopState | null>(null);

export function ShopProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);

  const addToCart: ShopState["addToCart"] = useCallback((productId, opts) => {
    setCart((prev) => {
      const existing = prev.find((c) => c.productId === productId);
      if (existing) {
        return prev.map((c) =>
          c.productId === productId ? { ...c, qty: c.qty + (opts?.qty ?? 1) } : c,
        );
      }
      return [...prev, { productId, qty: opts?.qty ?? 1, color: opts?.color, size: opts?.size }];
    });
  }, []);

  const removeFromCart = useCallback(
    (productId: string) => setCart((prev) => prev.filter((c) => c.productId !== productId)),
    [],
  );

  const updateQty = useCallback((productId: string, qty: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.productId === productId ? { ...c, qty: Math.max(1, qty) } : c))
        .filter((c) => c.qty > 0),
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback(
    (productId: string) =>
      setWishlist((prev) =>
        prev.includes(productId) ? prev.filter((x) => x !== productId) : [...prev, productId],
      ),
    [],
  );

  const isWished = useCallback((id: string) => wishlist.includes(id), [wishlist]);

  const value = useMemo<ShopState>(() => {
    const detailed = cart
      .map((c) => {
        const product = products.find((p) => p.id === c.productId);
        return product ? { ...c, product } : null;
      })
      .filter((x): x is CartItem & { product: Product } => !!x);

    const subtotal = detailed.reduce((s, x) => s + x.product.price * x.qty, 0);
    const shipping = subtotal > 0 && subtotal < 1999 ? 99 : 0;
    const discount = subtotal > 4999 ? Math.round(subtotal * 0.05) : 0;
    const total = subtotal + shipping - discount;

    return {
      cart,
      wishlist,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      toggleWishlist,
      isWished,
      cartCount: cart.reduce((s, c) => s + c.qty, 0),
      cartItemsDetailed: detailed,
      subtotal,
      shipping,
      discount,
      total,
    };
  }, [cart, wishlist, addToCart, removeFromCart, updateQty, clearCart, toggleWishlist, isWished]);

  return <ShopCtx.Provider value={value}>{children}</ShopCtx.Provider>;
}

export function useShop() {
  const ctx = useContext(ShopCtx);
  if (!ctx) throw new Error("useShop must be used within ShopProvider");
  return ctx;
}

export const formatINR = (n: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(n);
