export default function Rating({ value, count }) {
  return <span className="text-sm text-base-content/65"><span className="text-secondary">{"★".repeat(Math.round(value))}</span> {value.toFixed(1)} · {count} reviews</span>;
}
