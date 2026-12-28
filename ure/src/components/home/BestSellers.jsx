import { Link } from "react-router-dom";

function BestSellers({
  title = "Best sellers",
  products = [],
  href = "/shop",
}) {
  return (
    <section className="px-6 py-12 text-[#0E0C0A] md:py-14">
      <div className="mx-auto">
        <div className="mb-8 flex items-center justify-between gap-4">
          <h2 className="font-['Cormorant_Garamond'] text-2xl leading-none md:text-[24px]">
            {title}
          </h2>
          <Link
            to={href}
            className="shrink-0 border-b border-current pb-2 font-sans text-[10px] uppercase leading-none"
          >
            Shop all
          </Link>
        </div>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-4 lg:gap-x-6">
          {products.map((p) => (
            <li key={p.id} className="min-w-0">
              <Link to={`/products/${p.id}`} className="group block">
                <div className="aspect-square overflow-hidden bg-[#E8DFCF]">
                  <img
                    src={p.image}
                    alt={p.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover group-hover:grayscale transition-transform duration-500 motion-safe:group-hover:scale-105"
                  />
                </div>
                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 font-['Cormorant_Garamond'] text-base leading-tight">
                  <h3 className="group-hover:underline">{p.name}</h3>
                  <p className="whitespace-nowrap">{p.price}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default BestSellers;
