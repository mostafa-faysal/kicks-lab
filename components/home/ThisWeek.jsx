"use client";
import Link from "next/link";
import Container from "@/components/common/Container";
import Heading from "@/components/common/Heading";
import Eyebrow from "@/components/common/Eyebrow";
import ProductGrid from "@/components/shop/ProductGrid";
import { useProducts } from "@/hooks/useProducts";

export default function ThisWeek() {
  const { data, isLoading } = useProducts("All");
  return (
    <Container className="pt-8">
      <div className="mb-8 flex items-end justify-between"><div><Eyebrow className="mb-2">New in</Eyebrow><Heading className="text-3xl md:text-4xl">This week</Heading></div><Link href="/shop" className="text-sm underline underline-offset-4 hover:text-secondary">View all</Link></div>
      <ProductGrid products={data?.products.slice(0, 4)} loading={isLoading} />
    </Container>
  );
}
