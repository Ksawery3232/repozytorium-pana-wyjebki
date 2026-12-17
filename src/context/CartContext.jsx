import { createContext, useContext, useEffect, useMemo, useState } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('krok-cart') || '[]'); }
    catch { return []; }
  });

  useEffect(() => {
  localStorage.setItem('krok-cart', JSON.stringify(items));
}, [items]);
  

  const addItem = (product, size, quantity = 1) => {
    setItems((current) => {
      const existing = current.find((item) => item.id === product.id && item.size === size);
      if (existing) return current.map((item) => item.id === product.id && item.size === size ? { ...item, quantity: item.quantity + quantity } : item);
      return [...current, { id: product.id, size, quantity, name: product.name, price: product.price, image: product.image, slug: product.slug }];
    });
  };
  
  const removeItem = (id, size) => setItems((current) => current.filter((item) => !(item.id === id && item.size === size)));
  
  const updateQuantity = (id, size, quantity) => setItems((current) => current.map((item) => item.id === id && item.size === size ? { ...item, quantity: Math.max(1, Math.min(10, quantity)) } : item));
  
  const clearCart = () => setItems([]);
  
  const value = useMemo(() => ({
    items, addItem, removeItem, updateQuantity, clearCart,
    count: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotal: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  }), [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart musi być użyty wewnątrz CartProvider');
  return context;
}
