import CatalogSection from "../catalog/CatalogSection";
import { collections, filterCatalog } from "../../data/catalog";
export default function CollectionCatalog({ category }) {
  const title =
    collections.find((c) => c.toLowerCase() === category?.toLowerCase()) ||
    "Collections";
  return (
    <CatalogSection
      title={title}
      description="Explore the materials, forms and details that shape our handcrafted collections."
      categories={collections}
      base="/collections"
      products={filterCatalog(category)}
    />
  );
}
