"use client";
import { useShopStore } from "@/stores/useShopStore";
import { CATEGORIES } from "@/lib/seed";

export default function CategoryFilter() {
  const { category, setCategory } = useShopStore();
  return (
    <div className="flex flex-wrap gap-2">
      {CATEGORIES.map((c) => (
        <button key={c} onClick={() => setCategory(c)} className={`rounded-full border px-5 py-1.5 text-sm transition-colors ${category === c ? "border-neutral bg-neutral text-neutral-content" : "border-base-300 hover:border-neutral"}`}>{c}</button>
      ))}
    </div>
  );
}
