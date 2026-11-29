export default function Swatches({ colors }) {
  return <div className="flex gap-1.5">{colors.map((c) => <span key={c.key} title={c.name} className="size-3.5 rounded-full border border-base-300" style={{ background: c.hex }} />)}</div>;
}
