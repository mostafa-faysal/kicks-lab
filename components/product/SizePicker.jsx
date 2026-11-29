import Link from "next/link";
import { SIZES } from "@/lib/seed";

export default function SizePicker({ size, onPick }) {
  return (
    <div className="mb-6 mt-3">
      <div className="mb-2 flex items-center justify-between text-xs">
        <b className="font-medium uppercase tracking-[0.2em]">Size (EU)</b>
        <Link href="/size-guide" className="underline underline-offset-4 hover:text-secondary">Size guide</Link>
      </div>
      <div className="grid grid-cols-5 gap-2 sm:grid-cols-9 md:grid-cols-5 lg:grid-cols-9">
        {SIZES.map((s) => (
          <button key={s} onClick={() => onPick(s)} className={`h-11 rounded-lg border text-sm transition-colors ${size === s ? "border-neutral bg-neutral text-neutral-content" : "border-base-300 hover:border-neutral"}`}>{s}</button>
        ))}
      </div>
    </div>
  );
}
