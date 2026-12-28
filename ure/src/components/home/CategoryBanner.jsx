import { Link } from "react-router-dom";
function CategoryBanner({
  title,
  image,
  href = `/shop/${title.toLowerCase()}`,
  position = "center",
}) {
  return (
    <section
      data-dark
      className="relative flex h-[90vh] min-h-[480px] items-end justify-center overflow-hidden bg-[#2a241c]"
    >
      <img
        src={image}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: position }}
      />
      <div className="absolute inset-0 bg-[#6B4423]/30 mix-blend-multiply" />
      {/* Soft shade so the white text stays readable */}
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />

      <div className="relative pb-16 text-center text-white">
        <h2 className="font-['Cormorant_Garamond'] text-3xl md:text-4xl">
          {title}
        </h2>
        <Link
          to={href}
          aria-label={`Shop ${title}`}
          className="mt-4 inline-block border-b border-white px-1 py-2 text-xs uppercase tracking-wider hover:border-[#B08D57] hover:text-[#B08D57]"
        >
          Shop
        </Link>
      </div>
    </section>
  );
}

export default CategoryBanner;
