"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [["Shop", "/shop"], ["About", "/about"], ["Help", "/help"], ["API", "/api-docs"]];

export default function NavLinks() {
  const path = usePathname();
  return (
    <nav className="flex flex-1 justify-center gap-4 text-[13px] md:gap-9 md:text-sm">
      {LINKS.map(([label, href]) => (
        <Link key={href} href={href} className={`transition-colors hover:text-secondary ${path.startsWith(href) ? "font-semibold text-base-content" : "text-base-content/60"}`}>{label}</Link>
      ))}
    </nav>
  );
}
