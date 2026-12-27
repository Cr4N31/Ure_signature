// Placeholders: replace with her real products. Each id must be unique.
const make = (group) =>
  [1, 2, 3, 4].map((n) => ({
    id: `${group}-${n}`,
    name: "Product name",
    price: "Price",
    image: `/products/${group}-${n}.jpg`,
  }));

export const bestSellers = make("all");
export const menBestSellers = make("men");
export const womenBestSellers = make("women");
