"use client";
import { useState } from "react";
import Link from "next/link";
import Heading from "@/components/common/Heading";
import Eyebrow from "@/components/common/Eyebrow";
import Button from "@/components/common/Button";
import Price from "@/components/shop/Price";
import StockBadge from "@/components/shop/StockBadge";
import { useProduct } from "@/hooks/useProduct";
import { useCartStore } from "@/stores/useCartStore";
import SizePicker from "./SizePicker";
import SpecList from "./SpecList";
import Rating from "./Rating";
import Gallery from "./Gallery";
import ColourPicker from "./ColourPicker";
import DeliveryNote from "./DeliveryNote";
import ReviewList from "./ReviewList";
import RelatedProducts from "./RelatedProducts";

export default function ProductDetail({ id }) {
  const { data: p, isLoading, isError } = useProduct(id);
  const add = useCartStore((s) => s.add);
  const [size, setSize] = useState(42);
  const [colour, setColour] = useState("a");
  if (isLoading) return <p className="p-10 text-sm text-base-content/50">Loading...</p>;
  if (isError) return <div className="p-10"><Heading className="text-4xl">Not found</Heading><Link href="/shop" className="underline">Back to the shop</Link></div>;
  return (
    <>
      <section className="mx-auto grid max-w-[1240px] gap-10 px-6 py-10 md:grid-cols-[1.2fr_1fr] md:gap-16 md:px-10 md:py-16">
        <Gallery key={colour} product={p} colour={colour} />
        <div className="md:sticky md:top-32 md:self-start">
          <Eyebrow>{p.category} / <Link href="/shop" className="underline-offset-4 hover:underline">back to shop</Link></Eyebrow>
          <Heading as="h1" className="my-3 text-[clamp(2.4rem,5vw,3.8rem)]">{p.name}</Heading>
          <Rating value={p.rating} count={p.reviews} />
          <div className="my-4 flex items-center gap-4"><Price product={p} className="text-2xl" /><StockBadge stock={p.stock} /></div>
          <ColourPicker colors={p.colors} value={colour} onPick={setColour} />
          <p className="mt-5 text-base-content/65">Light, flat and made for long days on the pavement. Breathable upper, cushioned midsole and a grippy rubber outsole.</p>
          <SizePicker size={size} onPick={setSize} />
          <Button className="w-full" disabled={p.stock === 0} onClick={() => add({ id: p.id, name: p.name, price: p.price, size, colour: p.colors.find((c) => c.key === colour)?.name })}>{p.stock === 0 ? "Sold out" : "Add to bag"}</Button>
          <DeliveryNote />
          <SpecList />
        </div>
      </section>
      <ReviewList />
      <RelatedProducts current={p} />
    </>
  );
}
