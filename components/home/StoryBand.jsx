import Link from "next/link";
import Heading from "@/components/common/Heading";

export default function StoryBand() {
  return (
    <section className="mx-auto mt-20 grid max-w-[1240px] items-center gap-10 px-6 md:grid-cols-2 md:px-10">
      <img src="/img/life1.jpg" alt="Walking in the city" loading="lazy" className="aspect-[4/3] w-full rounded-2xl object-cover" />
      <div>
        <Heading className="mb-4 text-4xl">Picked slowly, worn for years.</Heading>
        <p className="mb-6 max-w-[48ch] text-base-content/65">We test every pair on the same Cairo pavements our customers walk. If it does not feel good by the third kilometre, it does not make the collection.</p>
        <Link href="/about" className="text-sm underline underline-offset-4 hover:text-secondary">Read our story</Link>
      </div>
    </section>
  );
}
