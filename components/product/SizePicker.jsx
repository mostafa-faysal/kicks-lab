import { SIZES } from "@/lib/seed";

export default function SizePicker({ size, onPick }) {
  return (
    <div className="mb-6 mt-3 grid grid-cols-7 gap-2">
      {SIZES.map((s) => (
        <button key={s} onClick={() => onPick(s)} className={`h-11 rounded-lg border text-sm transition-colors ${size === s ? "border-neutral bg-neutral text-neutral-content" : "border-base-300 hover:border-neutral"}`}>{s}</button>
      ))}
    </div>
  );
}
