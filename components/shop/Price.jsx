import { egp } from "@/lib/format";

export default function Price({ product: p, className = "" }) {
  return (
    <span className={className}>
      <span className={p.oldPrice ? "text-error" : ""}>{egp(p.price)}</span>
      {p.oldPrice && <s className="ml-2 text-sm text-base-content/45">{egp(p.oldPrice)}</s>}
    </span>
  );
}
