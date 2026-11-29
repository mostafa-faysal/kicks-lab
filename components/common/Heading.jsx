export default function Heading({ as: Tag = "h2", children, className = "" }) {
  return <Tag className={`font-display font-semibold leading-[1.02] tracking-[-0.03em] ${className}`}>{children}</Tag>;
}
