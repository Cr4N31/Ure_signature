import { Link } from "react-router-dom";
import { useCart } from "../../shared/CartContext";
import { useCartLines } from "../../shared/useCartLines";
import { formatPrice } from "../../data/products";

export default function CartContents() {
  const lines = useCartLines();
  const { quantity } = useCart();
  if (!lines.length) return <div className="py-12 text-center">
    <p>Your cart is empty.</p><Link className="mt-6 inline-block border-b" to="/shop">Explore the shop</Link>
  </div>;
  const subtotal = lines.reduce((sum, line) => sum + line.amount * line.quantity, 0);
  return <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1fr_300px]">
    <ul className="divide-y divide-black/20 border-y border-black/20">
      {lines.map(p => <li key={p.id} className="flex gap-5 py-5">
        <Link to={"/products/" + p.id} className="shrink-0">
          <img src={p.image} alt={p.name} loading="lazy" className="aspect-[4/5] w-24 object-cover sm:w-32" />
        </Link>
        <div className="flex flex-1 flex-col items-start">
          <Link to={"/products/" + p.id} className="font-['Cormorant_Garamond'] text-2xl">{p.name}</Link>
          <p className="mt-1">{p.price}</p>
          <div className="mt-4 flex items-center border border-black/30">
            <button type="button" aria-label={"Decrease quantity of " + p.name} className="h-9 w-9" onClick={() => quantity(p.id, p.quantity - 1)}>−</button>
            <span className="min-w-6 text-center text-sm">{p.quantity}</span>
            <button type="button" aria-label={"Increase quantity of " + p.name} className="h-9 w-9" onClick={() => quantity(p.id, p.quantity + 1)}>+</button>
          </div>
          <button type="button" className="mt-3 text-xs underline" onClick={() => quantity(p.id, 0)}>Remove</button>
        </div>
        <p className="text-sm">{formatPrice(p.amount * p.quantity)}</p>
      </li>)}
    </ul>
    <aside className="self-start border-t border-black/30 pt-5">
      <div className="flex justify-between"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
      <p className="mt-3 text-sm text-black/65">Shipping will be confirmed before payment.</p>
      <Link to="/checkout" className="mt-6 flex min-h-12 items-center justify-center bg-[#0E0C0A] px-5 text-xs uppercase tracking-widest text-white">Proceed to checkout</Link>
      <Link to="/shop" className="mt-4 block text-center text-sm underline">Continue shopping</Link>
    </aside>
  </div>;
}
