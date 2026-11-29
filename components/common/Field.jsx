export default function Field({ label, children }) {
  return <label className="grid gap-1.5 text-xs font-medium uppercase tracking-widest text-base-content/60">{label}{children}</label>;
}
