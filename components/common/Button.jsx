import Link from "next/link";

const VARIANTS = {
  solid: "btn-neutral",
  accent: "btn-secondary",
  outline: "btn-outline border-base-300",
};

export default function Button({ href, children, variant = "solid", className = "", ...rest }) {
  const cls = `btn rounded-full px-7 text-sm font-medium normal-case tracking-wide shadow-none transition-all hover:-translate-y-0.5 disabled:opacity-40 ${VARIANTS[variant]} ${className}`;
  if (href) return <Link href={href} className={cls} {...rest}>{children}</Link>;
  return <button className={cls} {...rest}>{children}</button>;
}
