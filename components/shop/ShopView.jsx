"use client";
import Container from "@/components/common/Container";
import Heading from "@/components/common/Heading";
import Eyebrow from "@/components/common/Eyebrow";
import { useShopStore } from "@/stores/useShopStore";
import { useProducts } from "@/hooks/useProducts";
import CategoryFilter from "./CategoryFilter";
import ProductGrid from "./ProductGrid";

export default function ShopView() {
  const category = useShopStore((s) => s.category);
  const { data, isLoading, isError } = useProducts(category);
  return (
    <Container className="py-14">
      <Eyebrow className="mb-3">{data ? `${data.products.length} pairs` : "Collection"}</Eyebrow>
      <Heading as="h1" className="mb-8 text-[clamp(2.4rem,5vw,4rem)]">All sneakers</Heading>
      <CategoryFilter />
      {isError ? <p className="text-error">Could not load products.</p> : <ProductGrid products={data?.products} loading={isLoading} />}
    </Container>
  );
}
