import { Link } from "react-router-dom";
export default function CatalogGrid({ products }) {
  if (!products.length)
    return <p className="py-12 text-center">No pieces found.</p>;
  return (
    <ul className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
      {products.map((p) => (
        <li key={p.id}>
          <Link to={"/products/" + p.id} className="group block">
            <div className="aspect-[4/5] overflow-hidden bg-[#E8DFCF]">
              <img
                src={p.image}
                alt={p.name}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-105"
              />
            </div>
            <h3 className="mt-4 group-hover:underline">{p.name}</h3>
            <p className="mt-1 text-sm">{p.price}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
