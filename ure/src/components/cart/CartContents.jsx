
import { Link } from 'react-router-dom';
import { useCart } from '../../shared/CartContext';
import { catalog } from '../../data/catalog';
export default function CartContents() {
  const { items, quantity } = useCart();
  if (!items.length) return <div className="py-12 text-center"><p>Your cart is empty.</p><Link className="mt-6 inline-block border-b" to="/shop">Explore the shop</Link></div>;
  return <ul className="mx-auto max-w-3xl divide-y divide-[#B08D57]">
    {items.map(i => { const p = catalog.find(p => p.id === i.id); if (!p) return null;
      return <li key={i.id} className="flex gap-5 py-5">
        <img src={p.image} alt="" className="h-28 w-24 object-cover" />
        <div><Link to={'/products/' + p.id} className="underline">{p.name}</Link><p>{p.price}</p>
          <div className="mt-3 flex items-center gap-3"><button aria-label="Decrease quantity" onClick={() => quantity(i.id, i.quantity - 1)}>−</button><span>{i.quantity}</span><button aria-label="Increase quantity" onClick={() => quantity(i.id, i.quantity + 1)}>+</button>
          <button className="ml-3 text-sm underline" onClick={() => quantity(i.id, 0)}>Remove</button></div>
        </div>
      </li>;
    })}
  </ul>;
}
