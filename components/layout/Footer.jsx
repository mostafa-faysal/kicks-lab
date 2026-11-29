import Link from "next/link";
import FooterColumn from "./FooterColumn";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-base-300 bg-base-200">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-6 py-14 md:grid-cols-[2fr_1fr_1fr] md:px-10">
        <FooterColumn title="Kicks Lab">Everyday sneakers, picked slowly. A fictional Cairo store made for demonstration.</FooterColumn>
        <FooterColumn title="Shop"><Link href="/shop" className="block hover:text-secondary">All sneakers</Link><Link href="/about" className="block hover:text-secondary">About us</Link></FooterColumn>
        <FooterColumn title="Help"><Link href="/help" className="block hover:text-secondary">Delivery &amp; returns</Link><span className="block">hello@example.com</span></FooterColumn>
      </div>
      <div className="border-t border-base-300 px-6 py-5 text-center text-xs text-base-content/55">Concept demo by Devix. Not a real store, no payments taken. Photos from Pexels.</div>
    </footer>
  );
}
