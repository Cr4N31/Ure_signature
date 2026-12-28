export default function ProductGallery({ product }) {
  return (
    <div className="contents md:block md:min-w-0">
      {product.images.map((src, index) => <img key={src} src={src}
        alt={index === 0 ? product.name : `${product.name}, view ${index + 1}`}
        fetchPriority={index === 0 ? "high" : "auto"} loading={index === 0 ? "eager" : "lazy"}
        decoding="async" className={`block aspect-[4/5] w-full bg-[#E8DFCF] object-cover ${index === 0 ? "order-1" : "order-3"}`} />)}
    </div>
  );
}
