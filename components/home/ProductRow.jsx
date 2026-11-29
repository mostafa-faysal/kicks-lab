"use client";
import Link from "next/link";
import Container from "@/components/common/Container";
import Heading from "@/components/common/Heading";
import Eyebrow from "@/components/common/Eyebrow";
import ProductGrid from "@/components/shop/ProductGrid";
import { useProducts } from "@/hooks/useProducts";

export default function ProductRow({ eyebrow, title, href, badge }) {
  const { data, isLoading } = useProducts("All");
  const all = data?.products ?? [];
  const list = badge === "New" ? all.filter((p) => p.badge === "New").slice(0, 4) : [...all].sort((a, b) => b.reviews - a.reviews).slice(0, 4);
  return (
    <Container className="pt-20">
      <div className="mb-8 flex items-end justify-between"><div><Eyebrow className="mb-2">{eyebrow}</Eyebrow><Heading className="text-3xl md:text-4xl">{title}</Heading></div><Link href={href} className="text-sm underline underline-offset-4 hover:text-secondary">View all</Link></div>
      <ProductGrid products={list} loading={isLoading} />
    </Container>
  );
}
