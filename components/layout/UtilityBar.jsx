import Link from "next/link";

export default function UtilityBar() {
  return (
    <div className="hidden border-b border-base-300 bg-base-200 text-xs md:block">
      <div className="mx-auto flex max-w-[1240px] justify-end gap-6 px-10 py-1.5 text-base-content/60">
        <Link href="/size-guide" className="hover:text-base-content">Size guide</Link>
        <Link href="/help" className="hover:text-base-content">Shipping and returns</Link>
        <Link href="/about" className="hover:text-base-content">About</Link>
      </div>
    </div>
  );
}
