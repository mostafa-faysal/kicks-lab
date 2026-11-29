"use client";
import { useState } from "react";
import Link from "next/link";
import ProductImage from "@/components/common/ProductImage";
import Heading from "@/components/common/Heading";
import Eyebrow from "@/components/common/Eyebrow";
import Button from "@/components/common/Button";
import StockBadge from "@/components/shop/StockBadge";
import { useProduct } from "@/hooks/useProduct";
import { useCartStore } from "@/stores/useCartStore";
import { egp } from "@/lib/format";
import SizePicker from "./SizePicker";
import SpecList from "./SpecList";

export default function ProductDetail({ id }) {
  const { data: p, isLoading, isError } = useProduct(id);
  const add = useCartStore((s) => s.add);
  const [size, setSize] = useState(42);
  if (isLoading) return <p className="p-10 text-sm text-base-content/50">Loading...</p>;
  if (isError) return <div className="p-10"><Heading className="text-4xl">Not found</Heading><Link href="/shop" className="underline">Back to the shop</Link></div>;
  return (
    <section className="mx-auto grid max-w-[1240px] gap-10 px-6 py-10 md:grid-cols-[1.2fr_1fr] md:gap-16 md:px-10 md:py-16">
      <ProductImage id={p.id} name={p.name} className="aspect-square rounded-2xl md:aspect-[5/6]" />
      <div className="md:sticky md:top-24 md:self-start">
        <Eyebrow>{p.category} / new season</Eyebrow>
        <Heading as="h1" className="my-3 text-[clamp(2.4rem,5vw,3.8rem)]">{p.name}</Heading>
        <div className="my-4 flex items-center gap-4"><span className="text-2xl">{egp(p.price)}</span><StockBadge stock={p.stock} /></div>
        <p className="text-base-content/65">Light, flat and made for long days on the pavement. Breathable upper, cushioned midsole and a grippy rubber outsole.</p>
        <b className="mt-8 block text-xs font-medium uppercase tracking-[0.2em]">Size (EU)</b>
        <SizePicker size={size} onPick={setSize} />
        <Button className="w-full" disabled={p.stock === 0} onClick={() => add({ id: p.id, name: p.name, price: p.price, size })}>{p.stock === 0 ? "Sold out" : "Add to bag"}</Button>
        <SpecList />
      </div>
    </section>
  );
}
