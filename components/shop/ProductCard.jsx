import Link from "next/link";
import ProductImage from "@/components/common/ProductImage";
import StockBadge from "./StockBadge";
import { egp } from "@/lib/format";

export default function ProductCard({ product: p }) {
  return (
    <Link href={`/product/${p.id}`} className="group block">
      <ProductImage id={p.id} name={p.name} className="aspect-[4/5] rounded-xl" />
      <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
        <div><b className="block font-medium">{p.name}</b><span className="text-sm text-base-content/55">{p.category}</span></div>
        <div className="whitespace-nowrap sm:text-right"><span className="block font-medium">{egp(p.price)}</span><StockBadge stock={p.stock} /></div>
      </div>
    </Link>
  );
}
