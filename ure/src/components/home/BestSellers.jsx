import { catalog } from '../../data/catalog';
import { Link } from 'react-router-dom';
function Divider() {
  return (
    <svg
      viewBox="0 0 320 40"
      aria-hidden="true"
      fill="none"
      stroke="#B08D57"
      strokeWidth="2"
      strokeLinecap="round"
      className="mx-auto mb-12 w-64"
    >
      <path d="M10 20C50 0 80 40 120 20s55-18 55 2-28 14-18 0 40-10 70 2 55 6 83-8" />
      <circle cx="160" cy="36" r="3" fill="#B08D57" />
    </svg>
  );
}

function BestSellers({
  title = "Best sellers",
  products = [],
  href = "/shop",
}) {
  return (
    <section className="px-6 py-20 text-[#0E0C0A]">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-10 text-center font-['Ojuju'] text-3xl md:text-4xl">
          {title}
        </h2>
        <Divider />
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {products.map((p) => (
            <li key={p.id}>
              <Link to={`/products/${p.id}`} className="group block">
                <div className="aspect-[4/5] overflow-hidden bg-[#E8DFCF]">
                  <img
                    src={catalog.find(item => item.id === p.id)?.image || p.image}
                    alt={p.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-4 text-base group-hover:underline">
                  {p.name}
                </h3>
                <p className="mt-1 text-sm">{p.price}</p>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-14 text-center">
          <Link
            to={href}
            className="inline-flex min-h-[52px] items-center border border-[#0E0C0A] px-8 hover:bg-[#0E0C0A] hover:text-[#F5F0E6]"
          >
            Shop all
          </Link>
        </div>
      </div>
    </section>
  );
}

export default BestSellers;
