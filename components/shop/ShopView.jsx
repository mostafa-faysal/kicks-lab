"use client";
import Container from "@/components/common/Container";
import Heading from "@/components/common/Heading";
import Eyebrow from "@/components/common/Eyebrow";
import { useShopStore } from "@/stores/useShopStore";
import { useProducts } from "@/hooks/useProducts";
import { sortProducts } from "@/lib/sort";
import CategoryFilter from "./CategoryFilter";
import SortSelect from "./SortSelect";
import ProductGrid from "./ProductGrid";

const PRESETS = {
  all: { eyebrow: "Collection", title: "All sneakers", test: () => true },
  new: { eyebrow: "Just landed", title: "New arrivals", test: (p) => p.badge === "New" },
  sale: { eyebrow: "Limited time", title: "Sale", test: (p) => Boolean(p.oldPrice) },
};

export default function ShopView({ preset = "all" }) {
  const { category, sort } = useShopStore();
  const cfg = PRESETS[preset];
  const { data, isLoading, isError } = useProducts(preset === "all" ? category : "All");
  const list = sortProducts((data?.products ?? []).filter(cfg.test), sort);
  return (
    <Container className="py-14">
      <Eyebrow className="mb-3">{cfg.eyebrow} · {list.length} pairs</Eyebrow>
      <Heading as="h1" className="mb-8 text-[clamp(2.4rem,5vw,4rem)]">{cfg.title}</Heading>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        {preset === "all" ? <CategoryFilter /> : <span />}
        <SortSelect />
      </div>
      {isError ? <p className="text-error">Could not load products.</p> : <ProductGrid products={list} loading={isLoading} />}
    </Container>
  );
}
