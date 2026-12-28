import { Link, useNavigate } from "react-router-dom";
import { useCartLines } from "../shared/useCartLines";
import { useCart } from "../shared/CartContext";
import { formatPrice } from "../data/products";

const fields = [
  ["name", "Full name", "name"], ["email", "Email address", "email"],
  ["address", "Street address", "street-address"], ["city", "City", "address-level2"],
  ["region", "State / region", "address-level1"],
];

export default function Checkout() {
  const lines = useCartLines();
  const { clear } = useCart();
  const navigate = useNavigate();
  const subtotal = lines.reduce((sum, p) => sum + p.amount * p.quantity, 0);
  function submit(event) {
    event.preventDefault();
    if (!lines.length) return;
    const reference = "URE-" + crypto.randomUUID().slice(0, 8).toUpperCase();
    navigate("/order-confirmation", { replace: true, state: { reference, subtotal } });
    clear();
  }
  return <main className="min-h-[75vh] bg-[#f9f9f9] px-6 pb-20 pt-28 text-[#0E0C0A]">
    <div className="mx-auto max-w-5xl">
      <Link to="/cart" className="text-sm underline">← Back to cart</Link>
      <h1 className="my-8 font-['Cormorant_Garamond'] text-5xl">Checkout</h1>
      {!lines.length ? <p>Your cart is empty. <Link className="underline" to="/shop">Explore the shop</Link></p> :
        <div className="grid gap-10 md:grid-cols-[1fr_340px]">
          <form onSubmit={submit}>
            <h2 className="mb-5 font-['Cormorant_Garamond'] text-2xl">Delivery details</h2>
            <div className="grid gap-4">
              {fields.map(([name, label, autocomplete]) => <label key={name} className="grid gap-1 text-sm">
                {label}
                <input required name={name} type={name === "email" ? "email" : "text"} autoComplete={autocomplete}
                  className="min-h-12 border border-black/35 bg-transparent px-3 focus:outline-2 focus:outline-offset-2" />
              </label>)}
            </div>
            <p className="mt-6 text-sm text-black/70">This is a local checkout preview. No payment is collected and no order is sent.</p>
            <button type="submit" className="mt-5 min-h-12 w-full bg-[#0E0C0A] px-6 text-xs uppercase tracking-widest text-white">Place demo order</button>
          </form>
          <aside className="self-start border-t border-black/30 pt-5">
            <h2 className="mb-5 font-['Cormorant_Garamond'] text-2xl">Order summary</h2>
            <ul className="divide-y divide-black/20">
              {lines.map(p => <li key={p.id} className="flex gap-3 py-3">
                <img src={p.image} alt="" className="h-20 w-16 object-cover" />
                <div className="flex-1 text-sm"><p>{p.name}</p><p className="mt-1">Qty {p.quantity}</p></div>
                <span className="text-sm">{formatPrice(p.amount * p.quantity)}</span>
              </li>)}
            </ul>
            <div className="mt-4 flex justify-between border-t border-black/30 pt-4"><span>Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <p className="mt-2 text-sm text-black/65">Shipping and payment are unavailable in this preview.</p>
          </aside>
        </div>}
    </div>
  </main>;
}
