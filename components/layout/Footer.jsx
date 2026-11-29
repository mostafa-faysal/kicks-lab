import Link from "next/link";
import FooterColumn from "./FooterColumn";
import Newsletter from "./Newsletter";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-base-300 bg-base-200">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-6 py-14 md:grid-cols-[2fr_1fr_1fr_1fr] md:px-10">
        <div><b className="mb-3 block text-sm">Join the list</b><Newsletter /></div>
        <FooterColumn title="Shop"><Link href="/new" className="block hover:text-secondary">New arrivals</Link><Link href="/shop" className="block hover:text-secondary">All sneakers</Link><Link href="/sale" className="block hover:text-secondary">Sale</Link></FooterColumn>
        <FooterColumn title="Help"><Link href="/size-guide" className="block hover:text-secondary">Size guide</Link><Link href="/help" className="block hover:text-secondary">Shipping and returns</Link><span className="block">hello@example.com</span></FooterColumn>
        <FooterColumn title="Kicks Lab"><Link href="/about" className="block hover:text-secondary">Our story</Link><span className="block">Cairo, Egypt</span></FooterColumn>
      </div>
      <div className="border-t border-base-300 px-6 py-5 text-center text-xs text-base-content/55">Concept demo by Devix. Kicks Lab is a fictional store, no payments are taken. Photos from Pexels.</div>
    </footer>
  );
}
