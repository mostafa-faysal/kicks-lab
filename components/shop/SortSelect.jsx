"use client";
import { useShopStore } from "@/stores/useShopStore";

export default function SortSelect() {
  const { sort, setSort } = useShopStore();
  return (
    <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Sort" className="select select-sm w-auto rounded-full border-base-300 text-sm">
      <option value="featured">Featured</option>
      <option value="low">Price: low to high</option>
      <option value="high">Price: high to low</option>
      <option value="rating">Top rated</option>
    </select>
  );
}
