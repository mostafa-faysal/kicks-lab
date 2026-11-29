"use client";
import { useShopStore } from "@/stores/useShopStore";

const CATS = ["All", "Running", "Casual"];

export default function CategoryFilter() {
  const { category, setCategory } = useShopStore();
  return (
    <div className="mb-8 flex flex-wrap gap-2">
      {CATS.map((c) => (
        <button key={c} onClick={() => setCategory(c)} className={`rounded-full border px-5 py-1.5 text-sm transition-colors ${category === c ? "border-neutral bg-neutral text-neutral-content" : "border-base-300 hover:border-neutral"}`}>{c}</button>
      ))}
    </div>
  );
}
