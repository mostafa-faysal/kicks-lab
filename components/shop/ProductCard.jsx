import Link from "next/link";
import ProductImage from "@/components/common/ProductImage";
import Badge from "./Badge";
import Price from "./Price";
import Swatches from "./Swatches";

export default function ProductCard({ product: p }) {
  return (
    <Link href={`/product/${p.id}`} className="group block">
      <div className="relative"><ProductImage id={p.id} name={p.name} className="aspect-[4/5] rounded-xl" /><Badge label={p.stock === 0 ? "" : p.badge} /></div>
      <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
        <div><b className="block font-medium">{p.name}</b><span className="text-sm text-base-content/55">{p.category}</span></div>
        <Price product={p} className="text-sm font-medium sm:text-right sm:text-base" />
      </div>
      <div className="mt-2"><Swatches colors={p.colors} /></div>
    </Link>
  );
}
