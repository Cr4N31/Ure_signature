import CatalogSection from "../catalog/CatalogSection";
import { filterCatalog, shopCategories } from "../../data/catalog";
export default function ShopCatalog({ category }) {
  const title =
    shopCategories.find((c) => c.toLowerCase() === category?.toLowerCase()) ||
    "Shop";
  return (
    <CatalogSection
      title={title}
      description="Handcrafted shoes and accessories for everyday living, made by hand in Abuja."
      categories={shopCategories}
      base="/shop"
      products={filterCatalog(category)}
    />
  );
}
