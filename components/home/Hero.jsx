import Button from "@/components/common/Button";
import Heading from "@/components/common/Heading";
import Eyebrow from "@/components/common/Eyebrow";

export default function Hero() {
  return (
    <section className="mx-auto grid max-w-[1240px] items-center gap-10 px-6 py-12 md:grid-cols-[1fr_1.1fr] md:px-10 md:py-20">
      <div className="animate-[rise_.8s_ease-out_both]">
        <Eyebrow className="mb-5">Autumn / Winter 2026</Eyebrow>
        <Heading as="h1" className="text-[clamp(2.8rem,7vw,5.8rem)]">Quiet shoes<br />for loud cities.</Heading>
        <p className="my-7 max-w-[38ch] text-lg text-base-content/65">Eight pairs a season, chosen by two people who walk everywhere. Honest prices, delivered in two days.</p>
        <div className="flex flex-wrap gap-3"><Button href="/shop">Shop the collection</Button><Button href="/about" variant="outline">Our story</Button></div>
      </div>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-base-200 animate-[rise_1s_.15s_ease-out_both] md:aspect-[5/6]">
        <img src="/img/cloud-walk.jpg" alt="Cloud Walk sneakers" className="size-full animate-[drift_14s_ease-in-out_infinite_alternate] object-cover" />
        <span className="absolute bottom-4 left-4 rounded-full bg-base-100/90 px-4 py-1.5 text-xs backdrop-blur">Cloud Walk · EGP 990</span>
      </div>
    </section>
  );
}
