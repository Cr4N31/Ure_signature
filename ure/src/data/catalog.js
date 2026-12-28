import { bestSellers, menBestSellers, womenBestSellers } from './products';
export const collections = ['Leather', 'Denim', 'Slides', 'Palms', 'Slippers'];
export const shopCategories = ['Men', 'Women', 'Shoes', 'Accessories'];
export const catalog = [...bestSellers, ...menBestSellers, ...womenBestSellers].map((p, i) => ({
  ...p,
  collection: collections[i % collections.length],
}));
export function filterCatalog(category) {
  if (!category) return catalog;
  const key = category.toLowerCase();
  if (key === 'men' || key === 'women') return catalog.filter(p => p.audience.toLowerCase() === key);
  if (key === 'shoes') return catalog;
  if (key === 'accessories') return [];
  return catalog.filter(p => p.collection.toLowerCase() === key);
}

