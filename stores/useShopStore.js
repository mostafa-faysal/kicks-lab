import { create } from "zustand";

export const useShopStore = create((set) => ({
  category: "All",
  setCategory: (category) => set({ category }),
}));
