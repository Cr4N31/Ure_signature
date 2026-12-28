import { bestSellers, menBestSellers, womenBestSellers } from "./products";
export const collections = ["Leather", "Denim", "Slides", "Palms", "Slippers"];
export const shopCategories = ["Men", "Women"];
export const catalog = [...bestSellers, ...menBestSellers, ...womenBestSellers];
export function filterCatalog(category) {
  if (!category) return catalog;
  const key = category.toLowerCase();
  if (key === "men" || key === "women")
    return catalog.filter((p) => p.audience.toLowerCase() === key);

  return catalog.filter((p) => p.collection.toLowerCase() === key);
}
