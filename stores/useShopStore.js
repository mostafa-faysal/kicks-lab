import { create } from "zustand";

// UI state for browsing: category filter and sort order. Products come from React Query.
export const useShopStore = create((set) => ({
  category: "All",
  sort: "featured",
  setCategory: (category) => set({ category }),
  setSort: (sort) => set({ sort }),
}));
