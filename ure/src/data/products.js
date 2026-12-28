import shoeFolders from "virtual:shoe-images";

// Optional details keyed by audience and exact folder name.
// Add the real description, price in naira, and collection here.
const productDetails = {
  neutral: {
    blue_leather_palms: {
      name: "Blue Leather Palms",
      price: 30000,
    },
    his_and_hers: {
      name: "His & Hers",
      price: 25000,
    },
    denim_collection: {
      name: "Denim Collection",
      price: 25000,
    },
  },
  men: {
    heritage_series: {
      name: "Heritage Series",
      price: 25000,
    },
  },
  women: {
    neutral_tone_slippers: {
      name: "Neutral Tone Slippers",
      price: 25000,
    },
    nini_slippers: {
      name: "Nini Slippers",
      price: 25000,
    },
  },
};

const audiences = { neutral: "All", men: "Men", women: "Women" };
const titleFromFolder = (folder) =>
  folder
    .replace(/[_-]+/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());

const slugFromFolder = (folder) =>
  folder
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

export const formatPrice = (amount) =>
  "₦" +
  new Intl.NumberFormat("en-NG", {
    maximumFractionDigits: 0,
  }).format(amount);

function productsFor(group) {
  return shoeFolders[group].map(({ folder, images }) => {
    const details = productDetails[group][folder] || {};
    const amount = details.price ?? details.amount ?? 65000;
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
