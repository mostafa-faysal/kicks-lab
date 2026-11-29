import { create } from "zustand";
import { persist } from "zustand/middleware";

// Cart lives in Zustand and is saved in the browser's localStorage. Prices are shown for display only;
// the server recomputes every total when an order is placed.
export const useCartStore = create(persist((set) => ({
  lines: [], // { id, name, price, size, qty, }
  open: false,
  setOpen: (open) => set({ open }),
  add: (item) => set((s) => {
    const found = s.lines.find((l) => l.id === item.id && l.size === item.size && l.colour === item.colour);
    const lines = found ? s.lines.map((l) => (l === found ? { ...l, qty: Math.min(5, l.qty + 1) } : l)) : [...s.lines, { ...item, qty: 1 }];
    return { lines, open: true };
  }),
  remove: (id, size) => set((s) => ({ lines: s.lines.filter((l) => !(l.id === id && l.size === size)) })),
  clear: () => set({ lines: [] }),
}), { name: "kicks-cart", partialize: (s) => ({ lines: s.lines }) }));

export const selectCount = (s) => s.lines.reduce((a, l) => a + l.qty, 0);
export const selectSubtotal = (s) => s.lines.reduce((a, l) => a + l.price * l.qty, 0);
