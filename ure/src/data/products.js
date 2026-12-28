import shoeImages from "virtual:shoe-images";

// Product details can be replaced with the real names and prices when available.
const labels = { neutral: "Shoe", men: "Men’s Shoe", women: "Women’s Shoe" };
const audiences = { neutral: "All", men: "Men", women: "Women" };
const make = (group) => shoeImages[group].map((image, index) => ({
  id: `${group}-${index + 1}`,
  name: `${labels[group]} ${index + 1}`,
  price: "Price",
  image,
  audience: audiences[group],
}));

export const bestSellers = make("neutral");
export const menBestSellers = make("men");
export const womenBestSellers = make("women");
