"use client";
import Container from "@/components/common/Container";
import Heading from "@/components/common/Heading";
import ProductGrid from "@/components/shop/ProductGrid";
import { useProducts } from "@/hooks/useProducts";

export default function RelatedProducts({ current }) {
  const { data } = useProducts("All");
  const list = (data?.products ?? []).filter((p) => p.id !== current.id).sort((a, b) => (b.category === current.category) - (a.category === current.category)).slice(0, 4);
  return (
    <Container className="border-t border-base-300 py-14">
      <Heading className="mb-8 text-3xl">You may also like</Heading>
      <ProductGrid products={list} />
    </Container>
  );
}
