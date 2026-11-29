const TONE = { New: "bg-white text-neutral", "Best seller": "bg-neutral text-neutral-content", Sale: "bg-error text-white" };

export default function Badge({ label }) {
  if (!label) return null;
  return <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-medium ${TONE[label]}`}>{label}</span>;
}
