import { PRODUCTS } from "./seed";

// Product photos live in /public/img (Pexels, free licence). Each product names its base file in seed.js.
// Colourways are the same photo recoloured: <file>.jpg is the first colour, <file>-b.jpg and <file>-c.jpg the others.
export const productImage = (id, key = "a") => {
  const file = PRODUCTS.find((p) => p.id === id)?.img ?? "p02";
  return `/img/${file}${key === "a" ? "" : "-" + key}.jpg`;
};
