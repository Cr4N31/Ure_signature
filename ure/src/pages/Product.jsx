
import { Link, useParams } from 'react-router-dom';
import { useState } from 'react';
import { catalog } from '../data/catalog';
import { useCart } from '../shared/CartContext';
export default function Product() {
  const { id } = useParams();
  const { add } = useCart();
  const [added, setAdded] = useState(false);
  const p = catalog.find(p => p.id === id);
  if (!p) return <main className="page-shell">Product not found. <Link to="/shop">Shop all</Link></main>;
  return <main className="page-shell"><div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
    <img src={p.image} alt={p.name} fetchPriority="high" className="aspect-[4/5] w-full object-cover" />
    <div className="self-center"><p className="text-xs uppercase tracking-widest text-[#806338]">{p.collection}</p>
      <h1 className="my-5 font-['Cormorant_Garamond'] text-4xl">{p.name}</h1><p>{p.price}</p>
      <button className="mt-8 bg-[#0E0C0A] px-8 py-4 text-[#B08D57]" onClick={() => { add(id); setAdded(true); }}>Add to cart</button>
      {added && <p className="mt-4" role="status">Added to cart. <Link className="underline" to="/cart">View cart</Link></p>}
    </div></div></main>;
}
