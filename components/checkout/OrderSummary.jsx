import { useCartStore, selectSubtotal } from "@/stores/useCartStore";
import { egp } from "@/lib/format";
import { FREE_SHIPPING_OVER, SHIPPING_FEE } from "@/lib/seed";

export default function OrderSummary() {
  const lines = useCartStore((s) => s.lines);
  const subtotal = useCartStore(selectSubtotal);
  const shipping = subtotal >= FREE_SHIPPING_OVER ? 0 : SHIPPING_FEE;
  return (
    <div className="rounded-2xl bg-base-200 p-6">
      <b className="text-xs font-medium uppercase tracking-[0.2em]">Order summary</b>
      <ul className="my-3">{lines.map((l) => <li key={l.id + l.size} className="flex justify-between border-b border-base-300 py-2 text-sm"><span>{l.name} / {l.size} x {l.qty}</span><span>{egp(l.price * l.qty)}</span></li>)}</ul>
      <div className="flex justify-between text-sm"><span>Delivery</span><span>{shipping ? egp(shipping) : "Free"}</span></div>
      <div className="mt-2 flex justify-between text-xl font-semibold"><span>Total</span><span>{egp(subtotal + shipping)}</span></div>
      <p className="mt-3 text-xs text-base-content/55">The server recalculates this total when you place the order.</p>
    </div>
  );
}
