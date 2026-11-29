const ORDER = {
  featured: () => 0,
  low: (a, b) => a.price - b.price,
  high: (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
};

export const sortProducts = (list, sort) => [...list].sort(ORDER[sort] ?? ORDER.featured);
