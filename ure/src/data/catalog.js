
import { bestSellers, menBestSellers, womenBestSellers } from './products';
export const collections = ['Leather', 'Denim', 'Slides', 'Palms', 'Slippers'];
export const shopCategories = ['Men', 'Women', 'Shoes', 'Accessories'];
// The existing catalog contains placeholder products. Category photography fills missing images.
export const catalog = [...bestSellers, ...menBestSellers, ...womenBestSellers].map((p, i) => ({
  ...p,
  image: i < 8 ? '/img/men.jpg' : '/img/women.jpg',
  audience: i < 4 ? 'All' : i < 8 ? 'Men' : 'Women',
  collection: collections[i % collections.length],
}));
export function filterCatalog(category) {
  if (!category) return catalog;
  const key = category.toLowerCase();
  if (key === 'men' || key === 'women') return catalog.filter(p => p.audience.toLowerCase() === key);
  if (key === 'shoes') return catalog.filter(p => p.collection !== 'Palms');
  if (key === 'accessories') return catalog.filter(p => p.collection === 'Palms');
  return catalog.filter(p => p.collection.toLowerCase() === key);
}
