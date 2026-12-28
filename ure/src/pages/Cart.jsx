import CartContents from "../components/cart/CartContents";
export default function Cart() {
  return <main className="min-h-[75vh] bg-[#f9f9f9] px-6 pb-20 pt-28 text-[#0E0C0A]">
    <h1 className="mb-10 font-['Cormorant_Garamond'] text-5xl">Your cart</h1>
    <CartContents />
  </main>;
}
