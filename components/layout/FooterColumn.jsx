export default function FooterColumn({ title, children }) {
  return <div className="space-y-2 text-sm text-base-content/65"><h4 className="mb-3 text-[11px] font-medium uppercase tracking-[0.2em] text-base-content">{title}</h4>{children}</div>;
}
