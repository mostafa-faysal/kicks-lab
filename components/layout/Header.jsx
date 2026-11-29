import Link from "next/link";
import NavLinks from "./NavLinks";
import CartButton from "./CartButton";

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-base-300 bg-base-100/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-[1240px] items-center gap-4 px-6 md:px-10">
        <Link href="/" className="text-lg font-semibold tracking-[-0.04em]">kicks<span className="text-secondary">/</span>lab</Link>
        <NavLinks />
        <CartButton />
      </div>
    </header>
  );
}
