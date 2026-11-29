"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useShopStore } from "@/stores/useShopStore";

const LINKS = [["New arrivals", "/new", "All"], ["Running", "/shop", "Running"], ["Lifestyle", "/shop", "Lifestyle"], ["Training", "/shop", "Training"], ["Sale", "/sale", "All"], ["Stories", "/about", "All"]];

export default function NavLinks() {
  const path = usePathname();
  const { category, setCategory } = useShopStore();
  return (
    <nav className="hidden flex-1 justify-center gap-8 text-sm lg:flex">
      {LINKS.map(([label, href, cat]) => {
        const active = href === "/shop" ? path === "/shop" && category === cat : path.startsWith(href);
        return <Link key={label} href={href} onClick={() => setCategory(cat)} className={`transition-colors hover:text-secondary ${active ? "font-semibold" : "text-base-content/65"} ${label === "Sale" ? "text-error" : ""}`}>{label}</Link>;
      })}
    </nav>
  );
}
