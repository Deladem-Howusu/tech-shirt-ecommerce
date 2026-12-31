import { shelves } from "./homeShelves";
import { picturedColor, products } from "./products";

// Shirts printed before the departments existed all belong to computing.
export const departmentOf = (product) => product.department ?? "computing";

// products.js repeats some shirts under several ids. The shop shows each
// picture once; the other ids still open their product page.
const seen = new Set();
export const catalog = products
  .filter((product) => !seen.has(product.image) && seen.add(product.image))
  .map((product) => ({ ...product, color: picturedColor(product) }));

export const departmentOptions = shelves.map(({ id, name, line }) => ({
  id,
  name,
  line,
  count: catalog.filter((product) => departmentOf(product) === id).length,
}));

const SWATCHES = {
  Black: "#17181a",
  White: "#f4f4f2",
  Grey: "#b0b2b4",
  Navy: "#0a1838",
  "Royal Blue": "#1e42be",
  Teal: "#0a6870",
  "Forest Green": "#124a34",
  "Golden Yellow": "#eca620",
  Sand: "#decea8",
  Brown: "#5c3a26",
  Red: "#ce2a2c",
  Maroon: "#741626",
  Plum: "#522860",
};

export const colorOptions = Object.entries(SWATCHES)
  .map(([name, hex]) => ({ name, hex }))
  .filter(({ name }) => catalog.some((product) => product.color === name));
