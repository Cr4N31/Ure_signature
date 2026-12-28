import { Link, useLocation } from "react-router-dom";
import { formatPrice } from "../data/products";
export default function OrderConfirmation() {
  const { state } = useLocation();
  return <main className="min-h-[75vh] bg-[#f9f9f9] px-6 pb-20 pt-28 text-center">
    <h1 className="font-['Cormorant_Garamond'] text-5xl">{state?.reference ? "Demo order confirmed" : "Order confirmation"}</h1>
    {state?.reference && <>
      <p className="mt-5">Reference {state.reference}</p>
      <p className="mt-2">Subtotal {formatPrice(state.subtotal)}</p>
      <p className="mt-4 text-sm">This preview did not process a payment or send an order.</p>
    </>}
    <Link to="/shop" className="mt-8 inline-block border-b pb-1">Continue shopping</Link>
  </main>;
}
