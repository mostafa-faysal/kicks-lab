import Link from "next/link";
import NavLinks from "./NavLinks";
import CartButton from "./CartButton";
import UtilityBar from "./UtilityBar";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 bg-base-100/90 backdrop-blur">
      <UtilityBar />
      <div className="border-b border-base-300">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-4 px-6 md:px-10">
          <Link href="/" className="text-lg font-semibold tracking-[-0.04em]">kicks<span className="text-secondary">/</span>lab</Link>
          <NavLinks />
          <div className="ml-auto lg:ml-0"><CartButton /></div>
        </div>
        <MobileNav />
      </div>
    </header>
  );
}

function MobileNav() {
  const L = [["New", "/new"], ["Shop", "/shop"], ["Sale", "/sale"], ["Size guide", "/size-guide"], ["Help", "/help"]];
  return <div className="flex gap-5 overflow-x-auto border-t border-base-300 px-6 py-2 text-sm lg:hidden">{L.map(([l, h]) => <Link key={h} href={h} className="whitespace-nowrap">{l}</Link>)}</div>;
}
