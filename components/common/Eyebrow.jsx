export default function Eyebrow({ children, className = "" }) {
  return <p className={`text-[11px] font-medium uppercase tracking-[0.2em] text-base-content/50 ${className}`}>{children}</p>;
}
