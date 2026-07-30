import { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [carts, setCarts] = useState(() => {
    const saved = localStorage.getItem('carts');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('carts', JSON.stringify(carts));
  }, [carts]);

  const addToCart = (productId) => {
    setCarts((prev) => [...prev, String(productId)]);
  };

  const removeOneFromCart = (productId) => {
    setCarts((prev) => {
      const idx = prev.indexOf(String(productId));
      if (idx === -1) return prev;
      const copy = [...prev];
      copy.splice(idx, 1);
      return copy;
    });
  };

  const removeAllFromCart = (productId) => {
    setCarts((prev) => prev.filter((id) => id !== String(productId)));
  };

  const clearCart = () => setCarts([]);

  return (
    <CartContext.Provider
      value={{ carts, addToCart, removeOneFromCart, removeAllFromCart, clearCart }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
