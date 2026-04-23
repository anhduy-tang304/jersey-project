import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CART_STORAGE_KEY = "ftbl_cart_v1";
const CartContext = createContext(null);

// Converts any product payload into a stable cart item shape.
// This adapter keeps cart writes consistent even if product objects vary by page.
function toCartItem(product) {
  return {
    productId: String(product._id || product.productId || ""),
    name: product.name || "Untitled Product",
    team: product.team || "",
    price: Number(product.price || 0),
    image: product.image || "",
    category: product.category || "classic",
    quantity: Number(product.quantity || 1),
  };
}

function readCartFromStorage() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map(toCartItem)
      .filter((item) => item.productId);
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(readCartFromStorage());
  }, []);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (product, qty = 1) => {
    const normalized = toCartItem({ ...product, quantity: qty });
    if (!normalized.productId) return;

    setItems((prev) => {
      const existing = prev.find((item) => item.productId === normalized.productId);
      if (existing) {
        return prev.map((item) =>
          item.productId === normalized.productId
            ? { ...item, quantity: item.quantity + normalized.quantity }
            : item
        );
      }
      return [...prev, normalized];
    });
  };

  const updateQuantity = (productId, quantity) => {
    const q = Number(quantity);
    if (q <= 0) {
      removeItem(productId);
      return;
    }
    setItems((prev) =>
      prev.map((item) =>
        item.productId === String(productId) ? { ...item, quantity: q } : item
      )
    );
  };

  const removeItem = (productId) => {
    setItems((prev) => prev.filter((item) => item.productId !== String(productId)));
  };

  const clearCart = () => setItems([]);

  const totals = useMemo(() => {
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = items.reduce((sum, item) => sum + item.quantity * item.price, 0);
    return { itemCount, subtotal };
  }, [items]);

  const value = {
    items,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    itemCount: totals.itemCount,
    subtotal: totals.subtotal,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return ctx;
}
