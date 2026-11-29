import { useCartStore } from "@/stores/useCartStore";
import ProductImage from "@/components/common/ProductImage";
import { egp } from "@/lib/format";

export default function CartLine({ line }) {
  const remove = useCartStore((s) => s.remove);
  return (
    <li className="flex items-center gap-4 border-b border-base-300 py-4">
      <ProductImage id={line.id} name={line.name} className="size-20 shrink-0 rounded-lg" />
      <div className="flex-1 text-sm"><b className="block font-medium">{line.name}</b><span className="text-base-content/55">{line.colour ? line.colour + " · " : ""}Size {line.size} · Qty {line.qty}</span></div>
      <div className="text-right text-sm"><b className="font-medium">{egp(line.price * line.qty)}</b><br /><button onClick={() => remove(line.id, line.size)} className="text-base-content/50 underline">remove</button></div>
    </li>
  );
}
