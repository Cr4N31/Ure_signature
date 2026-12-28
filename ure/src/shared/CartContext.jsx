
import { createContext, useContext, useEffect, useState } from 'react';
const CartContext = createContext(null);
export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('ure-cart') || '[]'); }
    catch { return []; }
  });
  useEffect(() => { try { localStorage.setItem('ure-cart', JSON.stringify(items)); } catch { /* storage unavailable */ } }, [items]);
  function add(id) {
    setItems(old => old.some(i => i.id === id)
      ? old.map(i => i.id === id ? { ...i, quantity: i.quantity + 1 } : i)
      : [...old, { id, quantity: 1 }]);
  }
  function quantity(id, count) {
    setItems(old => count <= 0 ? old.filter(i => i.id !== id)
      : old.map(i => i.id === id ? { ...i, quantity: count } : i));
  }
  function clear() { setItems([]); }
  return <CartContext.Provider value={{ items, add, quantity, clear }}>{children}</CartContext.Provider>;
}
// eslint-disable-next-line react-refresh/only-export-components
export const useCart = () => useContext(CartContext);
