import { useCart } from "./CartContext";
import { catalog } from "../data/catalog";

export function useCartLines() {
  const { items } = useCart();
  return items.flatMap(item => {
    const product = catalog.find(p => p.id === item.id);
    return product && item.quantity > 0 ? [{ ...product, quantity: item.quantity }] : [];
  });
}

