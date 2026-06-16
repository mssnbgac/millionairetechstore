import { useState, useCallback } from "react";
import { Product } from "../components/ProductCard";

export interface CartItem extends Product {
  quantity: number;
}

export interface User {
  name: string;
  email: string;
}

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveToStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

// ---------------------------------------------------------------------------
// Cart
// ---------------------------------------------------------------------------
export function useCart() {
  const [cartItems, setCartItemsState] = useState<CartItem[]>(() =>
    loadFromStorage<CartItem[]>("mts_cart", [])
  );

  const setCartItems = useCallback(
    (items: CartItem[] | ((prev: CartItem[]) => CartItem[])) => {
      setCartItemsState((prev) => {
        const next = typeof items === "function" ? items(prev) : items;
        saveToStorage("mts_cart", next);
        return next;
      });
    },
    []
  );

  const addToCart = useCallback(
    (product: Product) => {
      setCartItems((prev) => {
        const existing = prev.find((item) => item.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          );
        }
        return [...prev, { ...product, quantity: 1 }];
      });
    },
    [setCartItems]
  );

  const removeFromCart = useCallback(
    (productId: string) => {
      setCartItems((prev) => prev.filter((item) => item.id !== productId));
    },
    [setCartItems]
  );

  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (quantity === 0) {
        removeFromCart(productId);
        return;
      }
      setCartItems((prev) =>
        prev.map((item) => (item.id === productId ? { ...item, quantity } : item))
      );
    },
    [setCartItems, removeFromCart]
  );

  const clearCart = useCallback(() => setCartItems([]), [setCartItems]);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return { cartItems, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice };
}

// ---------------------------------------------------------------------------
// Wishlist
// ---------------------------------------------------------------------------
export function useWishlist() {
  const [wishlist, setWishlistState] = useState<string[]>(() =>
    loadFromStorage<string[]>("mts_wishlist", [])
  );

  const setWishlist = useCallback(
    (items: string[] | ((prev: string[]) => string[])) => {
      setWishlistState((prev) => {
        const next = typeof items === "function" ? items(prev) : items;
        saveToStorage("mts_wishlist", next);
        return next;
      });
    },
    []
  );

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) =>
        prev.includes(productId)
          ? prev.filter((id) => id !== productId)
          : [...prev, productId]
      );
    },
    [setWishlist]
  );

  const isWishlisted = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist]
  );

  return { wishlist, toggleWishlist, isWishlisted };
}

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------
export function useAuth() {
  const [user, setUserState] = useState<User | null>(() =>
    loadFromStorage<User | null>("mts_user", null)
  );

  const signIn = useCallback((userData: User) => {
    setUserState(userData);
    saveToStorage("mts_user", userData);
  }, []);

  const signOut = useCallback(() => {
    setUserState(null);
    localStorage.removeItem("mts_user");
  }, []);

  return { user, signIn, signOut, isAuthenticated: !!user };
}
