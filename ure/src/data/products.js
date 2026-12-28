import shoeFolders from "virtual:shoe-images";

// Optional details keyed by audience and exact folder name.
// Add the real description, amount in naira, and collection here.
const productDetails = {
  neutral: {},
  men: {
    heritage_series: {
      name: "Heritage Series",
    },
  },
  women: {},
};

const audiences = { neutral: "All", men: "Men", women: "Women" };
const titleFromFolder = folder => folder
  .replace(/[_-]+/g, " ")
  .replace(/\b\w/g, letter => letter.toUpperCase());

const slugFromFolder = folder => folder.toLowerCase()
  .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const formatPrice = amount => "₦" + new Intl.NumberFormat("en-NG", {
  maximumFractionDigits: 0,
}).format(amount);

function productsFor(group) {
  return shoeFolders[group].map(({ folder, images }) => {
    const details = productDetails[group][folder] || {};
    const amount = details.amount ?? 65000;
    return {
      id: `${group}-${slugFromFolder(folder)}`,
      folder,
      name: details.name || titleFromFolder(folder),
      description: details.description || "Product description coming soon.",
      collection: details.collection || "",
      amount,
      price: formatPrice(amount),
      image: images[0],
      images,
      audience: audiences[group],
    };
  });
}

export const bestSellers = productsFor("neutral");
export const menBestSellers = productsFor("men");
export const womenBestSellers = productsFor("women");
