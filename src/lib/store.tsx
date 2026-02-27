import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product } from "./products";

interface CartItem {
  product: Product;
  quantity: number;
  size: string;
  color: string;
}

interface StoreContextType {
  cart: CartItem[];
  wishlist: string[];
  recentlyViewed: string[];
  addToCart: (product: Product, size: string, color: string, qty?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  cartTotal: number;
  cartCount: number;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  addRecentlyViewed: (productId: string) => void;
  clearCart: () => void;
}

const StoreContext = createContext<StoreContextType | null>(null);

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem("sh-cart");
    return saved ? JSON.parse(saved) : [];
  });
  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem("sh-wish");
    return saved ? JSON.parse(saved) : [];
  });
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() => {
    const saved = localStorage.getItem("sh-recent");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => { localStorage.setItem("sh-cart", JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem("sh-wish", JSON.stringify(wishlist)); }, [wishlist]);
  useEffect(() => { localStorage.setItem("sh-recent", JSON.stringify(recentlyViewed)); }, [recentlyViewed]);

  const addToCart = (product: Product, size: string, color: string, qty = 1) => {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === product.id && i.size === size && i.color === color);
      if (existing) return prev.map(i => i === existing ? { ...i, quantity: i.quantity + qty } : i);
      return [...prev, { product, quantity: qty, size, color }];
    });
  };

  const removeFromCart = (productId: string) => setCart(prev => prev.filter(i => i.product.id !== productId));
  const updateQty = (productId: string, qty: number) => {
    if (qty <= 0) return removeFromCart(productId);
    setCart(prev => prev.map(i => i.product.id === productId ? { ...i, quantity: qty } : i));
  };
  const clearCart = () => setCart([]);

  const cartTotal = cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const cartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  const toggleWishlist = (id: string) => setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  const isInWishlist = (id: string) => wishlist.includes(id);

  const addRecentlyViewed = (id: string) => {
    setRecentlyViewed(prev => {
      const filtered = prev.filter(i => i !== id);
      return [id, ...filtered].slice(0, 10);
    });
  };

  return (
    <StoreContext.Provider value={{ cart, wishlist, recentlyViewed, addToCart, removeFromCart, updateQty, cartTotal, cartCount, toggleWishlist, isInWishlist, addRecentlyViewed, clearCart }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be inside StoreProvider");
  return ctx;
};
