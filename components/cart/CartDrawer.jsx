"use client";
import { useCartStore, selectSubtotal } from "@/stores/useCartStore";
import Button from "@/components/common/Button";
import CartLine from "./CartLine";
import { egp } from "@/lib/format";

export default function CartDrawer() {
  const { lines, open, setOpen } = useCartStore();
  const subtotal = useCartStore(selectSubtotal);
  return (
    <>
      <div className={`fixed inset-0 z-40 bg-neutral/30 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`} onClick={() => setOpen(false)} />
      <aside className={`fixed right-0 top-0 z-50 flex h-full w-[min(400px,100%)] flex-col bg-base-100 p-6 shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-[105%]"}`}>
        <div className="flex items-center justify-between"><h3 className="text-xl font-semibold tracking-tight">Your bag</h3><button onClick={() => setOpen(false)} className="grid size-9 place-items-center rounded-full border border-base-300 hover:border-neutral" aria-label="Close cart">×</button></div>
        <ul className="my-4 flex-1 overflow-auto">
          {lines.length === 0 && <li className="py-6 text-sm text-base-content/55">Nothing here yet.</li>}
          {lines.map((l) => <CartLine key={l.id + l.size} line={l} />)}
        </ul>
        <div className="mb-4 flex justify-between text-lg"><span>Subtotal</span><b>{egp(subtotal)}</b></div>
        <Button href="/checkout" onClick={() => setOpen(false)} className={lines.length ? "" : "pointer-events-none opacity-40"}>Checkout</Button>
      </aside>
    </>
  );
}
