import { Link, useNavigate, useParams } from "react-router-dom";
import { useState } from "react";
import { catalog } from "../data/catalog";
import { useCart } from "../shared/CartContext";
import BestSellers from "../components/home/BestSellers";
import ProductGallery from "../components/product/ProductGallery";

function ProductPanel({ product }) {
  const { add } = useCart();
  const navigate = useNavigate();
  const [added, setAdded] = useState(false);
  const canGoBack = (window.history.state?.idx ?? 0) > 0;
  return (
    <div className="order-2 self-start px-6 py-10 md:order-none md:sticky md:top-24 md:px-10 md:py-8 lg:px-16">
      <div className="mx-auto max-w-md">
        {canGoBack && <button type="button" onClick={() => navigate(-1)}
          className="mb-8 hidden items-center gap-2 text-xs uppercase tracking-wider hover:underline md:inline-flex">
          <span aria-hidden="true">←</span> Back
        </button>}
        <h1 className="font-['Cormorant_Garamond'] text-4xl leading-tight">{product.name}</h1>
        <p className="mt-2 font-['Cormorant_Garamond'] text-xl">{product.price}</p>
        <p className="mt-6 text-sm leading-relaxed">{product.description}</p>
        <button type="button" onClick={() => { add(product.id); setAdded(true); }}
          className="mt-8 min-h-12 w-full border border-[#0E0C0A] px-6 text-xs uppercase tracking-widest transition-colors hover:bg-[#0E0C0A] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4">
          Add to cart
        </button>
        {added && <p role="status" className="mt-3 text-sm">Added to cart. <Link to="/cart" className="underline">View cart</Link></p>}
        <div className="mt-8 divide-y divide-black/20 border-y border-black/20">
          {[["Details", product.description], ["Shipping", "Shipping options will be confirmed when the store is ready to accept orders."], ["Return policy", "Contact the store for return information before ordering."]].map(([title, text]) =>
            <details key={title} className="py-3 text-sm">
              <summary className="cursor-pointer text-xs uppercase tracking-wider">{title}</summary>
              <p className="pt-3 leading-relaxed">{text}</p>
            </details>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Product() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = catalog.find(p => p.id === id);
  if (!product) return <main className="page-shell">Product not found. <Link className="underline" to="/shop">Shop all</Link></main>;
  const related = catalog.filter(p => p.id !== id).slice(0, 4);
  return (
    <main className="bg-[#f9f9f9] pt-[72px] text-[#0E0C0A]">
      {(window.history.state?.idx ?? 0) > 0 && <button type="button" onClick={() => navigate(-1)}
        className="px-6 py-3 text-xs uppercase tracking-wider md:hidden">← Back</button>}
      <div className="grid items-start md:grid-cols-[minmax(0,45%)_minmax(0,1fr)]">
        <ProductGallery product={product} />
        <ProductPanel key={product.id} product={product} />
      </div>
      {related.length > 0 && <BestSellers title="You may also like" products={related} />}
    </main>
  );
}
