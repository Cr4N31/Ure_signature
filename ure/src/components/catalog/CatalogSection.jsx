import { Link } from "react-router-dom";
import CatalogGrid from "./CatalogGrid";
export default function CatalogSection({
  title,
  description,
  categories,
  base,
  products,
}) {
  return (
    <main className="page-shell">
      <div className="mx-auto max-w-6xl">
        <header className="mb-12 text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.25em] text-[#806338]">
            Urè / {base.slice(1)}
          </p>
          <h1 className="font-['Cormorant_Garamond'] text-4xl md:text-6xl">
            {title}
          </h1>
          <div className="mx-auto my-6 h-px w-20 bg-[#B08D57]" />
          <p className="mx-auto max-w-xl leading-relaxed">{description}</p>
        </header>
        <nav
          aria-label="Categories"
          className="mb-12 flex flex-wrap justify-center gap-3"
        >
          <Link className="category-pill" to={base}>
            All
          </Link>
          {categories.map((c) => (
            <Link
              key={c}
              className="category-pill"
              to={base + "/" + c.toLowerCase()}
            >
              {c}
            </Link>
          ))}
        </nav>
        <CatalogGrid products={products} />
      </div>
    </main>
  );
}
