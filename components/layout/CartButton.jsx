"use client";
import { useCartStore, selectCount } from "@/stores/useCartStore";

export default function CartButton() {
  const count = useCartStore(selectCount);
  const setOpen = useCartStore((s) => s.setOpen);
  return (
    <button onClick={() => setOpen(true)} className="flex items-center gap-2 whitespace-nowrap rounded-full border border-base-300 px-3 py-1.5 text-[13px] transition-colors hover:border-neutral md:px-4">
      Bag <span className="grid size-5 place-items-center rounded-full bg-neutral text-[11px] text-neutral-content">{count}</span>
    </button>
  );
}
