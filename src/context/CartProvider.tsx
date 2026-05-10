import { useState } from "react";
import type { Product, CartItem } from "../types/cart";
import { CartContext } from "./CartContext";

export const CartProvider = ({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  const simulateApi = (ms = 500) => {
    setLoading(true);
    setTimeout(() => setLoading(false), ms);
  };

  const addToCart = (product: Product) => {
    // optimistic update — UI berubah dulu sebelum API selesai
    setItems((prev) => {
      const exists = prev.find((item) => item.product.id === product.id);
      if (exists) {
        // produk sudah ada → tambah quantity
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      // produk belum ada → tambah entri baru
      return [...prev, { product, quantity: 1 }];
    });
    simulateApi();
  };

  const updateQuantity = (productId: number, quantity: number) => {
    if (quantity < 1) return; // tidak boleh kurang dari 1
    // optimistic update
    setItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item,
      ),
    );
    simulateApi(400);
  };

  const removeItem = (productId: number) => {
    // optimistic update
    setItems((prev) => prev.filter((item) => item.product.id !== productId));
    simulateApi(300);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        updateQuantity,
        removeItem,
        loading,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
