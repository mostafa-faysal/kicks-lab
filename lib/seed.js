export const PRODUCTS = [
  { id: "dune-mesh", name: "Dune Mesh", category: "Lifestyle", price: 1850, stock: 14, img: "p02", badge: "New", oldPrice: null, colors: [{ key: "a", name: "Bone", hex: "#e9e2cf" }, { key: "b", name: "Moss", hex: "#4f7d63" }, { key: "c", name: "Clay", hex: "#b4553a" }], rating: 4.8, reviews: 64, color: "#ffffff", accent: "#141414" },
  { id: "halo-low", name: "Halo Low", category: "Lifestyle", price: 1400, stock: 20, img: "p03", badge: "New", oldPrice: null, colors: [{ key: "a", name: "Fog", hex: "#d8d8d8" }, { key: "b", name: "Sky", hex: "#6a8fc0" }, { key: "c", name: "Blush", hex: "#d98a9c" }], rating: 4.6, reviews: 41, color: "#ffffff", accent: "#141414" },
  { id: "harbor-run", name: "Harbor Run", category: "Running", price: 1550, stock: 12, img: "p05", badge: "Best seller", oldPrice: null, colors: [{ key: "a", name: "Navy", hex: "#1f3552" }, { key: "b", name: "Rust", hex: "#b4553a" }, { key: "c", name: "Pine", hex: "#4f7d63" }], rating: 4.9, reviews: 118, color: "#ffffff", accent: "#141414" },
  { id: "slate-trainer", name: "Slate Trainer", category: "Training", price: 1100, stock: 25, img: "p06", badge: "Sale", oldPrice: 1400, colors: [{ key: "a", name: "Stone", hex: "#bfc3c6" }, { key: "b", name: "Blue", hex: "#7f9cc4" }, { key: "c", name: "Rose", hex: "#c9788a" }], rating: 4.5, reviews: 57, color: "#ffffff", accent: "#141414" },
  { id: "pebble-lite", name: "Pebble Lite", category: "Training", price: 950, stock: 30, img: "p07", badge: "", oldPrice: null, colors: [{ key: "a", name: "Cloud", hex: "#d7dadc" }, { key: "b", name: "Sand", hex: "#c2a878" }, { key: "c", name: "Mint", hex: "#4f7d63" }], rating: 4.4, reviews: 33, color: "#ffffff", accent: "#141414" },
  { id: "cirrus-road", name: "Cirrus Road", category: "Running", price: 1750, stock: 9, img: "p08", badge: "New", oldPrice: null, colors: [{ key: "a", name: "Lilac", hex: "#cfd2f0" }, { key: "b", name: "Pink", hex: "#d98a9c" }, { key: "c", name: "Sage", hex: "#6fa588" }], rating: 4.7, reviews: 29, color: "#ffffff", accent: "#141414" },
  { id: "onyx-runner", name: "Onyx Runner", category: "Running", price: 1900, stock: 6, img: "p09", badge: "Best seller", oldPrice: null, colors: [{ key: "a", name: "Black", hex: "#141414" }, { key: "b", name: "Cobalt", hex: "#2b4a8a" }, { key: "c", name: "Oxblood", hex: "#8a2e2e" }], rating: 4.9, reviews: 142, color: "#ffffff", accent: "#141414" },
  { id: "cream-knit", name: "Cream Knit", category: "Lifestyle", price: 1500, stock: 10, img: "p10", badge: "New", oldPrice: null, colors: [{ key: "a", name: "Cream", hex: "#efe7d6" }, { key: "b", name: "Mint", hex: "#b4d6ac" }, { key: "c", name: "Rose", hex: "#e0a8a8" }], rating: 4.7, reviews: 38, color: "#ffffff", accent: "#141414" },
  { id: "sand-slip", name: "Sand Slip", category: "Lifestyle", price: 1050, stock: 18, img: "p11", badge: "Sale", oldPrice: 1300, colors: [{ key: "a", name: "Sand", hex: "#b9a98f" }, { key: "b", name: "Sage", hex: "#8fa384" }, { key: "c", name: "Mauve", hex: "#9a7f8a" }], rating: 4.5, reviews: 52, color: "#ffffff", accent: "#141414" },
  { id: "ruby-low", name: "Ruby Low", category: "Lifestyle", price: 1200, stock: 8, img: "p12", badge: "", oldPrice: null, colors: [{ key: "a", name: "Red", hex: "#a3262a" }, { key: "b", name: "Navy", hex: "#2b4a8a" }, { key: "c", name: "Mustard", hex: "#d9b44a" }], rating: 4.6, reviews: 47, color: "#ffffff", accent: "#141414" },
  { id: "echo-700", name: "Echo 700", category: "Lifestyle", price: 2100, stock: 5, img: "p13", badge: "", oldPrice: null, colors: [{ key: "a", name: "Bone", hex: "#e8e3d3" }, { key: "b", name: "Moss", hex: "#4f7d63" }, { key: "c", name: "Rose", hex: "#c9788a" }], rating: 4.8, reviews: 76, color: "#ffffff", accent: "#141414" },
  { id: "ember-street", name: "Ember Street", category: "Lifestyle", price: 1600, stock: 11, img: "p14", badge: "Sale", oldPrice: 1900, colors: [{ key: "a", name: "Cream", hex: "#f1ede4" }, { key: "b", name: "Steel", hex: "#6a8fc0" }, { key: "c", name: "Forest", hex: "#6fa588" }], rating: 4.6, reviews: 35, color: "#ffffff", accent: "#141414" },
];
export const CATEGORIES = ["All", "Running", "Lifestyle", "Training"];
export const SIZES = [38, 39, 40, 41, 42, 43, 44, 45, 46];
export const FREE_SHIPPING_OVER = 1500;
export const SHIPPING_FEE = 60;
export const SIZE_CHART = [[38, 24.0, 5.5], [39, 24.7, 6], [40, 25.3, 7], [41, 26.0, 8], [42, 26.7, 8.5], [43, 27.3, 9.5], [44, 28.0, 10], [45, 28.7, 11], [46, 29.3, 12]];
export const REVIEWS = [
  { name: "Omar T.", rating: 5, text: "Light, true to size and the knit did not need breaking in. Wore them for a full day of walking on day one.", fit: "True to size" },
  { name: "Salma R.", rating: 5, text: "Better than the photos. Arrived in two days and the box is nice enough to keep.", fit: "True to size" },
  { name: "Kareem A.", rating: 4, text: "Great cushioning. I went up half a size for socks and it was perfect.", fit: "Runs slightly small" },
];
export const FAQ = [
  ["How long does delivery take?", "Cairo and Giza in 2 working days, the rest of Egypt in 3 to 5."],
  ["Is shipping free?", "Yes over EGP 1,500. Otherwise it is EGP 60."],
  ["Can I return a pair?", "Unworn pairs can be returned within 14 days. We collect from your door."],
  ["How do I pick a size?", "Our pairs run true to size. Measure your foot in cm and use the size guide. Between sizes, go up one."],
  ["Do you take payment on this site?", "No. This is a concept demo, so orders are saved but no payment is taken."],
];
